import { useState } from "react";
import {
  Heart,
  ShoppingBag,
} from "lucide-react";
import { Link } from "react-router-dom";

import { useCart } from "../../hooks/useCart";
import { useFavorites } from "../../hooks/useFavorites";
import { useAuth } from "../../context/AuthContext";

import QuickViewModal from "../QuickViewModal/QuickViewModal";

import "./ProductCard.css";

function ProductCard({ product }) {
  const [isQuickViewOpen, setIsQuickViewOpen] =
    useState(false);

  const [primaryImageFailed, setPrimaryImageFailed] =
    useState(false);

  const [secondaryImageFailed, setSecondaryImageFailed] =
    useState(false);

  const { addToCart } = useCart();
  const { isAuthenticated, openAuthPrompt } = useAuth();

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
    addToCart(product);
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
                  Image unavailable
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
                  New
                </span>
              )}

              {bestseller && (
                <span className="product-card__badge">
                  Bestseller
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
                  ? `Remove ${name} from favorites`
                  : `Add ${name} to favorites`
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
                Quick view
              </button>

              <button
                type="button"
                className="product-card__add"
                onClick={
                  handleAddToCart
                }
                aria-label={`Add ${name} to bag`}
              >
                <ShoppingBag
                  size={16}
                  strokeWidth={1.35}
                />

                <span>
                  Add to bag
                </span>
              </button>
            </div>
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