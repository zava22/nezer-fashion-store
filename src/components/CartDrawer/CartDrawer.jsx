import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { Link } from "react-router-dom";

import { useCart } from "../../hooks/useCart";
import { useLanguage } from "../../context/LanguageContext";

import "./CartDrawer.css";

function CartDrawer({ isOpen, onClose }) {
  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    subtotal,
    totalQuantity,
  } = useCart();
  const { t } = useLanguage();

  const formatPrice = (price, currency = "$") => {
    return `${currency}${Number(price).toLocaleString()}`;
  };

  return (
    <>
      <div
        className={`cart-drawer__backdrop ${
          isOpen ? "cart-drawer__backdrop--open" : ""
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={`cart-drawer ${
          isOpen ? "cart-drawer--open" : ""
        }`}
        aria-hidden={!isOpen}
         aria-label={t("cart.shoppingBag")}
      >
        <div className="cart-drawer__header">
          <div>
            <span className="cart-drawer__eyebrow label">
               {t("cart.selection")}
            </span>

            <h2 className="cart-drawer__title">
               {t("cart.shoppingBag")}
            </h2>
          </div>

          <button
            type="button"
            className="cart-drawer__close"
            onClick={onClose}
            aria-label={t("actions.close")}
          >
            <X size={21} strokeWidth={1.3} />
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="cart-drawer__empty">
            <div className="cart-drawer__empty-icon">
              <ShoppingBag size={24} strokeWidth={1.15} />
            </div>

             <h3>{t("cart.emptyTitle")}</h3>

            <p>
              {t("cart.emptyDescription")}
            </p>

            <Link
              to="/shop"
              className="cart-drawer__empty-link"
              onClick={onClose}
            >
              {t("actions.exploreCollection")}
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-drawer__count">
              {totalQuantity}{" "}
               {totalQuantity === 1 ? t("common.item") : t("common.items")}
            </div>

            <div className="cart-drawer__items">
              {cartItems.map((item) => (
                <article className="cart-item" key={item.id}>
                  <div className="cart-item__image-wrapper">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="cart-item__image"
                      />
                    ) : (
                      <div className="cart-item__placeholder">
                        NEZÉR
                      </div>
                    )}
                  </div>

                  <div className="cart-item__content">
                    <div className="cart-item__top">
                      <div>
                        <span className="cart-item__category">
                          {item.category || "NEZÉR"}
                        </span>

                        <h3 className="cart-item__name">
                          {item.name}
                        </h3>
                      </div>

                      <button
                        type="button"
                        className="cart-item__remove"
                        onClick={() =>
                          removeFromCart(item.id)
                        }
                         aria-label={`${t("actions.clear")} ${item.name}`}
                      >
                        <Trash2
                          size={15}
                          strokeWidth={1.25}
                        />
                      </button>
                    </div>

                    <div className="cart-item__options">
                      {item.size && (
                         <span>{t("common.size")}: {item.size}</span>
                      )}

                      {item.color && (
                         <span>{t("common.color")}: {item.color}</span>
                      )}
                    </div>

                    <div className="cart-item__bottom">
                      <div className="cart-item__quantity">
                        <button
                          type="button"
                          onClick={() =>
                            decreaseQuantity(item.id)
                          }
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          <Minus
                            size={13}
                            strokeWidth={1.4}
                          />
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          type="button"
                          onClick={() =>
                            increaseQuantity(item.id)
                          }
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          <Plus
                            size={13}
                            strokeWidth={1.4}
                          />
                        </button>
                      </div>

                      <span className="cart-item__price">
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

            <div className="cart-drawer__footer">
              <div className="cart-drawer__summary">
                <div>
                   <span>{t("common.subtotal")}</span>
                  <strong>{formatPrice(subtotal)}</strong>
                </div>

                <p>
                  {t("cart.shippingNote")}
                </p>
              </div>

              <Link
                to="/cart"
                className="cart-drawer__checkout"
                onClick={onClose}
              >
                 <span>{t("actions.bag")} & {t("actions.shop")}</span>
                <ShoppingBag size={16} strokeWidth={1.3} />
              </Link>

              <button
                type="button"
                className="cart-drawer__continue"
                onClick={onClose}
              >
                 {t("actions.continueShopping")}
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}

export default CartDrawer;