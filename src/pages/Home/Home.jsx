import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import Header from "../../components/Header/Header";
import HeroSlider from "../../components/HeroSlider/HeroSlider";
import FeatureBar from "../../components/FeatureBar/FeatureBar";
import CategoryCard from "../../components/CategoryCard/CategoryCard";
import SectionHeader from "../../components/SectionHeader/SectionHeader";
import ProductSlider from "../../components/ProductSlider/ProductSlider";
import Footer from "../../components/Footer/Footer";

import categories from "../../data/categories";

import { getProducts } from "../../services/api";
import { useLanguage } from "../../context/LanguageContext";

import useReveal from "../../hooks/useReveal";

import "./Home.css";

function Home() {
  const { t } = useLanguage();
  const [newArrivals, setNewArrivals] = useState([]);
  const [bestSellers, setBestSellers] = useState([]);

  useEffect(() => {
    Promise.all([getProducts("?newArrival=true"), getProducts("?bestSeller=true")])
      .then(([arrivals, sellers]) => {
        setNewArrivals(arrivals);
        setBestSellers(sellers);
      })
      .catch((error) => console.error("Unable to load homepage products", error));
  }, []);

  const localizeCategory = (category) => category && ({
    ...category,
    name: t(`categories.${category.slug}`),
    eyebrow: `${String(category.id).padStart(2, "0")} / ${t(`categories.${category.slug}`)}`,
    description: t(`categories.${category.slug}Description`),
  });

  const womenCategory = localizeCategory(categories.find(
    (category) => category.slug === "women"
  ));

  const menCategory = localizeCategory(categories.find(
    (category) => category.slug === "men"
  ));

  const outerwearCategory = localizeCategory(categories.find(
    (category) => category.slug === "outerwear"
  ));

  const accessoriesCategory = localizeCategory(categories.find(
    (category) => category.slug === "accessories"
  ));

  /* ========================================
     Reveal Refs
     ======================================== */

  const categoriesRef = useReveal({
    threshold: 0.08,
  });

  const newArrivalsRef = useReveal({
    threshold: 0.1,
  });

  const editorialRef = useReveal({
    threshold: 0.08,
  });

  const bestSellersRef = useReveal({
    threshold: 0.1,
  });

  const statementRef = useReveal({
    threshold: 0.1,
  });

  const newsletterRef = useReveal({
    threshold: 0.1,
  });

  return (
    <div className="home-page">
      <Header />

      <main>
        {/* ========================================
            Hero
            ======================================== */}

        <HeroSlider />

        {/* ========================================
            Feature Bar
            ======================================== */}

        <div className="home-feature-reveal">
          <FeatureBar />
        </div>

        {/* ========================================
            Shop By Category
            ======================================== */}

        <section
          className="home-categories"
          id="collections"
          ref={categoriesRef}
        >
          <div className="container-wide">
            <div className="reveal reveal--up">
              <SectionHeader
                eyebrow={t("home.explore")}
                title={t("home.shopByCategory")}
                description={t("home.categoryDescription")}
                linkLabel={t("home.viewAll")}
                linkPath="/shop"
              />
            </div>

            <div className="home-categories__grid reveal-stagger">
              {womenCategory && (
                <div>
                  <CategoryCard
                    name={womenCategory.name}
                    image={womenCategory.image}
                    path={womenCategory.path}
                    eyebrow={womenCategory.eyebrow}
                    description={
                      womenCategory.description
                    }
                    featured
                  />
                </div>
              )}

              <div className="home-categories__side">
                {menCategory && (
                  <div>
                    <CategoryCard
                      name={menCategory.name}
                      image={menCategory.image}
                      path={menCategory.path}
                      eyebrow={menCategory.eyebrow}
                      description={
                        menCategory.description
                      }
                    />
                  </div>
                )}

                {outerwearCategory && (
                  <div>
                    <CategoryCard
                      name={
                        outerwearCategory.name
                      }
                      image={
                        outerwearCategory.image
                      }
                      path={
                        outerwearCategory.path
                      }
                      eyebrow={
                        outerwearCategory.eyebrow
                      }
                      description={
                        outerwearCategory.description
                      }
                    />
                  </div>
                )}
              </div>
            </div>

            {accessoriesCategory && (
              <div className="home-categories__wide reveal reveal--up reveal-delay-2">
                <CategoryCard
                  name={
                    accessoriesCategory.name
                  }
                  image={
                    accessoriesCategory.image
                  }
                  path={
                    accessoriesCategory.path
                  }
                  eyebrow={
                    accessoriesCategory.eyebrow
                  }
                  description={
                    accessoriesCategory.description
                  }
                  featured
                />
              </div>
            )}
          </div>
        </section>

        {/* ========================================
            New Arrivals
            ======================================== */}

        <section
          className="home-products home-products--new"
          ref={newArrivalsRef}
        >
          <div className="container-wide">
            <div className="reveal reveal--up">
              <SectionHeader
                eyebrow={t("home.latest")}
                title={t("home.newArrivals")}
                description={t("home.newArrivalsDescription")}
                linkLabel={t("home.shopNewArrivals")}
                linkPath="/shop"
              />
            </div>

            <div className="reveal reveal--up reveal-delay-2">
              <ProductSlider
                products={newArrivals}
              />
            </div>
          </div>
        </section>

        {/* ========================================
            Editorial Campaign
            ======================================== */}

        <section
          className="home-editorial"
          ref={editorialRef}
        >
          <div className="home-editorial__media">
            <img
              src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=2200&q=90"
              alt="NEZÉR editorial campaign"
              loading="lazy"
            />
          </div>

          <div className="home-editorial__content container-wide">
            <div className="home-editorial__copy">
                <span className="home-editorial__eyebrow label reveal reveal--up">
                 {t("hero.slides.threeEyebrow")}
              </span>

              <h2 className="home-editorial__title reveal reveal--up reveal-delay-1">
                 {t("hero.slides.threeTitle")}
                <br />
                 <em>{t("home.ofForm")}</em>
              </h2>

              <p className="home-editorial__description reveal reveal--up reveal-delay-2">
                {t("hero.slides.threeSubtitle")}
              </p>

              <Link
                to="/about"
                className="home-editorial__link reveal reveal--up reveal-delay-3"
              >
                 <span>{t("home.readEditorial")}</span>

                <ArrowRight
                  size={16}
                  strokeWidth={1.25}
                />
              </Link>
            </div>
          </div>
        </section>

        {/* ========================================
            Best Sellers
            ======================================== */}

        <section
          className="home-products home-products--best"
          ref={bestSellersRef}
        >
          <div className="container-wide">
            <div className="reveal reveal--up">
              <SectionHeader
                eyebrow={t("home.consideredEdit")}
                title={t("home.bestSellers")}
                description={t("home.bestSellersDescription")}
                linkLabel={t("home.shopBestSellers")}
                linkPath="/shop"
              />
            </div>

            <div className="reveal reveal--up reveal-delay-2">
              <ProductSlider
                products={bestSellers}
              />
            </div>
          </div>
        </section>

        {/* ========================================
            Brand Statement
            ======================================== */}

        <section
          className="home-statement"
          ref={statementRef}
        >
          <div className="container">
            <div className="home-statement__inner">
              <span className="home-statement__eyebrow label reveal reveal--up">
                 {t("home.perspective")}
              </span>

              <blockquote className="home-statement__quote reveal reveal--up reveal-delay-1">
                {t("home.statement")}
              </blockquote>

              <div className="home-statement__bottom reveal reveal--up reveal-delay-2">
                <span className="home-statement__line" />

                <p>
                   {t("home.statementDescription")}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================
            Newsletter
            ======================================== */}

        <section
          className="home-newsletter"
          ref={newsletterRef}
        >
          <div className="container">
            <div className="home-newsletter__inner">
              <div className="home-newsletter__heading reveal reveal--up">
                <span className="label">
                   {t("home.stayInformed")}
                </span>

                <h2 className="heading-lg">
                   {t("home.joinJournal")}
                </h2>
              </div>

              <div className="home-newsletter__form-wrapper reveal reveal--up reveal-delay-2">
                <p className="home-newsletter__description">
                   {t("home.newsletterDescription")}
                </p>

                <form
                  className="home-newsletter__form"
                  onSubmit={(event) =>
                    event.preventDefault()
                  }
                >
                  <label
                    htmlFor="newsletter-email"
                    className="sr-only"
                  >
                   {t("common.email")}
                  </label>

                  <input
                    id="newsletter-email"
                    type="email"
                   placeholder={t("home.emailPlaceholder")}
                    autoComplete="email"
                    required
                  />

                  <button type="submit">
                     <span>{t("home.subscribe")}</span>

                    <ArrowRight
                      size={16}
                      strokeWidth={1.25}
                    />
                  </button>
                </form>

                <span className="home-newsletter__note">
                   {t("home.subscriptionNote")}
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Home;