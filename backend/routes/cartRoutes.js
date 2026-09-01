const express = require("express");
const mongoose = require("mongoose");
const Cart = require("../models/Cart");
const Product = require("../models/Product");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

async function presentCart(cart) {
  if (!cart) return [];
  const products = await Product.find({
    _id: { $in: cart.items.map((item) => item.productId) },
  });
  const byId = new Map(products.map((product) => [product._id.toString(), product]));
  return cart.items
    .map((item) => {
      const product = byId.get(item.productId.toString());
      if (!product) return null;
      return {
        id: item._id.toString(),
        productId: product._id.toString(),
        name: product.name,
        slug: product.slug,
        category: product.category,
        image: product.image || product.images?.[0] || "",
        images: product.images || [],
        price: product.price,
        currency: product.currency,
        size: item.size || "",
        color: item.color || "",
        quantity: item.quantity,
      };
    })
    .filter(Boolean);
}

function validOption(value) {
  return typeof value === "string" ? value.trim() : "";
}

router.get("/", requireAuth, async (req, res) => {
  const cart = await Cart.findOne({ userId: req.auth.id });
  return res.json({ success: true, items: await presentCart(cart) });
});

router.post("/items", requireAuth, async (req, res) => {
  try {
    const { productId } = req.body;
    const quantity = Math.floor(Number(req.body.quantity));
    if (!mongoose.isValidObjectId(productId) || !Number.isInteger(quantity) || quantity < 1) {
      return res.status(400).json({ success: false, message: "Invalid cart item" });
    }

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });
    const size = validOption(req.body.size);
    const color = validOption(req.body.color);
    if (size && product.sizes.length && !product.sizes.includes(size)) {
      return res.status(400).json({ success: false, message: "Selected size is unavailable" });
    }
    if (color && product.colors.length && !product.colors.includes(color)) {
      return res.status(400).json({ success: false, message: "Selected color is unavailable" });
    }

    const cart = await Cart.findOne({ userId: req.auth.id }) || new Cart({ userId: req.auth.id });
    const existing = cart.items.find(
      (item) => item.productId.toString() === productId && item.size === size && item.color === color
    );
    const nextQuantity = (existing?.quantity || 0) + quantity;
    if (nextQuantity > product.stock) {
      return res.status(409).json({ success: false, message: `${product.name} has only ${product.stock} available` });
    }
    if (existing) existing.quantity = nextQuantity;
    else cart.items.push({ productId, size, color, quantity });
    await cart.save();
    return res.json({ success: true, items: await presentCart(cart) });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

router.patch("/items/:itemId", requireAuth, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.itemId)) {
      return res.status(400).json({ success: false, message: "Invalid cart item" });
    }
    const quantity = Math.floor(Number(req.body.quantity));
    const cart = await Cart.findOne({ userId: req.auth.id });
    if (!cart) return res.status(404).json({ success: false, message: "Cart item not found" });
    const item = cart.items.id(req.params.itemId);
    if (!item) return res.status(404).json({ success: false, message: "Cart item not found" });
    if (!Number.isInteger(quantity) || quantity < 0) {
      return res.status(400).json({ success: false, message: "Invalid quantity" });
    }
    if (quantity === 0) {
      item.deleteOne();
    } else {
      const product = await Product.findById(item.productId);
      if (!product) return res.status(404).json({ success: false, message: "Product not found" });
      if (quantity > product.stock) {
        return res.status(409).json({ success: false, message: `${product.name} has only ${product.stock} available` });
      }
      item.quantity = quantity;
    }
    await cart.save();
    return res.json({ success: true, items: await presentCart(cart) });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

router.delete("/items/:itemId", requireAuth, async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.auth.id });
    const item = cart?.items.id(req.params.itemId);
    if (!cart || !item) return res.status(404).json({ success: false, message: "Cart item not found" });
    item.deleteOne();
    await cart.save();
    return res.json({ success: true, items: await presentCart(cart) });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

router.delete("/", requireAuth, async (req, res) => {
  await Cart.findOneAndUpdate({ userId: req.auth.id }, { $set: { items: [] } }, { upsert: true });
  return res.json({ success: true, items: [] });
});

module.exports = router;