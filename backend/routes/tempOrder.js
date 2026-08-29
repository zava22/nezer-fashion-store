const express = require("express");
const router = express.Router();

const ADMIN_TELEGRAM_USERNAME = process.env.TELEGRAM_ADMIN_USERNAME || "nezer_admin";

// GENERATE TELEGRAM ORDER LINK
router.post("/telegram-link", (req, res) => {
  try {
    const { items, customer, totalPrice } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    let message = `🛍️ *NEW ORDER - NEZER FASHION STORE*\n\n`;

    if (customer) {
      message += `👤 *Customer Details:*\n`;
      message += `• Name: ${customer.name || "N/A"}\n`;
      message += `• Email: ${customer.email || "N/A"}\n\n`;
    }

    message += `📦 *Order Items:*\n`;

    items.forEach((item, index) => {
      message += `${index + 1}. *${item.name}*\n`;
      message += `   • Size: ${item.size || "Default"}\n`;
      message += `   • Quantity: ${item.quantity}\n`;
      message += `   • Price: $${item.price} each\n`;
      if (item.image) {
        message += `   • Image: ${item.image}\n`;
      }
      message += `\n`;
    });

    message += `💰 *Total Amount:* $${totalPrice || 0}\n\n`;
    message += `Please confirm availability and payment details. Thank you!`;

    const encodedMessage = encodeURIComponent(message);
    const telegramUrl = `https://t.me/${ADMIN_TELEGRAM_USERNAME}?text=${encodedMessage}`;

    res.status(200).json({
      success: true,
      telegramUrl,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;