import { useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";

import { useCart } from "../../hooks/useCart";
import { useFavorites } from "../../hooks/useFavorites";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";

import "./QuickViewModal.css";

function QuickViewModal({
  product,
  isOpen,
  onClose,
}) {
  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } =
    useFavorites();
  const { isAuthenticated, openAuthPrompt } = useAuth();
  const { t } = useLanguage();

  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] =
    useState(null);
  const [selectedColor, setSelectedColor] =
    useState(null);
  const [quantity, setQuantity] = useState(1);
  const [addedToBag, setAddedToBag] =
    useState(false);
  const [cartError, setCartError] = useState("");

  useEffect(() => {
    if (!product) {
      return;
    }

    setActiveImage(0);

    setSelectedSize(
      product.sizes?.[0] ?? null
    );

    setSelectedColor(
      product.colors?.[0] ?? null
    );

    setQuantity(1);
    setAddedToBag(false);
  }, [product]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }

      if (
        event.key === "ArrowLeft" &&
        product?.images?.length > 1
      ) {
        setActiveImage(
          (current) =>
            current === 0
              ? product.images.length - 1
              : current - 1
        );
      }

      if (
        event.key === "ArrowRight" &&
        product?.images?.length > 1
      ) {
        setActiveImage(
          (current) =>
            current ===
            product.images.length - 1
              ? 0
              : current + 1
        );
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [
    isOpen,
    onClose,
    product,
  ]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow =
        previousOverflow;
    };
  }, [isOpen]);

  if (!product) {
    return null;
  }

  const {
    name,
    slug,
    category,
    subcategory,
    price,
    oldPrice,
    currency = "$",
    images = [],
    description,
    sizes = [],
    colors = [],
    stock = 0,
  } = product;

  const favorite = isFavorite(
    product.id
  );

  const imageCount = Math.max(
    images.length,
    1
  );

  const formatPrice = (value) =>
    `${currency}${Number(
      value
    ).toLocaleString()}`;

  const previousImage = () => {
    if (imageCount <= 1) {
      return;
    }

    setActiveImage(
      (current) =>
        current === 0
          ? imageCount - 1
          : current - 1
    );
  };

  const nextImage = () => {
    if (imageCount <= 1) {
      return;
    }

    setActiveImage(
      (current) =>
        current === imageCount - 1
          ? 0
          : current + 1
    );
  };

  const decreaseQuantity = () => {
    setQuantity((current) =>
      Math.max(1, current - 1)
    );
  };

  const increaseQuantity = () => {
    setQuantity((current) =>
      Math.min(
        stock > 0 ? stock : 99,
        current + 1
      )
    );
  };

  const handleAddToBag = () => {
    if (!isAuthenticated) {
      openAuthPrompt();
      return;
    }
    if (stock <= 0) {
       setCartError(t("product.thisUnavailable"));
      return;
    }
    setCartError("");
    addToCart(product, quantity, {
      size: selectedSize,
      color: selectedColor,
    }).then((added) => {
       if (!added) setCartError(t("product.noLongerAvailable"));
      else setAddedToBag(true);
    });

    window.setTimeout(() => {
      setAddedToBag(false);
    }, 2200);
  };

  const handleFavorite = () => {
    if (!isAuthenticated) {
      openAuthPrompt();
      return;
    }
    toggleFavorite(product);
  };

  const handleViewProduct = () => {
    onClose();
  };

  return (
    <>
      <div
        className={`quick-view__backdrop ${
          isOpen
            ? "quick-view__backdrop--open"
            : ""
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        className={`quick-view ${
          isOpen
            ? "quick-view--open"
            : ""
        }`}
        aria-hidden={!isOpen}
        role="dialog"
        aria-modal="true"
        aria-label={`Quick view: ${name}`}
      >
        <div className="quick-view__panel">
          <button
            type="button"
            className="quick-view__close"
            onClick={onClose}
             aria-label={t("actions.close")}
          >
            <X
              size={21}
              strokeWidth={1.3}
            />
          </button>

          <div className="quick-view__layout">
            {/* ========================================
                Gallery
                ======================================== */}

            <div className="quick-view__gallery">
              <div className="quick-view__main-image">
                {images[activeImage] ? (
                  <img
                    src={
                      images[activeImage]
                    }
                    alt={`${name} preview`}
                  />
                ) : (
                  <div className="quick-view__placeholder">
                    NEZÉR
                  </div>
                )}

                {imageCount > 1 && (
                  <div className="quick-view__image-controls">
                    <button
                      type="button"
                      onClick={
                        previousImage
                      }
                       aria-label={t("product.previousImage")}
                    >
                      <ChevronLeft
                        size={18}
                        strokeWidth={
                          1.25
                        }
                      />
                    </button>

                    <button
                      type="button"
                      onClick={nextImage}
                       aria-label={t("product.nextImage")}
                    >
                      <ChevronRight
                        size={18}
                        strokeWidth={
                          1.25
                        }
                      />
                    </button>
                  </div>
                )}

                <span className="quick-view__counter">
                  {String(
                    activeImage + 1
                  ).padStart(2, "0")}
                  {" / "}
                  {String(
                    imageCount
                  ).padStart(2, "0")}
                </span>
              </div>

              {imageCount > 1 && (
                <div className="quick-view__thumbnails">
                  {images.map(
                    (image, index) => (
                      <button
                        type="button"
                        key={`${image}-${index}`}
                        className={
                          activeImage ===
                          index
                            ? "quick-view__thumbnail quick-view__thumbnail--active"
                            : "quick-view__thumbnail"
                        }
                        onClick={() =>
                          setActiveImage(
                            index
                          )
                        }
                        aria-label={`View image ${
                          index + 1
                        }`}
                        aria-pressed={
                          activeImage ===
                          index
                        }
                      >
                        <img
                          src={image}
                          alt=""
                          aria-hidden="true"
                        />
                      </button>
                    )
                  )}
                </div>
              )}
            </div>

            {/* ========================================
                Information
                ======================================== */}

            <div className="quick-view__info">
              <div className="quick-view__eyebrow-row">
                <span className="label">
                  {category}
                  {" / "}
                  {subcategory}
                </span>

                <button
                  type="button"
                  className={`quick-view__favorite ${
                    favorite
                      ? "quick-view__favorite--active"
                      : ""
                  }`}
                  onClick={
                    handleFavorite
                  }
                  aria-label={
                    favorite
                       ? t("product.removeFromFavorites")
                       : t("product.addToFavorites")
                  }
                  aria-pressed={
                    favorite
                  }
                >
                  <Heart
                    size={19}
                    strokeWidth={
                      1.25
                    }
                    fill={
                      favorite
                        ? "currentColor"
                        : "none"
                    }
                  />
                </button>
              </div>

              <h2 className="quick-view__name">
                {name}
              </h2>

              <div className="quick-view__pricing">
                {oldPrice && (
                  <span className="quick-view__old-price">
                    {formatPrice(
                      oldPrice
                    )}
                  </span>
                )}

                <span className="quick-view__price">
                  {formatPrice(price)}
                </span>
              </div>

              <p className="quick-view__description">
                {description}
              </p>

              {/* ========================================
                  Size
                  ======================================== */}

              {sizes.length > 0 && (
                <div className="quick-view__option">
                  <div className="quick-view__option-header">
                     <span>{t("common.size")}</span>

                    <Link
                      to={`/product/${slug}`}
                      onClick={
                        handleViewProduct
                      }
                    >
                       {t("actions.sizeGuide")}
                    </Link>
                  </div>

                  <div className="quick-view__sizes">
                    {sizes.map(
                      (size) => (
                        <button
                          type="button"
                          key={size}
                          className={
                            selectedSize ===
                            size
                              ? "quick-view__size quick-view__size--active"
                              : "quick-view__size"
                          }
                          onClick={() =>
                            setSelectedSize(
                              size
                            )
                          }
                          aria-pressed={
                            selectedSize ===
                            size
                          }
                        >
                          {size}
                        </button>
                      )
                    )}
                  </div>
                </div>
              )}

              {/* ========================================
                       {t("common.color")}
                  ======================================== */}

              {colors.length > 0 && (
                <div className="quick-view__option">
                  <div className="quick-view__option-header">
                    <span>
                      Color
                      <strong>
                        {" / "}
                        {selectedColor}
                      </strong>
                    </span>
                  </div>

                  <div className="quick-view__colors">
                    {colors.map(
                      (color) => (
                        <button
                          type="button"
                          key={color}
                          className={
                            selectedColor ===
                            color
                              ? "quick-view__color quick-view__color--active"
                              : "quick-view__color"
                          }
                          onClick={() =>
                            setSelectedColor(
                              color
                            )
                          }
                          aria-label={`Select ${color}`}
                          aria-pressed={
                            selectedColor ===
                            color
                          }
                        >
                          <span
                            className="quick-view__swatch"
                            style={{
                              backgroundColor:
                                color
                                  .toLowerCase()
                                  .includes(
                                    "black"
                                  )
                                  ? "#171411"
                                  : color
                                      .toLowerCase()
                                      .includes(
                                        "white"
                                      ) ||
                                    color
                                      .toLowerCase()
                                      .includes(
                                        "cream"
                                      )
                                  ? "#eee9de"
                                  : color
                                      .toLowerCase()
                                      .includes(
                                        "camel"
                                      )
                                  ? "#b58d66"
                                  : color
                                      .toLowerCase()
                                      .includes(
                                        "charcoal"
                                      )
                                  ? "#4c4946"
                                  : color
                                      .toLowerCase()
                                      .includes(
                                        "stone"
                                      )
                                  ? "#a99e8d"
                                  : "#765f50",
                            }}
                          />
                        </button>
                      )
                    )}
                  </div>
                </div>
              )}

              {/* ========================================
                  Purchase
                  ======================================== */}

              <div className="quick-view__purchase">
                <div className="quick-view__quantity">
                  <button
                    type="button"
                    onClick={
                      decreaseQuantity
                    }
                     aria-label={`${t("common.size")} -`}
                  >
                    <Minus
                      size={14}
                      strokeWidth={
                        1.4
                      }
                    />
                  </button>

                  <span>
                    {quantity}
                  </span>

                  <button
                    type="button"
                    onClick={
                      increaseQuantity
                    }
                     aria-label={`${t("common.size")} +`}
                  >
                    <Plus
                      size={14}
                      strokeWidth={
                        1.4
                      }
                    />
                  </button>
                </div>

                <button
                  type="button"
                  className={`quick-view__add ${
                    addedToBag
                      ? "quick-view__add--added"
                      : ""
                  }`}
                  onClick={
                    handleAddToBag
                  }
                  disabled={stock <= 0}
                >
                  <span>
                    {stock <= 0
                       ? t("common.outOfStock")
                       : addedToBag
                       ? t("common.addedToBag")
                       : t("actions.addToBag")}
                  </span>

                  <ShoppingBag
                    size={17}
                    strokeWidth={
                      1.25
                    }
                  />
                </button>
                {cartError && <p className="product-stock__error">{cartError}</p>}
              </div>

              <div className="quick-view__stock">
                <span
                  className={
                    stock > 0
                      ? "quick-view__stock-dot quick-view__stock-dot--available"
                      : "quick-view__stock-dot"
                  }
                />

                {stock > 0
                  ? `${stock} pieces available`
                   : t("common.currentUnavailable")}
              </div>

              <Link
                to={`/product/${slug}`}
                className="quick-view__details"
                onClick={
                  handleViewProduct
                }
              >
                <span>
                   {t("actions.viewFullProduct")}
                </span>

                <ArrowRight
                  size={16}
                  strokeWidth={
                    1.25
                  }
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default QuickViewModal;