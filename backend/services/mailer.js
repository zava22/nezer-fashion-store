const nodemailer = require("nodemailer");

let transporter;

function getTransporter() {
  const user = process.env.EMAIL_USER;
  const password = process.env.EMAIL_APP_PASSWORD;

  if (!user || !password) {
    throw new Error("Email is not configured. Set EMAIL_USER and EMAIL_APP_PASSWORD.");
  }

  if (!transporter) {
    transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user,
        pass: password,
      },
    });
  }

  return { transporter, user };
}

async function sendVerificationCode({ email, name, code }) {
  const { transporter: mailTransporter, user } = getTransporter();

  await mailTransporter.sendMail({
    from: user,
    to: email,
    subject: "Your NEZÉR verification code",
    text: `Hello ${name}, your NEZÉR verification code is ${code}. It expires in 10 minutes.`,
    html: `<p>Hello ${name},</p><p>Your NEZÉR verification code is <strong>${code}</strong>.</p><p>This code expires in 10 minutes.</p><p>If you did not create a NEZÉR account, you can ignore this email.</p>`,
  });
}

module.exports = { sendVerificationCode };