const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");
const User = require("../models/User");
const Order = require("../models/Order");
const { requireAuth, requireAdmin } = require("../middleware/auth");
const { sendOrderToTelegram } = require("../services/telegram");

const router = express.Router();

router.post("/", requireAuth, async (req, res) => {
  try {
    const user = await User.findById(req.auth.id);
    if (!user || !user.isEmailVerified) return res.status(403).json({ success: false, message: "A verified account is required to place an order" });
    if (!Array.isArray(req.body.items) || req.body.items.length === 0) return res.status(400).json({ success: false, message: "Your cart is empty" });

    const ids = req.body.items.map((item) => item.productId);
    if (ids.some((id) => !mongoose.isValidObjectId(id))) return res.status(400).json({ success: false, message: "One or more products are invalid" });
    const products = await Product.find({ _id: { $in: ids } });
    const byId = new Map(products.map((product) => [product._id.toString(), product]));
    let totalPrice = 0;
    const items = [];

    for (const requestItem of req.body.items) {
      const product = byId.get(requestItem.productId);
      const quantity = Math.floor(Number(requestItem.quantity));
      if (!product) return res.status(400).json({ success: false, message: "A product is no longer available" });
      if (!Number.isInteger(quantity) || quantity < 1) return res.status(400).json({ success: false, message: "Invalid quantity" });
      if (product.stock < quantity) return res.status(409).json({ success: false, message: `${product.name} is out of stock` });
      if (requestItem.size && product.sizes.length && !product.sizes.includes(requestItem.size)) return res.status(400).json({ success: false, message: `Selected size is unavailable for ${product.name}` });
      const lineTotal = product.price * quantity;
      totalPrice += lineTotal;
      items.push({
        productId: product._id,
        name: product.name,
        image: product.image || product.images[0] || "",
        size: requestItem.size || "",
        color: requestItem.color || "",
        quantity,
        price: product.price,
      });
    }

    const order = await Order.create({
      orderNumber: `NEZER-${Date.now().toString().slice(-8)}`,
      userId: user._id,
      customerName: user.name,
      email: user.email,
      phone: user.phone,
      telegramUsername: user.telegramUsername,
      items,
      totalPrice,
    });

    await Promise.all(items.map((item) => Product.findByIdAndUpdate(item.productId, { $inc: { stock: -item.quantity } })));
    try {
      await sendOrderToTelegram(order);
      order.telegramSent = true;
      await order.save();
    } catch (telegramError) {
      return res.status(502).json({ success: false, orderId: order._id, message: telegramError.message });
    }
    return res.status(201).json({ success: true, order });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

router.get("/", requireAuth, async (req, res) => {
  const filter = req.auth.role === "admin" ? {} : { userId: req.auth.id };
  const orders = await Order.find(filter).sort({ createdAt: -1 });
  return res.json({ success: true, orders });
});

router.get("/:id", requireAuth, async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order || (req.auth.role !== "admin" && order.userId.toString() !== req.auth.id)) return res.status(404).json({ success: false, message: "Order not found" });
  return res.json({ success: true, order });
});

router.patch("/:id/status", requireAuth, requireAdmin, async (req, res) => {
  const statuses = ["pending", "confirmed", "processing", "shipped", "completed", "cancelled"];
  if (!statuses.includes(req.body.status)) return res.status(400).json({ success: false, message: "Invalid order status" });
  const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
  if (!order) return res.status(404).json({ success: false, message: "Order not found" });
  return res.json({ success: true, order });
});

module.exports = router;