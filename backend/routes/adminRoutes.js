const express = require("express");
const User = require("../models/User");
const Product = require("../models/Product");
const Order = require("../models/Order");
const { requireAuth, requireAdmin } = require("../middleware/auth");

const router = express.Router();
router.use(requireAuth, requireAdmin);

router.get("/stats", async (req, res) => {
  const [users, products, orders, pending, revenue] = await Promise.all([
    User.countDocuments(),
    Product.countDocuments(),
    Order.countDocuments(),
    Order.countDocuments({ status: "pending" }),
    Order.aggregate([{ $match: { status: { $ne: "cancelled" } } }, { $group: { _id: null, total: { $sum: "$totalPrice" } } }]),
  ]);
  return res.json({ success: true, stats: { users, products, orders, pending, revenue: revenue[0]?.total || 0 } });
});

router.get("/users", async (req, res) => {
  const users = await User.find()
    .select("-password -passwordHash -verificationCode -verificationCodeExpires -verificationCodeHash -verificationCodeExpiresAt -verificationAttempts -lastVerificationSentAt")
    .sort({ createdAt: -1 });
  return res.json({ success: true, users });
});

module.exports = router;