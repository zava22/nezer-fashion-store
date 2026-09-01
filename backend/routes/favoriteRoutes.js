const express = require("express");
const mongoose = require("mongoose");
const Favorite = require("../models/Favorite");
const Product = require("../models/Product");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

async function presentFavorites(userId) {
  const favorites = await Favorite.find({ userId }).sort({ createdAt: -1 });
  const products = await Product.find({ _id: { $in: favorites.map((item) => item.productId) } });
  const byId = new Map(products.map((product) => [product._id.toString(), product]));
  return favorites.map((item) => byId.get(item.productId.toString())).filter(Boolean);
}

router.get("/", requireAuth, async (req, res) => {
  return res.json({ success: true, favorites: await presentFavorites(req.auth.id) });
});

router.post("/:productId", requireAuth, async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.productId)) {
    return res.status(400).json({ success: false, message: "Invalid product" });
  }
  const product = await Product.findById(req.params.productId);
  if (!product) return res.status(404).json({ success: false, message: "Product not found" });
  await Favorite.updateOne(
    { userId: req.auth.id, productId: product._id },
    { $setOnInsert: { userId: req.auth.id, productId: product._id } },
    { upsert: true }
  );
  return res.json({ success: true, favorites: await presentFavorites(req.auth.id) });
});

router.delete("/:productId", requireAuth, async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.productId)) {
    return res.status(400).json({ success: false, message: "Invalid product" });
  }
  await Favorite.deleteOne({ userId: req.auth.id, productId: req.params.productId });
  return res.json({ success: true, favorites: await presentFavorites(req.auth.id) });
});

router.delete("/", requireAuth, async (req, res) => {
  await Favorite.deleteMany({ userId: req.auth.id });
  return res.json({ success: true, favorites: [] });
});

module.exports = router;