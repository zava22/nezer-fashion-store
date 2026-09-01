import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";

import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import ProductSlider from "../../components/ProductSlider/ProductSlider";

import { fetchProduct, getProducts, normalizeProduct } from "../../services/api";
import { useCart } from "../../hooks/useCart";
import { useFavorites } from "../../hooks/useFavorites";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";

import "./Product.css";

function Product() {
  const { slug } = useParams();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    let active = true;
    Promise.all([fetchProduct(slug), getProducts()])
      .then(([result, allProducts]) => {
        if (!active) return;
        const normalized = normalizeProduct(result);
        setProduct(normalized);
        setRelatedProducts(allProducts.filter((item) => item.id !== normalized?.id && item.category === normalized?.category).slice(0, 6));
      })
      .catch(() => setProduct(null))
      .finally(() => active && setIsLoading(false));
    return () => { active = false; };
  }, [slug]);

  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(
    product?.sizes?.[0] ?? null
  );
  const [selectedColor, setSelectedColor] = useState(
    product?.colors?.[0] ?? null
  );
  const [quantity, setQuantity] = useState(1);
  const [openInfo, setOpenInfo] = useState("details");
  const [addedToBag, setAddedToBag] = useState(false);
  const [cartError, setCartError] = useState("");

  const { isAuthenticated, openAuthPrompt } = useAuth();
  const { t } = useLanguage();

  if (isLoading) {
    return <div className="product-page product-page--not-found"><Header /><main className="product-not-found"><div className="container"><span className="label">NEZÉR</span><h1 className="display-md">{t("product.loading")}</h1></div></main></div>;
  }

  if (!product) {
    return (
      <div className="product-page product-page--not-found">
        <Header />

        <main className="product-not-found">
          <div className="container">
            <span className="label">404</span>

             <h1 className="display-md">{t("product.notFound")}</h1>

            <p className="body-md">
               {t("product.moved")}
            </p>

            <Link to="/shop" className="product-not-found__link">
              <ArrowLeft size={16} strokeWidth={1.25} />
               {t("actions.backToCollection")}
            </Link>
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  const {
    name,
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

  const favorite = isFavorite(product.id);

  const formatPrice = (value) => {
    return `${currency}${Number(value).toLocaleString()}`;
  };

  const handleQuantityDecrease = () => {
    setQuantity((current) => Math.max(1, current - 1));
  };

  const handleQuantityIncrease = () => {
    setQuantity((current) => Math.min(stock || 99, current + 1));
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

  const handlePreviousImage = () => {
    setSelectedImage((current) =>
      current === 0 ? images.length - 1 : current - 1
    );
  };

  const handleNextImage = () => {
    setSelectedImage((current) =>
      current === images.length - 1 ? 0 : current + 1
    );
  };

  return (
    <div className="product-page">
      <Header />

      <main>
        <section className="product-main">
          <div className="container-wide">
            <div className="product-breadcrumb">
              <Link to="/">NEZÉR</Link>
              <span>/</span>

               <Link to="/shop">{t("actions.shop")}</Link>
              <span>/</span>

              <Link
                to={`/category/${category.toLowerCase()}`}
              >
                {category}
              </Link>

              <span>/</span>
              <span>{name}</span>
            </div>

            <div className="product-layout">
              <div className="product-gallery">
                <div className="product-gallery__main">
                  {images[selectedImage] ? (
                    <img
                      src={images[selectedImage]}
                      alt={`${name} view ${selectedImage + 1}`}
                    />
                  ) : (
                    <div className="product-gallery__placeholder">
                      <span>NEZÉR</span>
                    </div>
                  )}

                  {images.length > 1 && (
                    <div className="product-gallery__arrows">
                      <button
                        type="button"
                        onClick={handlePreviousImage}
                         aria-label={t("product.previousImage")}
                      >
                        <ArrowLeft
                          size={18}
                          strokeWidth={1.2}
                        />
                      </button>

                      <button
                        type="button"
                        onClick={handleNextImage}
                         aria-label={t("product.nextImage")}
                      >
                        <ArrowRight
                          size={18}
                          strokeWidth={1.2}
                        />
                      </button>
                    </div>
                  )}

                  <span className="product-gallery__counter">
                    {String(selectedImage + 1).padStart(2, "0")}
                    {" / "}
                    {String(Math.max(images.length, 1)).padStart(
                      2,
                      "0"
                    )}
                  </span>
                </div>

                {images.length > 1 && (
                  <div className="product-gallery__thumbs">
                    {images.map((image, index) => (
                      <button
                        type="button"
                        key={`${image}-${index}`}
                        className={`product-gallery__thumb ${
                          selectedImage === index
                            ? "product-gallery__thumb--active"
                            : ""
                        }`}
                        onClick={() => setSelectedImage(index)}
                       aria-label={t("product.nextImage")}
                        aria-pressed={selectedImage === index}
                      >
                        <img
                          src={image}
                          alt=""
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="product-info">
                <div className="product-info__top">
                  <span className="product-info__category label">
                    {category} / {subcategory}
                  </span>

                  <button
                    type="button"
                    className={`product-info__favorite ${
                      favorite
                        ? "product-info__favorite--active"
                        : ""
                    }`}
                    onClick={handleFavorite}
                    aria-label={
                      favorite
                         ? t("product.removeFromFavorites")
                         : t("product.addToFavorites")
                    }
                    aria-pressed={favorite}
                  >
                    <Heart
                      size={20}
                      strokeWidth={1.25}
                      fill={favorite ? "currentColor" : "none"}
                    />
                  </button>
                </div>

                <h1 className="product-info__name">
                  {name}
                </h1>

                <div className="product-info__pricing">
                  {oldPrice && (
                    <span className="product-info__old-price">
                      {formatPrice(oldPrice)}
                    </span>
                  )}

                  <span className="product-info__price">
                    {formatPrice(price)}
                  </span>
                </div>

                <p className="product-info__description">
                  {description}
                </p>

                {sizes.length > 0 && (
                  <div className="product-option">
                    <div className="product-option__header">
                       <span>{t("common.size")}</span>

                      <Link
                        to="/about"
                        className="product-option__guide"
                      >
                         {t("actions.sizeGuide")}
                      </Link>
                    </div>

                    <div className="product-option__sizes">
                      {sizes.map((size) => (
                        <button
                          type="button"
                          key={size}
                          className={
                            selectedSize === size
                              ? "product-option__size--active"
                              : ""
                          }
                          onClick={() => setSelectedSize(size)}
                          aria-pressed={selectedSize === size}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {colors.length > 0 && (
                  <div className="product-option">
                    <div className="product-option__header">
                      <span>
                         {t("common.color")}
                        <strong>
                          {" "}
                          / {selectedColor}
                        </strong>
                      </span>
                    </div>

                    <div className="product-option__colors">
                      {colors.map((color) => (
                        <button
                          type="button"
                          key={color}
                          className={
                            selectedColor === color
                              ? "product-option__color--active"
                              : ""
                          }
                          onClick={() =>
                            setSelectedColor(color)
                          }
                           aria-label={t("product.select", { value: color })}
                          aria-pressed={selectedColor === color}
                        >
                          <span
                            className="product-option__swatch"
                            style={{
                              backgroundColor:
                                color.toLowerCase().includes("black")
                                  ? "#171411"
                                  : color
                                      .toLowerCase()
                                      .includes("white") ||
                                    color
                                      .toLowerCase()
                                      .includes("cream")
                                  ? "#eee9de"
                                  : color
                                      .toLowerCase()
                                      .includes("camel")
                                  ? "#b58d66"
                                  : color
                                      .toLowerCase()
                                      .includes("charcoal")
                                  ? "#4c4946"
                                  : color
                                      .toLowerCase()
                                      .includes("stone")
                                  ? "#a99e8d"
                                  : "#765f50",
                            }}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="product-purchase">
                  <div className="product-purchase__quantity">
                    <button
                      type="button"
                      onClick={handleQuantityDecrease}
                       aria-label={`${t("common.size")}: -`}
                    >
                      <Minus size={14} strokeWidth={1.4} />
                    </button>

                    <span>{quantity}</span>

                    <button
                      type="button"
                      onClick={handleQuantityIncrease}
                       aria-label={`${t("common.size")}: +`}
                    >
                      <Plus size={14} strokeWidth={1.4} />
                    </button>
                  </div>

                  <button
                    type="button"
                    className={`product-purchase__add ${
                      addedToBag
                        ? "product-purchase__add--added"
                        : ""
                    }`}
                    onClick={handleAddToBag}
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
                      strokeWidth={1.25}
                    />
                  </button>
                </div>
                {cartError && <p className="product-stock__error">{cartError}</p>}

                <div className="product-stock">
                  <span
                    className={
                      stock > 0
                        ? "product-stock__available"
                        : "product-stock__unavailable"
                    }
                  />

                  {stock > 0
                    ? `${stock} pieces available`
                     : t("common.currentUnavailable")}
                </div>

                <div className="product-accordions">
                  <div className="product-accordion">
                    <button
                      type="button"
                      className="product-accordion__trigger"
                      onClick={() =>
                        setOpenInfo((current) =>
                          current === "details"
                            ? null
                            : "details"
                        )
                      }
                      aria-expanded={openInfo === "details"}
                    >
                       <span>{t("product.details")}</span>
                      <ChevronDown
                        size={17}
                        strokeWidth={1.25}
                        className={
                          openInfo === "details"
                            ? "product-accordion__icon--open"
                            : ""
                        }
                      />
                    </button>

                    <div
                      className={`product-accordion__content ${
                        openInfo === "details"
                          ? "product-accordion__content--open"
                          : ""
                      }`}
                    >
                      <p>
                        {t("product.detailsFirst")}
                      </p>

                      <p>
                         {t("product.detailsSecond")}
                      </p>
                    </div>
                  </div>

                  <div className="product-accordion">
                    <button
                      type="button"
                      className="product-accordion__trigger"
                      onClick={() =>
                        setOpenInfo((current) =>
                          current === "delivery"
                            ? null
                            : "delivery"
                        )
                      }
                      aria-expanded={openInfo === "delivery"}
                    >
                       <span>{t("product.deliveryReturns")}</span>
                      <ChevronDown
                        size={17}
                        strokeWidth={1.25}
                        className={
                          openInfo === "delivery"
                            ? "product-accordion__icon--open"
                            : ""
                        }
                      />
                    </button>

                    <div
                      className={`product-accordion__content ${
                        openInfo === "delivery"
                          ? "product-accordion__content--open"
                          : ""
                      }`}
                    >
                      <p>
                         {t("product.deliveryText")}
                      </p>
                    </div>
                  </div>

                  <div className="product-accordion">
                    <button
                      type="button"
                      className="product-accordion__trigger"
                      onClick={() =>
                        setOpenInfo((current) =>
                          current === "composition"
                            ? null
                            : "composition"
                        )
                      }
                      aria-expanded={openInfo === "composition"}
                    >
                       <span>{t("product.compositionCare")}</span>
                      <ChevronDown
                        size={17}
                        strokeWidth={1.25}
                        className={
                          openInfo === "composition"
                            ? "product-accordion__icon--open"
                            : ""
                        }
                      />
                    </button>

                    <div
                      className={`product-accordion__content ${
                        openInfo === "composition"
                          ? "product-accordion__content--open"
                          : ""
                      }`}
                    >
                      <p>
                         {t("product.careText")}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {relatedProducts.length > 0 && (
          <section className="product-related">
            <div className="container-wide">
              <div className="product-related__heading">
                <div>
                  <span className="label">
                     {t("product.youMayLike")}
                  </span>

                  <h2 className="heading-lg">
                     {t("product.completeSelection")}
                  </h2>
                </div>
              </div>

              <ProductSlider products={relatedProducts} />
            </div>
          </section>
        )}

        <section className="product-editorial">
          <div className="container">
            <div className="product-editorial__inner">
              <span className="label">
                 {t("shop.perspective")}
              </span>

              <p>
                 {t("product.editorial")}
              </p>

              <Link to="/about">
                 {t("product.explorePerspective")}
                <ArrowRight
                  size={16}
                  strokeWidth={1.25}
                />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Product;