import { useEffect, useRef, useState } from "react";
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Autoplay, EffectFade, Keyboard, A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import slides from "../../data/slider";
import { useLanguage } from "../../context/LanguageContext";

import "swiper/css";
import "swiper/css/effect-fade";
import "./HeroSlider.css";

function HeroSlider() {
  const { t } = useLanguage();
  const swiperRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const totalSlides = slides.length;

  const updateActiveSlide = (swiper) => {
    if (!swiper) {
      return;
    }

    setActiveIndex(
      typeof swiper.realIndex === "number"
        ? swiper.realIndex
        : swiper.activeIndex
    );
  };

  const goToPrevious = () => {
    swiperRef.current?.slidePrev();
  };

  const goToNext = () => {
    swiperRef.current?.slideNext();
  };

  const goToSlide = (index) => {
    swiperRef.current?.slideToLoop(index);
  };

  useEffect(() => {
    if (!swiperRef.current || totalSlides <= 1) {
      return;
    }

    if (isPaused) {
      swiperRef.current.autoplay?.pause();
    } else {
      swiperRef.current.autoplay?.resume();
    }
  }, [isPaused, totalSlides]);

  if (!slides.length) {
    return null;
  }

  const currentSlide = slides[activeIndex] || slides[0];

  return (
    <section
      className="hero-slider"
      aria-label="NEZÉR featured collections"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <Swiper
        modules={[
          Autoplay,
          EffectFade,
          Keyboard,
          A11y,
        ]}
        effect="fade"
        fadeEffect={{
          crossFade: true,
        }}
        loop={totalSlides > 1}
        speed={1100}
        autoplay={
          totalSlides > 1
            ? {
                delay: 5600,
                disableOnInteraction: false,
                pauseOnMouseEnter: false,
              }
            : false
        }
        keyboard={{
          enabled: true,
          onlyInViewport: true,
        }}
        a11y={{
          enabled: true,
        }}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          updateActiveSlide(swiper);
        }}
        onSlideChange={updateActiveSlide}
        onRealIndexChange={updateActiveSlide}
        className="hero-slider__swiper"
      >
        {slides.map((slide, index) => {
           const {
            id,
            image,
            mobileImage,
             eyebrow: sourceEyebrow,
             title: sourceTitle,
            subtitle,
             buttonLabel: sourceButtonLabel,
            buttonPath,
            align = "left",
            theme = "light",
           } = slide;
           const slideKey = id === 1 ? "one" : id === 2 ? "two" : "three";
           const eyebrow = t(`hero.slides.${slideKey}Eyebrow`) || sourceEyebrow;
           const title = t(`hero.slides.${slideKey}Title`) || sourceTitle;
           const localizedSubtitle = t(`hero.slides.${slideKey}Subtitle`);
           const buttonLabel = t(`hero.slides.${slideKey}Button`) || sourceButtonLabel;

          return (
            <SwiperSlide key={id || index}>
              <article
                className={`hero-slide hero-slide--${align} hero-slide--${theme}`}
              >
                <picture className="hero-slide__media">
                  {mobileImage && (
                    <source
                      media="(max-width: 768px)"
                      srcSet={mobileImage}
                    />
                  )}

                  {image ? (
                    <img
                      src={image}
                      alt={`${title} — NEZÉR`}
                      className="hero-slide__image"
                    />
                  ) : (
                    <div className="hero-slide__fallback">
                      <span>NEZÉR</span>
                    </div>
                  )}
                </picture>

                <div className="hero-slide__overlay" />

                <div className="hero-slide__content container-wide">
                  <div className="hero-slide__text">
                    <span className="hero-slide__eyebrow">
                      {eyebrow}
                    </span>

                    <h1 className="hero-slide__title">
                      {title}
                    </h1>

                    {subtitle && (
                      <p className="hero-slide__subtitle">
                       {localizedSubtitle || subtitle}
                      </p>
                    )}

                    {buttonLabel && buttonPath && (
                      <Link
                        to={buttonPath}
                        className="hero-slide__cta"
                      >
                        <span>{buttonLabel}</span>

                        <ArrowDownRight
                          size={17}
                          strokeWidth={1.25}
                        />
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            </SwiperSlide>
          );
        })}
      </Swiper>

      {/* ========================================
          Bottom Controls
          ======================================== */}

      <div className="hero-slider__controls container-wide">
        <div className="hero-slider__status">
          <span className="hero-slider__current">
            {String(activeIndex + 1).padStart(
              2,
              "0"
            )}
          </span>

          <span className="hero-slider__slash">
            /
          </span>

          <span>
            {String(totalSlides).padStart(
              2,
              "0"
            )}
          </span>

          <span className="hero-slider__label">
            {currentSlide?.eyebrow}
          </span>
        </div>

        <div className="hero-slider__actions">
          <button
            type="button"
            className="hero-slider__arrow"
            onClick={goToPrevious}
             aria-label={t("hero.previous")}
          >
            <ArrowLeft
              size={18}
              strokeWidth={1.25}
            />
          </button>

          <div className="hero-slider__pagination">
            {slides.map((slide, index) => (
              <button
                type="button"
                key={slide.id || index}
                className={`hero-slider__dot ${
                  activeIndex === index
                    ? "hero-slider__dot--active"
                    : ""
                }`}
                onClick={() =>
                  goToSlide(index)
                }
                 aria-label={t("hero.goTo", { number: index + 1 })}
                aria-current={
                  activeIndex === index
                    ? "true"
                    : undefined
                }
              >
                <span />
              </button>
            ))}
          </div>

          <button
            type="button"
            className="hero-slider__arrow"
            onClick={goToNext}
             aria-label={t("hero.next")}
          >
            <ArrowRight
              size={18}
              strokeWidth={1.25}
            />
          </button>
        </div>
      </div>

      {/* ========================================
          Progress
          ======================================== */}

      <div
        className={`hero-slider__progress ${
          isPaused
            ? "hero-slider__progress--paused"
            : ""
        }`}
        aria-hidden="true"
      >
        <span
          style={{
            width: `${
              totalSlides
                ? ((activeIndex + 1) /
                    totalSlides) *
                  100
                : 0
            }%`,
          }}
        />
      </div>
    </section>
  );
}

export default HeroSlider;