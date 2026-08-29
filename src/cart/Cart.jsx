import React from "react";
import { generateTelegramLink } from "../api";
import "./Cart.css";

export default function Cart({ cartItems, removeFromCart, clearCart }) {
  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * (item.quantity || 1),
    0
  );

  const handleConfirmOrder = async () => {
    if (cartItems.length === 0) return;

    // Get current logged-in user from localStorage if present
    const storedUser = JSON.parse(localStorage.getItem("nezer_user") || "null");

    const orderData = {
      items: cartItems.map((item) => ({
        name: item.name,
        price: item.price,
        size: item.size || "M",
        quantity: item.quantity || 1,
        image: item.image,
      })),
      customer: storedUser
        ? { name: storedUser.name, email: storedUser.email }
        : { name: "Guest User", email: "Not logged in" },
      totalPrice,
    };

    const res = await generateTelegramLink(orderData);

    if (res.success && res.telegramUrl) {
      if (clearCart) clearCart();
      window.open(res.telegramUrl, "_blank");
    } else {
      alert(res.message || "Failed to generate Telegram link");
    }
  };

  return (
    <div className="cart-container">
      <h2 className="cart-title">🛍️ Your Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <p className="cart-empty">Your cart is empty.</p>
      ) : (
        <>
          <div className="cart-items-list">
            {cartItems.map((item, index) => (
              <div key={index} className="cart-item">
                <div className="cart-item-info">
                  <img src={item.image} alt={item.name} />
                  <div className="cart-item-details">
                    <h4>{item.name}</h4>
                    <p>
                      Size: <strong>{item.size || "M"}</strong> | Qty:{" "}
                      <strong>{item.quantity || 1}</strong>
                    </p>
                    <p>${item.price}</p>
                  </div>
                </div>
                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(index)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <div className="cart-total">Total: ${totalPrice}</div>
            <button className="confirm-btn" onClick={handleConfirmOrder}>
              ✈️ Confirm & Order via Telegram
            </button>
          </div>
        </>
      )}
    </div>
  );
}