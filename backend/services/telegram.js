function formatTelegramMessage(order) {
  const items = order.items
    .map(
      (item, index) =>
        `${index + 1}. ${item.name}\nSize: ${item.size || "—"}\nQuantity: ${item.quantity}\nPrice: $${item.price}`
    )
    .join("\n\n");

  return [
    "🛍 NEZÉR NEW ORDER",
    "",
    `Order: #${order.orderNumber}`,
    "",
    "👤 Customer:",
    `Name: ${order.customerName}`,
    `Phone: ${order.phone}`,
    `Telegram: ${order.telegramUsername}`,
    `Email: ${order.email}`,
    "",
    "🛒 Products:",
    "",
    items,
    "",
    `💰 Total: $${order.totalPrice.toFixed(2)}`,
    "",
    `📅 Date: ${order.createdAt.toISOString()}`,
  ].join("\n");
}

async function sendOrderToTelegram(order) {
  const { TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID } = process.env;
  if (!TELEGRAM_CHAT_ID) {
    throw new Error("Telegram is not configured. Set TELEGRAM_CHAT_ID.");
  }

  const payload = {
    chat_id: TELEGRAM_CHAT_ID,
    text: formatTelegramMessage(order),
  };

  if (!TELEGRAM_BOT_TOKEN) {
    throw new Error("Telegram is not configured. Set TELEGRAM_BOT_TOKEN.");
  }

  const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Telegram request failed: ${detail}`);
  }
}

module.exports = { sendOrderToTelegram };