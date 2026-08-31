const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || process.env.SESSION_SECRET;

function getToken(req) {
  const cookieToken = req.cookies?.nezer_session;
  const header = req.headers.authorization;
  const bearerToken = header?.startsWith("Bearer ")
    ? header.slice(7)
    : null;
  return cookieToken || bearerToken;
}

function requireAuth(req, res, next) {
  if (!JWT_SECRET) {
    return res.status(500).json({
      success: false,
      message: "JWT_SECRET is not configured on the server",
    });
  }

  const token = getToken(req);
  if (!token) {
    return res.status(401).json({ success: false, message: "Authentication required" });
  }

  try {
    req.auth = jwt.verify(token, JWT_SECRET);
    return next();
  } catch {
    return res.status(401).json({ success: false, message: "Session expired. Please log in again." });
  }
}

function requireAdmin(req, res, next) {
  if (req.auth?.role !== "admin") {
    return res.status(403).json({ success: false, message: "Admin authorization required" });
  }
  return next();
}

module.exports = { requireAuth, requireAdmin };