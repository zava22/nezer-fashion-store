const express = require("express");
const Product = require("../models/Product");
const { requireAuth, requireAdmin } = require("../middleware/auth");

const router = express.Router();

function slugify(value) {
  return value.toString().toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function normalizePayload(body) {
  const images = Array.isArray(body.images)
    ? body.images.filter(Boolean)
    : [body.image].filter(Boolean);
  return {
    name: body.name?.trim(),
    slug: body.slug?.trim() || slugify(body.name || ""),
    price: Number(body.price),
    oldPrice: body.oldPrice ? Number(body.oldPrice) : null,
    description: body.description || "",
    image: images[0] || "",
    images,
    category: body.category || "General",
    subcategory: body.subcategory || "",
    sizes: Array.isArray(body.sizes) ? body.sizes : String(body.sizes || "").split(",").map((s) => s.trim()).filter(Boolean),
    colors: Array.isArray(body.colors) ? body.colors : String(body.colors || "").split(",").map((s) => s.trim()).filter(Boolean),
    stock: Math.max(0, Number(body.stock || 0)),
    currency: body.currency || "$",
    featured: Boolean(body.featured),
    isNewArrival: Boolean(body.isNewArrival ?? body.newArrival),
    isBestSeller: Boolean(body.isBestSeller ?? body.bestseller),
  };
}

router.get("/", async (req, res) => {
  try {
    const filter = {};
    if (req.query.category && req.query.category !== "all") filter.category = new RegExp(`^${req.query.category}$`, "i");
    if (req.query.newArrival === "true") filter.isNewArrival = true;
    if (req.query.bestSeller === "true") filter.isBestSeller = true;
    const products = await Product.find(filter).sort({ createdAt: -1 });
    return res.json(products);
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

router.get("/:slugOrId", async (req, res) => {
  try {
    const product = /^[a-f\d]{24}$/i.test(req.params.slugOrId)
      ? await Product.findById(req.params.slugOrId)
      : await Product.findOne({ slug: req.params.slugOrId });
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });
    return res.json(product);
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

router.post("/", requireAuth, requireAdmin, async (req, res) => {
  try {
    const product = await Product.create(normalizePayload(req.body));
    return res.status(201).json({ success: true, product });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
});

router.put("/:id", requireAuth, requireAdmin, async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, normalizePayload(req.body), { new: true, runValidators: true });
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });
    return res.json({ success: true, product });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
});

router.delete("/:id", requireAuth, requireAdmin, async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });
    return res.json({ success: true });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
});

module.exports = router;