import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { Link, Navigate } from "react-router-dom";

import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";

import { useCart } from "../../hooks/useCart";
import { useAuth } from "../../context/AuthContext";
import { createOrder } from "../../services/api";
import { useLanguage } from "../../context/LanguageContext";

import "./Cart.css";

function Cart() {
  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    subtotal,
    totalQuantity,
  } = useCart();
  const { user, isLoading, isAuthenticated } = useAuth();
  const { t } = useLanguage();
  const [checkoutState, setCheckoutState] = useState("idle");
  const [checkoutMessage, setCheckoutMessage] = useState("");

  const formatPrice = (price, currency = "$") => {
    return `${currency}${Number(price).toLocaleString()}`;
  };

  const shipping = 0;
  const total = subtotal + shipping;

  if (!isLoading && !isAuthenticated) return <Navigate to="/auth" replace />;

  const handleCheckout = async () => {
    setCheckoutState("loading");
    setCheckoutMessage("");
    try {
      const result = await createOrder(cartItems.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
        size: item.size,
        color: item.color,
      })));
      clearCart();
      setCheckoutState("success");
       setCheckoutMessage(t("cart.orderSent", { number: result.order.orderNumber }));
    } catch (error) {
      setCheckoutState("error");
      setCheckoutMessage(error.message);
    }
  };

  return (
    <div className="cart-page">
      <Header />

      <main>
        <section className="cart-hero">
          <div className="container-wide">
            <div className="cart-hero__top">
               <span className="label">{t("cart.selection")}</span>

              {cartItems.length > 0 && (
                <button
                  type="button"
                  className="cart-hero__clear"
                  onClick={clearCart}
                >
                   {t("cart.clearBag")}
                </button>
              )}
            </div>

            <div className="cart-hero__content">
              <h1 className="display-lg">
                 {t("cart.shoppingBag")}
              </h1>

              <div className="cart-hero__summary">
                <span>
                  {totalQuantity}{" "}
                   {totalQuantity === 1 ? t("common.piece") : t("common.pieces")}
                </span>

                <ShoppingBag
                  size={18}
                  strokeWidth={1.25}
                />
              </div>
            </div>
          </div>
        </section>

        {cartItems.length === 0 ? (
          <section className="cart-empty">
            <div className="container">
              <div className="cart-empty__icon">
                <ShoppingBag
                  size={28}
                  strokeWidth={1.15}
                />
              </div>

               <span className="label">{t("cart.nothingSelected")}</span>

              <h2 className="heading-md">
                 {t("cart.emptyTitle")}
              </h2>

              <p className="body-sm">
                 {t("cart.emptyDescription")}
              </p>

              <Link
                to="/shop"
                className="cart-empty__link"
              >
                 <span>{t("actions.exploreCollection")}</span>
                <ArrowRight
                  size={16}
                  strokeWidth={1.25}
                />
              </Link>
            </div>
          </section>
        ) : (
          <section className="cart-content">
            <div className="container-wide">
              <div className="cart-layout">
                <div className="cart-items-section">
                  <div className="cart-items-section__header">
                    <span className="label">
                       {t("cart.selectedPieces")}
                    </span>

                    <span className="cart-items-section__count">
                       {totalQuantity} {t("common.items")}
                    </span>
                  </div>

                  <div className="cart-items">
                    {cartItems.map((item) => (
                      <article className="cart-page-item" key={item.id}>
                        <Link
                          to={`/product/${item.slug}`}
                          className="cart-page-item__image-wrapper"
                        >
                          {item.image ? (
                            <img
                              src={item.image}
                              alt={item.name}
                              className="cart-page-item__image"
                            />
                          ) : (
                            <div className="cart-page-item__placeholder">
                              NEZÉR
                            </div>
                          )}
                        </Link>

                        <div className="cart-page-item__content">
                          <div className="cart-page-item__top">
                            <div>
                              <span className="cart-page-item__category">
                                {item.category || "NEZÉR"}
                              </span>

                              <Link
                                to={`/product/${item.slug}`}
                                className="cart-page-item__name"
                              >
                                {item.name}
                              </Link>
                            </div>

                            <button
                              type="button"
                              className="cart-page-item__remove"
                              onClick={() =>
                                removeFromCart(item.id)
                              }
                               aria-label={`${t("actions.clear")} ${item.name}`}
                            >
                              <Trash2
                                size={16}
                                strokeWidth={1.25}
                              />
                            </button>
                          </div>

                          <div className="cart-page-item__options">
                            {item.size && (
                              <span>
                                 {t("common.size")} / {item.size}
                              </span>
                            )}

                            {item.color && (
                              <span>
                                 {t("common.color")} / {item.color}
                              </span>
                            )}
                          </div>

                          <div className="cart-page-item__bottom">
                            <div className="cart-page-item__quantity">
                              <button
                                type="button"
                                onClick={() =>
                                  decreaseQuantity(item.id)
                                }
                                 aria-label={`${t("common.size")} - ${item.name}`}
                              >
                                <Minus
                                  size={14}
                                  strokeWidth={1.4}
                                />
                              </button>

                              <span>{item.quantity}</span>

                              <button
                                type="button"
                                onClick={() =>
                                  increaseQuantity(item.id)
                                }
                                 aria-label={`${t("common.size")} + ${item.name}`}
                              >
                                <Plus
                                  size={14}
                                  strokeWidth={1.4}
                                />
                              </button>
                            </div>

                            <span className="cart-page-item__price">
                              {formatPrice(
                                item.price * item.quantity,
                                item.currency
                              )}
                            </span>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>

                  <Link
                    to="/shop"
                    className="cart-content__continue"
                  >
                    <ArrowLeft
                      size={15}
                      strokeWidth={1.25}
                    />
                     {t("actions.continueShopping")}
                  </Link>
                </div>

                <aside className="cart-summary">
                  <div className="cart-summary__header">
                     <span className="label">{t("common.total")}</span>

                    <span className="cart-summary__number">
                      #{String(totalQuantity).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="cart-summary__rows">
                    <div className="cart-summary__row">
                      <span>
                         {t("common.subtotal")}
                      </span>

                      <strong>
                        {formatPrice(subtotal)}
                      </strong>
                    </div>

                    <div className="cart-summary__row">
                      <span>
                         {t("common.delivery")}
                      </span>

                      <strong>
                        {shipping === 0
                           ? t("common.complimentary")
                          : formatPrice(shipping)}
                      </strong>
                    </div>
                  </div>

                  <div className="cart-summary__total">
                     <span>{t("common.total")}</span>

                    <strong>
                      {formatPrice(total)}
                    </strong>
                  </div>

              <button
                    type="button"
                    className="cart-summary__checkout"
                onClick={handleCheckout}
                disabled={checkoutState === "loading"}
                  >
                 <span>{checkoutState === "loading" ? t("cart.sendingOrder") : t("cart.confirmOrder")}</span>

                    <ArrowRight
                      size={17}
                      strokeWidth={1.25}
                    />
                  </button>

                   {checkoutMessage && <p className={`cart-summary__note cart-summary__note--${checkoutState}`}>{checkoutMessage}</p>}
                   <p className="cart-summary__note">
                      {t("cart.orderNote")}
                   </p>

                  <div className="cart-summary__trust">
                     <span>{t("cart.secureCheckout")}</span>
                     <span>{t("cart.easyReturns")}</span>
                     <span>{t("cart.carefulDelivery")}</span>
                  </div>
                </aside>
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default Cart;