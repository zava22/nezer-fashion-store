import { Heart, ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import ProductCard from "../../components/ProductCard/ProductCard";
import { useFavorites } from "../../hooks/useFavorites";

import "./Favorites.css";

function Favorites() {
  const { favorites, clearFavorites } = useFavorites();

  return (
    <div className="favorites-page">
      <Header />

      <main>
        <section className="favorites-hero">
          <div className="container-wide">
            <div className="favorites-hero__top">
              <span className="label">Your selection</span>

              {favorites.length > 0 && (
                <button
                  type="button"
                  className="favorites-hero__clear"
                  onClick={clearFavorites}
                >
                  Clear all
                </button>
              )}
            </div>

            <div className="favorites-hero__content">
              <h1 className="display-lg">Favorites.</h1>

              <p className="body-md">
                Pieces you've chosen to keep close.
              </p>
            </div>

            <div className="favorites-hero__meta">
              <span>
                {favorites.length}{" "}
                {favorites.length === 1 ? "piece" : "pieces"}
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
                Nothing saved yet.
              </h2>

              <p className="body-sm">
                Keep your favorite pieces here while you explore
                the collection.
              </p>

              <Link
                to="/shop"
                className="favorites-empty__link"
              >
                <span>Explore collection</span>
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
                <span className="label">Saved pieces</span>

                <Link
                  to="/shop"
                  className="favorites-products__shop"
                >
                  Continue exploring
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
              <span>Back to collection</span>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Favorites;