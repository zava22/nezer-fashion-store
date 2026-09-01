import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { A11y, Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import ProductCard from "../ProductCard/ProductCard";
import { useLanguage } from "../../context/LanguageContext";

import "swiper/css";
import "./ProductSlider.css";

function ProductSlider({
  products = [],
  slidesPerView = 4,
}) {
  const { t } = useLanguage();
  const swiperRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  const totalProducts = products.length;

  useEffect(() => {
    if (!totalProducts) {
      setActiveIndex(0);
      setProgress(0);
      return;
    }

    setActiveIndex(0);
    setProgress(
      totalProducts > 1 ? 1 / totalProducts : 1
    );
  }, [totalProducts]);

  const handlePrevious = () => {
    swiperRef.current?.slidePrev();
  };

  const handleNext = () => {
    swiperRef.current?.slideNext();
  };

  const updateSliderState = (swiper) => {
    if (!swiper) {
      return;
    }

    const current =
      typeof swiper.realIndex === "number"
        ? swiper.realIndex
        : swiper.activeIndex;

    const safeIndex = Math.max(
      0,
      Math.min(current, Math.max(totalProducts - 1, 0))
    );

    setActiveIndex(safeIndex);

    if (totalProducts <= 1) {
      setProgress(totalProducts ? 1 : 0);
      return;
    }

    setProgress((safeIndex + 1) / totalProducts);
  };

  if (!products.length) {
    return (
      <div className="product-slider product-slider--empty">
        <p className="body-sm">
           {t("common.unavailable")}
        </p>
      </div>
    );
  }

  const displayedCurrent = String(
    activeIndex + 1
  ).padStart(2, "0");

  const displayedTotal = String(
    totalProducts
  ).padStart(2, "0");

  return (
    <div className="product-slider">
      {/* ========================================
          Slider Top
          ======================================== */}

      <div className="product-slider__top">
        <div className="product-slider__counter">
          <span className="product-slider__current">
            {displayedCurrent}
          </span>

          <span className="product-slider__slash">
            /
          </span>

          <span>{displayedTotal}</span>
        </div>

        <div className="product-slider__controls">
          <button
            type="button"
            className="product-slider__control"
            onClick={handlePrevious}
             aria-label={t("product.previousImage")}
          >
            <ArrowLeft
              size={17}
              strokeWidth={1.25}
            />
          </button>

          <button
            type="button"
            className="product-slider__control"
            onClick={handleNext}
             aria-label={t("product.nextImage")}
          >
            <ArrowRight
              size={17}
              strokeWidth={1.25}
            />
          </button>
        </div>
      </div>

      {/* ========================================
          Swiper
          ======================================== */}

      <Swiper
        modules={[A11y, Keyboard]}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          updateSliderState(swiper);
        }}
        onSlideChange={updateSliderState}
        onResize={updateSliderState}
        keyboard={{
          enabled: true,
        }}
        watchOverflow
        spaceBetween={20}
        slidesPerView={1.55}
        breakpoints={{
          480: {
            slidesPerView: 2,
            spaceBetween: 16,
          },

          768: {
            slidesPerView: 3,
            spaceBetween: 20,
          },

          1024: {
            slidesPerView,
            spaceBetween: 24,
          },

          1440: {
            slidesPerView: Math.min(
              slidesPerView,
              4.25
            ),
            spaceBetween: 28,
          },
        }}
        className="product-slider__swiper"
      >
        {products.map((product) => (
          <SwiperSlide
            key={product.id || product.slug}
          >
            <ProductCard product={product} />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* ========================================
          Slider Bottom
          ======================================== */}

      <div className="product-slider__bottom">
        <Link
          to="/shop"
          className="product-slider__view-all"
        >
           <span>{t("actions.viewAll")}</span>

          <ArrowRight
            size={16}
            strokeWidth={1.25}
          />
        </Link>

        <div
          className="product-slider__progress"
          aria-hidden="true"
        >
          <span
            className="product-slider__progress-line"
            style={{
              width: `${Math.max(
                progress * 100,
                totalProducts ? 8 : 0
              )}%`,
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default ProductSlider;