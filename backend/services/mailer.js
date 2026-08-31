async function sendVerificationCode({ email, name, code }) {
  const from = process.env.EMAIL_FROM;
  if (!from) {
    throw new Error("Email is not configured. Set EMAIL_FROM to a verified Resend sender.");
  }

  const { ReplitConnectors } = await import("@replit/connectors-sdk");
  const connectors = new ReplitConnectors();
  const response = await connectors.proxy("resend", "/emails", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [email],
      subject: "Your NEZÉR verification code",
      text: `Hello ${name}, your NEZÉR verification code is ${code}. It expires in 15 minutes.`,
      html: `<p>Hello ${name},</p><p>Your NEZÉR verification code is <strong>${code}</strong>.</p><p>This code expires in 15 minutes.</p>`,
    }),
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Email request failed: ${detail}`);
  }
}

module.exports = { sendVerificationCode };