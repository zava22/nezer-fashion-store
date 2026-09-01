import { useState } from "react";
import {
  Heart,
  ShoppingBag,
} from "lucide-react";
import { Link } from "react-router-dom";

import { useCart } from "../../hooks/useCart";
import { useFavorites } from "../../hooks/useFavorites";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";

import QuickViewModal from "../QuickViewModal/QuickViewModal";

import "./ProductCard.css";

function ProductCard({ product }) {
  const [isQuickViewOpen, setIsQuickViewOpen] =
    useState(false);

  const [primaryImageFailed, setPrimaryImageFailed] =
    useState(false);

  const [secondaryImageFailed, setSecondaryImageFailed] =
    useState(false);
  const [cartError, setCartError] = useState("");

  const { addToCart } = useCart();
  const { isAuthenticated, openAuthPrompt } = useAuth();
  const { t } = useLanguage();

  const {
    isFavorite,
    toggleFavorite,
  } = useFavorites();

  if (!product) {
    return null;
  }

  const {
    slug,
    name,
    category,
    price,
    oldPrice,
    currency = "$",
    images = [],
    newArrival = false,
    bestseller = false,
    stock = 0,
  } = product;

  const primaryImage = images[0];
  const secondaryImage = images[1];

  const productIsFavorite =
    isFavorite(product.id);

  const formattedPrice =
    `${currency}${Number(
      price
    ).toLocaleString()}`;

  const formattedOldPrice =
    oldPrice
      ? `${currency}${Number(
          oldPrice
        ).toLocaleString()}`
      : null;

  const handleFavorite = (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (!isAuthenticated) {
      openAuthPrompt();
      return;
    }
    toggleFavorite(product);
  };

  const handleAddToCart = (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (!isAuthenticated) {
      openAuthPrompt();
      return;
    }
    if (Number(stock) <= 0) return;
    setCartError("");
    addToCart(product).then((added) => {
       if (!added) setCartError(t("common.unavailable"));
    });
  };

  const handleQuickView = (event) => {
    event.preventDefault();
    event.stopPropagation();

    setIsQuickViewOpen(true);
  };

  const closeQuickView = () => {
    setIsQuickViewOpen(false);
  };

  return (
    <>
      <article className="product-card">
        <Link
          to={`/product/${slug}`}
          className="product-card__link"
          aria-label={`View ${name}`}
        >
          <div className="product-card__media">
            {!primaryImageFailed &&
            primaryImage ? (
              <img
                src={primaryImage}
                alt={name}
                className="product-card__image product-card__image--primary"
                loading="lazy"
                onError={() =>
                  setPrimaryImageFailed(
                    true
                  )
                }
              />
            ) : (
              <div
                className="product-card__placeholder"
                role="img"
                aria-label={`${name} image unavailable`}
              >
                <span>{name}</span>
                <small>
                   {t("common.unavailable")}
                </small>
              </div>
            )}

            {!secondaryImageFailed &&
              secondaryImage && (
                <img
                  src={secondaryImage}
                  alt=""
                  aria-hidden="true"
                  className="product-card__image product-card__image--secondary"
                  loading="lazy"
                  onError={() =>
                    setSecondaryImageFailed(
                      true
                    )
                  }
                />
              )}

            <div className="product-card__badges">
              {newArrival && (
                <span className="product-card__badge">
                   {t("actions.new")}
                </span>
              )}

              {bestseller && (
                <span className="product-card__badge">
                   {t("actions.bestseller")}
                </span>
              )}
            </div>

            <button
              type="button"
              className={`product-card__favorite ${
                productIsFavorite
                  ? "product-card__favorite--active"
                  : ""
              }`}
              onClick={handleFavorite}
              aria-label={
                productIsFavorite
                 ? `${t("product.removeFromFavorites")}: ${name}`
                 : `${t("product.addToFavorites")}: ${name}`
              }
              aria-pressed={
                productIsFavorite
              }
            >
              <Heart
                size={18}
                strokeWidth={1.35}
                fill={
                  productIsFavorite
                    ? "currentColor"
                    : "none"
                }
              />
            </button>

            <div className="product-card__quick-actions">
              <button
                type="button"
                className="product-card__quick-view"
                onClick={
                  handleQuickView
                }
              >
                 {t("actions.viewFullProduct")}
              </button>

              <button
                type="button"
                className="product-card__add"
                onClick={
                  handleAddToCart
                }
                disabled={Number(stock) <= 0}
                aria-label={
                  Number(stock) > 0
                     ? `${t("actions.addToBag")}: ${name}`
                     : `${name}: ${t("common.outOfStock")}`
                }
              >
                <ShoppingBag
                  size={16}
                  strokeWidth={1.35}
                />

                <span>
                   {Number(stock) > 0 ? t("actions.addToBag") : t("common.outOfStock")}
                </span>
              </button>
            </div>
            {cartError && <small className="product-card__cart-error">{cartError}</small>}
          </div>

          <div className="product-card__info">
            <div className="product-card__meta">
              <span className="product-card__category">
                {category}
              </span>

              <div className="product-card__pricing">
                {formattedOldPrice && (
                  <span className="product-card__price product-card__price--old">
                    {formattedOldPrice}
                  </span>
                )}

                <span className="product-card__price">
                  {formattedPrice}
                </span>
              </div>
            </div>

            <h3 className="product-card__name">
              {name}
            </h3>
          </div>
        </Link>
      </article>

      <QuickViewModal
        product={product}
        isOpen={isQuickViewOpen}
        onClose={closeQuickView}
      />
    </>
  );
}

export default ProductCard;