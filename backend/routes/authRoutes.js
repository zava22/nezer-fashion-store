const crypto = require("crypto");
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { requireAuth } = require("../middleware/auth");
const { sendVerificationCode } = require("../services/mailer");

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || process.env.SESSION_SECRET;
const OTP_HASH_SECRET = process.env.OTP_HASH_SECRET || JWT_SECRET;
const COOKIE_NAME = "nezer_session";
const CODE_TTL_MS = 10 * 60 * 1000;
const RESEND_COOLDOWN_MS = 60 * 1000;
const MAX_VERIFICATION_ATTEMPTS = 5;

function publicUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    telegramUsername: user.telegramUsername,
    role: user.role,
    isEmailVerified: user.isEmailVerified,
    createdAt: user.createdAt,
  };
}

function issueSession(res, user) {
  if (!JWT_SECRET) {
    throw new Error("SESSION_SECRET or JWT_SECRET is not configured on the server");
  }

  const token = jwt.sign({ id: user._id.toString(), role: user.role }, JWT_SECRET, {
    expiresIn: "7d",
  });
  res.cookie(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
}

function normalizeEmail(value) {
  return typeof value === "string" ? value.trim().toLowerCase() : "";
}

function createCode() {
  return crypto.randomInt(100000, 1000000).toString();
}

function hashCode(code) {
  if (!OTP_HASH_SECRET) {
    throw new Error("SESSION_SECRET or OTP_HASH_SECRET is not configured on the server");
  }
  return crypto.createHmac("sha256", OTP_HASH_SECRET).update(code).digest("hex");
}

function matchesCode(expectedHash, code) {
  if (!expectedHash || !/^\d{6}$/.test(code)) return false;
  const expected = Buffer.from(expectedHash, "hex");
  const actual = Buffer.from(hashCode(code), "hex");
  return expected.length === actual.length && crypto.timingSafeEqual(expected, actual);
}

function clearVerificationFields(user) {
  user.verificationCodeHash = undefined;
  user.verificationCodeExpiresAt = undefined;
  user.verificationAttempts = 0;
  user.lastVerificationSentAt = undefined;
}

async function removeLegacyVerificationFields(user) {
  await User.updateOne(
    { _id: user._id },
    { $unset: { verificationCode: 1, verificationCodeExpires: 1 } }
  );
}

function resendTooSoon(user) {
  if (!user.lastVerificationSentAt) return 0;
  const remaining = RESEND_COOLDOWN_MS - (Date.now() - user.lastVerificationSentAt.getTime());
  return Math.max(0, remaining);
}

async function sendNewCode(user) {
  const code = createCode();
  user.verificationCodeHash = hashCode(code);
  user.verificationCodeExpiresAt = new Date(Date.now() + CODE_TTL_MS);
  user.verificationAttempts = 0;
  user.lastVerificationSentAt = new Date();
  await user.save();
  await removeLegacyVerificationFields(user);
  await sendVerificationCode({ email: user.email, name: user.name, code });
}

async function findVerificationUser(email) {
  return User.findOne({ email })
    .select("+verificationCodeHash +verificationCodeExpiresAt +verificationAttempts +lastVerificationSentAt +passwordHash +password");
}

router.post("/register", async (req, res) => {
  try {
    const { name, email, password, confirmPassword, phone, telegramUsername } = req.body;
    if (![name, email, password, phone, telegramUsername].every((value) => typeof value === "string" && value.trim())) {
      return res.status(400).json({ success: false, message: "Name, email, password, phone, and Telegram username are required" });
    }
    if (password.length < 8) {
      return res.status(400).json({ success: false, message: "Password must be at least 8 characters" });
    }
    if (confirmPassword !== undefined && password !== confirmPassword) {
      return res.status(400).json({ success: false, message: "Passwords do not match" });
    }

    const normalizedEmail = normalizeEmail(email);
    let user = await findVerificationUser(normalizedEmail);
    if (user?.isEmailVerified) {
      return res.status(409).json({ success: false, message: "An account with this email already exists" });
    }
    if (user) {
      const remaining = resendTooSoon(user);
      if (remaining > 0) {
        return res.status(429).json({
          success: false,
          message: "Please wait before requesting another verification code",
          retryAfterSeconds: Math.ceil(remaining / 1000),
        });
      }
    } else {
      user = new User({ email: normalizedEmail });
    }

    user.name = name.trim();
    user.email = normalizedEmail;
    user.phone = phone.trim();
    user.telegramUsername = telegramUsername.trim().startsWith("@")
      ? telegramUsername.trim()
      : `@${telegramUsername.trim()}`;
    user.passwordHash = await bcrypt.hash(password, 12);
    user.password = undefined;
    user.isEmailVerified = false;
    await sendNewCode(user);

    return res.status(201).json({
      success: true,
      requiresVerification: true,
      email: user.email,
      message: "Verification code sent to your email",
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ success: false, message: "An account with this email already exists" });
    }
    return res.status(500).json({ success: false, message: error.message });
  }
});

