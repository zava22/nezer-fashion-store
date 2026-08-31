const nodemailer = require("nodemailer");

function getTransporter() {
  const { EMAIL_HOST, EMAIL_PORT, EMAIL_USER, EMAIL_PASSWORD } = process.env;
  if (!EMAIL_HOST || !EMAIL_USER || !EMAIL_PASSWORD) {
    throw new Error("Email service is not configured. Set EMAIL_HOST, EMAIL_USER, and EMAIL_PASSWORD.");
  }

  return nodemailer.createTransport({
    host: EMAIL_HOST,
    port: Number(EMAIL_PORT || 587),
    secure: String(EMAIL_PORT) === "465",
    auth: { user: EMAIL_USER, pass: EMAIL_PASSWORD },
  });
}

async function sendVerificationCode({ email, name, code }) {
  const transporter = getTransporter();
  await transporter.sendMail({
    from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
    to: email,
    subject: "Your NEZÉR verification code",
    text: `Hello ${name}, your NEZÉR verification code is ${code}. It expires in 15 minutes.`,
    html: `<p>Hello ${name},</p><p>Your NEZÉR verification code is <strong>${code}</strong>.</p><p>This code expires in 15 minutes.</p>`,
  });
}

module.exports = { sendVerificationCode };