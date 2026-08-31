const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { requireAuth } = require("../middleware/auth");
const { sendVerificationCode } = require("../services/mailer");

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || process.env.SESSION_SECRET;
const COOKIE_NAME = "nezer_session";
const CODE_TTL_MS = 15 * 60 * 1000;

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

function createCode() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

router.post("/register", async (req, res) => {
  try {
    const { name, email, password, confirmPassword, phone, telegramUsername } = req.body;
    if (!name || !email || !password || !phone || !telegramUsername) {
      return res.status(400).json({ success: false, message: "Name, email, password, phone, and Telegram username are required" });
    }
    if (password.length < 8) {
      return res.status(400).json({ success: false, message: "Password must be at least 8 characters" });
    }
    if (confirmPassword !== undefined && password !== confirmPassword) {
      return res.status(400).json({ success: false, message: "Passwords do not match" });
    }

    const normalizedEmail = email.trim().toLowerCase();
    let user = await User.findOne({ email: normalizedEmail }).select("+verificationCode +verificationCodeExpires");
    if (user?.isEmailVerified) {
      return res.status(409).json({ success: false, message: "An account with this email already exists" });
    }

    const verificationCode = createCode();
    const payload = {
      name: name.trim(),
      email: normalizedEmail,
      phone: phone.trim(),
      telegramUsername: telegramUsername.trim().startsWith("@")
        ? telegramUsername.trim()
        : `@${telegramUsername.trim()}`,
      password: await bcrypt.hash(password, 12),
      verificationCode,
      verificationCodeExpires: new Date(Date.now() + CODE_TTL_MS),
      isEmailVerified: false,
    };

    user = user ? await User.findByIdAndUpdate(user._id, payload, { new: true }) : await User.create(payload);
    await sendVerificationCode({ email: user.email, name: user.name, code: verificationCode });

    return res.status(201).json({
      success: true,
      requiresVerification: true,
      email: user.email,
      message: "Verification code sent to your email",
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

router.post("/verify-email", async (req, res) => {
  try {
    const { email, code } = req.body;
    const user = await User.findOne({ email: email?.trim().toLowerCase() })
      .select("+verificationCode +verificationCodeExpires");
    if (!user || user.isEmailVerified) {
      return res.status(400).json({ success: false, message: "Verification request is invalid" });
    }
    if (!user.verificationCodeExpires || user.verificationCodeExpires < new Date()) {
      return res.status(400).json({ success: false, message: "Verification code has expired" });
    }
    if (user.verificationCode !== String(code).trim()) {
      return res.status(400).json({ success: false, message: "Incorrect verification code" });
    }

    user.isEmailVerified = true;
    user.verificationCode = undefined;
    user.verificationCodeExpires = undefined;
    await user.save();
    issueSession(res, user);
    return res.json({ success: true, user: publicUser(user) });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

router.post("/resend-code", async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email?.trim().toLowerCase() })
      .select("+verificationCode +verificationCodeExpires");
    if (!user || user.isEmailVerified) {
      return res.status(400).json({ success: false, message: "Verification request is invalid" });
    }
    const code = createCode();
    user.verificationCode = code;
    user.verificationCodeExpires = new Date(Date.now() + CODE_TTL_MS);
    await user.save();
    await sendVerificationCode({ email: user.email, name: user.name, code });
    return res.json({ success: true, message: "A new verification code was sent" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

router.post("/login", async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email?.trim().toLowerCase() });
    if (!user || !(await bcrypt.compare(req.body.password || "", user.password))) {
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
  return res.json({ success: true, user: publicUser(user) });
});

module.exports = router;