router.post("/verify-email", async (req, res) => {
  try {
    const email = normalizeEmail(req.body.email);
    const code = typeof req.body.code === "string" ? req.body.code.trim() : "";
    const user = await findVerificationUser(email);
    if (!user || user.isEmailVerified) {
      return res.status(400).json({ success: false, message: "Verification request is invalid" });
    }
    if (user.verificationAttempts >= MAX_VERIFICATION_ATTEMPTS) {
      clearVerificationFields(user);
      await user.save();
      await removeLegacyVerificationFields(user);
      return res.status(429).json({ success: false, message: "Too many verification attempts. Request a new code." });
    }
    if (!user.verificationCodeExpiresAt || user.verificationCodeExpiresAt < new Date()) {
      clearVerificationFields(user);
      await user.save();
      await removeLegacyVerificationFields(user);
      return res.status(400).json({ success: false, message: "Verification code has expired" });
    }
    if (!matchesCode(user.verificationCodeHash, code)) {
      user.verificationAttempts += 1;
      const attemptsRemaining = Math.max(0, MAX_VERIFICATION_ATTEMPTS - user.verificationAttempts);
      if (attemptsRemaining === 0) clearVerificationFields(user);
      await user.save();
      if (attemptsRemaining === 0) await removeLegacyVerificationFields(user);
      return res.status(attemptsRemaining === 0 ? 429 : 400).json({
        success: false,
        message: attemptsRemaining === 0
          ? "Too many verification attempts. Request a new code."
          : "Incorrect verification code",
        attemptsRemaining,
      });
    }

    user.isEmailVerified = true;
    clearVerificationFields(user);
    await user.save();
    await removeLegacyVerificationFields(user);
    issueSession(res, user);
    return res.json({ success: true, user: publicUser(user) });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

router.post(["/resend-code", "/send-verification-code"], async (req, res) => {
  try {
    const email = normalizeEmail(req.body.email);
    const user = await findVerificationUser(email);
    if (!user || user.isEmailVerified) {
      return res.status(400).json({ success: false, message: "Verification request is invalid" });
    }
    const remaining = resendTooSoon(user);
    if (remaining > 0) {
      return res.status(429).json({
        success: false,
        message: "Please wait before requesting another verification code",
        retryAfterSeconds: Math.ceil(remaining / 1000),
      });
    }
    await sendNewCode(user);
    return res.json({ success: true, message: "A new verification code was sent" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

router.post("/login", async (req, res) => {
  try {
    const email = normalizeEmail(req.body.email);
    const user = await User.findOne({ email }).select("+passwordHash +password");
    const passwordHash = user?.passwordHash || user?.password;
    if (!user || !passwordHash || !(await bcrypt.compare(req.body.password || "", passwordHash))) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }
    if (!user.isEmailVerified) {
      return res.status(403).json({ success: false, requiresVerification: true, email: user.email, message: "Please verify your email before logging in" });
    }
    issueSession(res, user);
    return res.json({ success: true, user: publicUser(user) });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

router.post("/logout", (req, res) => {
  res.clearCookie(COOKIE_NAME);
  return res.json({ success: true });
});

router.get("/me", requireAuth, async (req, res) => {
  const user = await User.findById(req.auth.id);
  if (!user) return res.status(404).json({ success: false, message: "User not found" });
  return res.json({ success: true, user: publicUser(user) });
});

router.patch("/profile", requireAuth, async (req, res) => {
  const allowed = ["name", "phone", "telegramUsername"];
  const updates = {};
  allowed.forEach((key) => {
    if (typeof req.body[key] === "string" && req.body[key].trim()) updates[key] = req.body[key].trim();
  });
  if (updates.telegramUsername && !updates.telegramUsername.startsWith("@")) updates.telegramUsername = `@${updates.telegramUsername}`;
  const user = await User.findByIdAndUpdate(req.auth.id, updates, { new: true, runValidators: true });
  if (!user) return res.status(404).json({ success: false, message: "User not found" });
  return res.json({ success: true, user: publicUser(user) });
});

module.exports = router;