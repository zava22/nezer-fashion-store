import { useRef } from "react";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Autoplay, EffectFade, Keyboard, A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import slides from "../../data/slider";

import "swiper/css";
import "swiper/css/effect-fade";
import "./HeroSlider.css";

function HeroSlider() {
  const swiperRef = useRef(null);

  const handlePrevious = () => {
    swiperRef.current?.slidePrev();
  };

  const handleNext = () => {
    swiperRef.current?.slideNext();
  };

  const handleExplore = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth",
    });
  };

  return (
    <section className="hero-slider" aria-label="NEZÉR featured collections">
      <Swiper
        modules={[Autoplay, EffectFade, Keyboard, A11y]}
        effect="fade"
        fadeEffect={{
          crossFade: true,
        }}
        speed={1100}
        autoplay={{
          delay: 6500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        keyboard={{
          enabled: true,
        }}
        loop={slides.length > 1}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        className="hero-slider__swiper"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            {({ isActive }) => (
              <article
                className={`hero-slide ${
                  isActive ? "hero-slide--active" : ""
                }`}
              >
                <picture className="hero-slide__picture">
                  <source
                    media="(max-width: 768px)"
                    srcSet={slide.mobileImage || slide.image}
                  />

                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="hero-slide__image"
                  />
                </picture>

                <div className="hero-slide__overlay" />

                <div className="hero-slide__content container-wide">
                  <div className="hero-slide__copy">
                    <span className="hero-slide__eyebrow">
                      {slide.eyebrow}
                    </span>

                    <span className="hero-slide__season">
                      {slide.season}
                    </span>

                    <h1 className="hero-slide__title">
                      {slide.title}
                      <br />
                      <em>{slide.titleAccent}</em>
                    </h1>

                    <p className="hero-slide__description">
                      {slide.description}
                    </p>

                    <Link
                      to={slide.buttonPath}
                      className="hero-slide__cta"
                    >
                      <span>{slide.buttonLabel}</span>
                      <ArrowRight size={16} strokeWidth={1.2} />
                    </Link>
                  </div>
                </div>

                <div className="hero-slide__footer container-wide">
                  <div className="hero-slide__scroll">
                    <button
                      type="button"
                      onClick={handleExplore}
                      aria-label="Scroll to explore"
                    >
                      <span>Scroll to explore</span>
                      <ArrowDown size={15} strokeWidth={1.2} />
                    </button>
                  </div>
                </div>
              </article>
            )}
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="hero-slider__controls">
        <button
          type="button"
          className="hero-slider__control"
          onClick={handlePrevious}
          aria-label="Previous slide"
        >
          <ArrowLeft size={18} strokeWidth={1.2} />
        </button>

        <div className="hero-slider__pagination">
          <span className="hero-slider__pagination-current">01</span>
          <span className="hero-slider__pagination-line" />
          <span className="hero-slider__pagination-total">
            {String(slides.length).padStart(2, "0")}
          </span>
        </div>

        <button
          type="button"
          className="hero-slider__control"
          onClick={handleNext}
          aria-label="Next slide"
        >
          <ArrowRight size={18} strokeWidth={1.2} />
        </button>
      </div>
    </section>
  );
}

export default HeroSlider;