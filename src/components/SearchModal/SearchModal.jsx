import { useEffect, useRef, useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import { Link } from "react-router-dom";

import { getProducts } from "../../services/api";
import { useLanguage } from "../../context/LanguageContext";

import "./SearchModal.css";

const SUGGESTIONS = [
  "newArrivals",
  "outerwear",
  "knitwear",
  "accessories",
];

function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const inputRef = useRef(null);
  const { t } = useLanguage();

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const timeout = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 150);

    return () => {
      window.clearTimeout(timeout);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || !query.trim()) {
      setProducts([]);
      return;
    }
    let active = true;
    setIsSearching(true);
    getProducts()
      .then((items) => active && setProducts(items))
      .catch(() => active && setProducts([]))
      .finally(() => active && setIsSearching(false));
    return () => { active = false; };
  }, [isOpen, query]);

  const results = products
    .filter((product) => [product.name, product.category, product.subcategory, product.description, ...(product.colors || [])].filter(Boolean).join(" ").toLowerCase().includes(query.trim().toLowerCase()))
    .slice(0, 6);

  const handleSuggestion = (suggestion) => {
    setQuery(suggestion);
  };

  const handleClose = () => {
    setQuery("");
    onClose();
  };

  return (
    <>
      <div
        className={`search-modal__backdrop ${
          isOpen ? "search-modal__backdrop--open" : ""
        }`}
        onClick={handleClose}
        aria-hidden="true"
      />

      <div
        className={`search-modal ${
          isOpen ? "search-modal--open" : ""
        }`}
        aria-hidden={!isOpen}
      >
        <div className="search-modal__inner">
          <div className="search-modal__top container-wide">
            <span className="search-modal__brand">NEZÉR</span>

            <button
              type="button"
              className="search-modal__close"
              onClick={handleClose}
            aria-label={t("actions.close")}
            >
              <X size={21} strokeWidth={1.3} />
            </button>
          </div>

          <div className="search-modal__content container">
            <div className="search-modal__label-row">
               <span className="label">{t("search.title")}</span>

              {query && (
                <span className="search-modal__result-count">
                  {results.length}{" "}
                  {results.length === 1 ? t("common.result") : t("common.results")}
                </span>
              )}
            </div>

            <div className="search-modal__input-wrapper">
              <Search
                size={24}
                strokeWidth={1.2}
              />

              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t("search.placeholder")}
                aria-label={t("search.placeholder")}
                autoComplete="off"
              />

              {query && (
                <button
                  type="button"
                  className="search-modal__clear"
                  onClick={() => setQuery("")}
                   aria-label={t("actions.clear")}
                >
                  <X size={17} strokeWidth={1.3} />
                </button>
              )}
            </div>

            {!query ? (
              <div className="search-modal__suggested">
                <span className="label">
                   {t("search.suggested")}
                </span>

                <div className="search-modal__tags">
                  {SUGGESTIONS.map((suggestion) => (
                    <button
                      type="button"
                      key={suggestion}
                      onClick={() =>
                        handleSuggestion(t(`search.suggestions.${suggestion}`))
                      }
                    >
                      {t(`search.suggestions.${suggestion}`)}
                    </button>
                  ))}
                </div>
              </div>
            ) : isSearching ? (
              <div className="search-modal__empty"><span className="label">{t("search.searching")}</span></div>
            ) : results.length > 0 ? (
              <div className="search-modal__results">
                {results.map((product) => (
                  <Link
                    key={product.id}
                    to={`/product/${product.slug}`}
                    className="search-result"
                    onClick={handleClose}
                  >
                    <div className="search-result__image">
                      {product.images?.[0] ? (
                        <img
                          src={product.images[0]}
                          alt={product.name}
                        />
                      ) : (
                        <span>NEZÉR</span>
                      )}
                    </div>

                    <div className="search-result__content">
                      <span className="search-result__category">
                        {product.category} /{" "}
                        {product.subcategory}
                      </span>

                      <h3>{product.name}</h3>

                      <span className="search-result__price">
                        {product.currency || "$"}
                        {Number(product.price).toLocaleString()}
                      </span>
                    </div>

                    <ArrowRight
                      className="search-result__arrow"
                      size={17}
                      strokeWidth={1.25}
                    />
                  </Link>
                ))}

                <Link
                  to="/shop"
                  className="search-modal__all-results"
                  onClick={handleClose}
                >
                  <span>{t("search.viewAll")}</span>
                  <ArrowRight
                    size={16}
                    strokeWidth={1.25}
                  />
                </Link>
              </div>
            ) : (
              <div className="search-modal__empty">
                <span className="label">
                   {t("search.noResults")}
                </span>

                <h2>
                  {t("search.nothingMatched", { query })}
                  <br />
                  “{query}”.
                </h2>

                <p>
                  {t("search.tryDifferent")}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default SearchModal;