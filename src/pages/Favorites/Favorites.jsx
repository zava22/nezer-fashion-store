import { Heart, ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import ProductCard from "../../components/ProductCard/ProductCard";
import { useFavorites } from "../../hooks/useFavorites";
import { useLanguage } from "../../context/LanguageContext";

import "./Favorites.css";

function Favorites() {
  const { favorites, clearFavorites } = useFavorites();
  const { t } = useLanguage();

  return (
    <div className="favorites-page">
      <Header />

      <main>
        <section className="favorites-hero">
          <div className="container-wide">
            <div className="favorites-hero__top">
               <span className="label">{t("favorites.selection")}</span>

              {favorites.length > 0 && (
                <button
                  type="button"
                  className="favorites-hero__clear"
                  onClick={clearFavorites}
                >
                   {t("favorites.clearAll")}
                </button>
              )}
            </div>

             <div className="favorites-hero__content">
               <h1 className="display-lg">{t("favorites.title")}</h1>

              <p className="body-md">
                 {t("favorites.description")}
              </p>
            </div>

            <div className="favorites-hero__meta">
              <span>
                {favorites.length}{" "}
                 {favorites.length === 1 ? t("common.piece") : t("common.pieces")}
              </span>

              <Heart
                size={18}
                strokeWidth={1.25}
              />
            </div>
          </div>
        </section>

        {favorites.length === 0 ? (
          <section className="favorites-empty">
            <div className="container">
              <div className="favorites-empty__icon">
                <Heart
                  size={26}
                  strokeWidth={1.15}
                />
              </div>

              <h2 className="heading-md">
                 {t("favorites.emptyTitle")}
              </h2>

              <p className="body-sm">
                 {t("favorites.emptyDescription")}
              </p>

              <Link
                to="/shop"
                className="favorites-empty__link"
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
          <section className="favorites-products">
            <div className="container-wide">
              <div className="favorites-products__header">
                 <span className="label">{t("favorites.savedPieces")}</span>

                <Link
                  to="/shop"
                  className="favorites-products__shop"
                >
                   {t("favorites.continueExploring")}
                  <ArrowRight
                    size={15}
                    strokeWidth={1.25}
                  />
                </Link>
              </div>

              <div className="favorites-products__grid">
                {favorites.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="favorites-bottom">
          <div className="container-wide">
            <Link
              to="/shop"
              className="favorites-bottom__back"
            >
              <ArrowLeft
                size={16}
                strokeWidth={1.25}
              />
               <span>{t("actions.backToCollection")}</span>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Favorites;