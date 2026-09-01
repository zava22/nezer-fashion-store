import { useMemo, useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ChevronDown, SlidersHorizontal, X, Loader } from "lucide-react";

import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import ProductCard from "../../components/ProductCard/ProductCard";
import categories from "../../data/categories";
import { getProducts } from "../../services/api";
import { useLanguage } from "../../context/LanguageContext";

import "./Shop.css";

// ⚠️ UPDATE THIS URL to match your Express server domain & port
const sortOptions = [
  { value: "featured", labelKey: "featured" },
  { value: "newest", labelKey: "newest" },
  { value: "price-low", labelKey: "priceLow" },
  { value: "price-high", labelKey: "priceHigh" },
  { value: "name", labelKey: "nameSort" },
];

function Shop() {
  const { t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  // Async API State
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter State from Search Params
  const selectedCategory = searchParams.get("category") || "all";
  const selectedSubcategory = searchParams.get("subcategory") || "all";
  const [sortBy, setSortBy] = useState("featured");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  /* ========================================
     Fetch Products from MongoDB via API
     ======================================== */
  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const query = selectedCategory === "all"
          ? ""
          : `?category=${encodeURIComponent(selectedCategory)}`;
        setProducts(await getProducts(query));
      } catch (err) {
        console.error("Error fetching MongoDB products:", err);
        setError(err.message || "Could not load products.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, [selectedCategory]);

  /* ========================================
     Dynamic Subcategories
     ======================================== */
  const subcategories = useMemo(() => {
    const availableTypes = [
      ...new Set(
        products
          .map((product) => product.subcategory)
          .filter(Boolean)
      ),
    ];
    return availableTypes.sort((a, b) => a.localeCompare(b));
  }, [products]);

  /* ========================================
     Filter + Sort
     ======================================== */
  const filteredProducts = useMemo(() => {
    const result =
      selectedSubcategory === "all"
        ? products
        : products.filter(
            (product) =>
              product.subcategory?.toLowerCase() ===
              selectedSubcategory.toLowerCase()
          );

    return [...result].sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return Number(b.newArrival) - Number(a.newArrival);
        case "price-low":
          return Number(a.price) - Number(b.price);
        case "price-high":
          return Number(b.price) - Number(a.price);
        case "name":
          return (a.name || "").localeCompare(b.name || "");
        case "featured":
        default:
          return (
            Number(b.featured) - Number(a.featured) ||
            Number(b.bestseller) - Number(a.bestseller) ||
            Number(b.newArrival) - Number(a.newArrival)
          );
      }
    });
  }, [products, selectedSubcategory, sortBy]);

  /* ========================================
     Handlers
     ======================================== */
  const handleCategoryChange = (category) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (category === "all") {
        next.delete("category");
      } else {
        next.set("category", category);
      }
      next.delete("subcategory");
      return next;
    });
  };

  const handleSubcategoryChange = (subcategory) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (subcategory === "all") {
        next.delete("subcategory");
      } else {
        next.set("subcategory", subcategory);
      }
      return next;
    });
  };

  const clearFilters = () => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.delete("category");
      next.delete("subcategory");
      return next;
    });
  };

  const hasActiveFilters =
    selectedCategory !== "all" || selectedSubcategory !== "all";

  const selectedCategoryName =
    selectedCategory === "all"
      ? t("common.all")
      : t(`categories.${selectedCategory}`) ||
        selectedCategory;

  return (
    <div className="shop-page">
      <Header />

      <main>
        {/* ========================================
            Shop Hero
            ======================================== */}
        <section className="shop-hero">
          <div className="container-wide">
            <div className="shop-hero__eyebrow">
               <span className="label">{t("shop.collection")}</span>
              <span className="shop-hero__line" />
              <span className="shop-hero__number">
                 {String(products.length).padStart(2, "0")} {t("common.pieces")}
              </span>
            </div>

            <div className="shop-hero__content">
              <h1 className="display-lg">
                 {t("shop.title")}
              </h1>
              <p className="body-md">
                 {t("shop.description")}
              </p>
            </div>
          </div>
        </section>

        {/* ========================================
            Toolbar
            ======================================== */}
        <section className="shop-toolbar">
          <div className="container-wide">
            <div className="shop-toolbar__desktop">
              <div className="shop-toolbar__categories">
                <button
                  type="button"
                  className={`shop-toolbar__category ${
                    selectedCategory === "all"
                      ? "shop-toolbar__category--active"
                      : ""
                  }`}
                  onClick={() => handleCategoryChange("all")}
                >
                   {t("common.all")}
                </button>

                {categories.map((category) => (
                  <button
                    type="button"
                    key={category.id}
                    className={`shop-toolbar__category ${
                      selectedCategory === category.slug
                        ? "shop-toolbar__category--active"
                        : ""
                    }`}
                    onClick={() => handleCategoryChange(category.slug)}
                  >
                         {t(`categories.${category.slug}`)}
                  </button>
                ))}
              </div>

              <div className="shop-toolbar__right">
                <label
                  className="shop-toolbar__sort"
                  htmlFor="desktop-shop-sort"
                >
                   <span>{t("shop.sort")}</span>

                  <select
                    id="desktop-shop-sort"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    {sortOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                         {t(`shop.${option.labelKey}`)}
                      </option>
                    ))}
                  </select>

                  <ChevronDown size={15} strokeWidth={1.25} />
                </label>

                <button
                  type="button"
                  className="shop-toolbar__desktop-filter"
                  onClick={() => setIsFilterOpen(true)}
                >
                  <SlidersHorizontal size={15} strokeWidth={1.25} />
                   {t("actions.filters")}
                </button>
              </div>
            </div>

            {/* Mobile Toolbar */}
            <div className="shop-toolbar__mobile">
              <button
                type="button"
                className="shop-toolbar__mobile-filter"
                onClick={() => setIsFilterOpen(true)}
              >
                <SlidersHorizontal size={15} strokeWidth={1.25} />
                 {t("actions.filters")}
              </button>

              <label
                className="shop-toolbar__sort"
                htmlFor="mobile-shop-sort"
              >
                <select
                  id="mobile-shop-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>

                <ChevronDown size={15} strokeWidth={1.25} />
              </label>
            </div>

            {/* Active Filters */}
            {hasActiveFilters && (
              <div className="shop-toolbar__active">
                {selectedCategory !== "all" && (
                  <span>{selectedCategoryName}</span>
                )}
                {selectedSubcategory !== "all" && (
                  <span>{selectedSubcategory}</span>
                )}
                <button
                  type="button"
                  onClick={clearFilters}
                   aria-label={t("shop.clearFilters")}
                >
                  <X size={13} strokeWidth={1.4} />
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ========================================
            Products Grid / Loading & Error Handling
            ======================================== */}
        <section className="shop-products">
          <div className="container-wide">
            <div className="shop-products__top">
              <span className="shop-products__count">
                {filteredProducts.length}{" "}
                {filteredProducts.length === 1 ? "piece" : "pieces"}
              </span>

              <span className="shop-products__view">
                {selectedCategoryName}
                {" / "}
                {selectedSubcategory === "all"
                   ? t("common.allTypes")
                  : selectedSubcategory}
              </span>
            </div>

            {isLoading ? (
              <div
                className="shop-products__loading"
                style={{ textAlign: "center", padding: "5rem 0" }}
              >
                <Loader className="spinner" size={30} />
                <p style={{ marginTop: "1rem" }} className="body-sm">
                   {t("common.loading")}
                </p>
              </div>
            ) : error ? (
              <div
                className="shop-products__empty"
                style={{ textAlign: "center", padding: "5rem 0" }}
              >
                <h2 className="heading-md">{error}</h2>
                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="shop-products__clear"
                  style={{ marginTop: "1rem" }}
                >
                   {t("actions.retry")}
                </button>
              </div>
            ) : filteredProducts.length > 0 ? (
              <div className="shop-products__grid">
                {filteredProducts.map((product) => (
                  <ProductCard key={product._id || product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="shop-products__empty">
                 <span className="label">{t("shop.nothingFound")}</span>
                <h2 className="heading-md">
                   {t("shop.noMatch")}
                </h2>
                <p className="body-sm">
                   {t("shop.tryAnother")}
                </p>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="shop-products__clear"
                >
                   {t("shop.clearFilters")}
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ========================================
            Closing CTA
            ======================================== */}
        <section className="shop-cta">
          <div className="container">
             <span className="label">{t("shop.perspective")}</span>
            <h2 className="heading-lg">
               {t("shop.lessNoise")}
               <br />
               {t("shop.moreIntention")}
            </h2>

            <Link to="/about" className="shop-cta__link">
               <span>{t("shop.discover")}</span>
              <ChevronDown size={15} strokeWidth={1.25} />
            </Link>
          </div>
        </section>
      </main>

      {/* ========================================
          Mobile Filter Drawer
          ======================================== */}
      <div
        className={`shop-filter-drawer__backdrop ${
          isFilterOpen ? "shop-filter-drawer__backdrop--open" : ""
        }`}
        onClick={() => setIsFilterOpen(false)}
        aria-hidden="true"
      />

      <aside
        className={`shop-filter-drawer ${
          isFilterOpen ? "shop-filter-drawer--open" : ""
        }`}
        aria-hidden={!isFilterOpen}
         aria-label={t("actions.filters")}
      >
        <div className="shop-filter-drawer__header">
          <div>
             <span className="label">{t("shop.refine")}</span>
             <h2>{t("actions.filters")}</h2>
          </div>

          <button
            type="button"
            onClick={() => setIsFilterOpen(false)}
             aria-label={t("actions.close")}
          >
            <X size={21} strokeWidth={1.3} />
          </button>
        </div>

        <div className="shop-filter-drawer__body">
          {/* Category */}
          <div className="shop-filter-group">
             <span className="shop-filter-group__title">{t("common.category")}</span>
            <div className="shop-filter-group__options">
              <button
                type="button"
                className={selectedCategory === "all" ? "shop-filter-option--active" : ""}
                onClick={() => handleCategoryChange("all")}
              >
                 {t("common.all")}
              </button>

              {categories.map((category) => (
                <button
                  type="button"
                  key={category.id}
                  className={selectedCategory === category.slug ? "shop-filter-option--active" : ""}
                  onClick={() => handleCategoryChange(category.slug)}
                >
                   {t(`categories.${category.slug}`)}
                </button>
              ))}
            </div>
          </div>

          {/* Product Type */}
          {subcategories.length > 0 && (
            <div className="shop-filter-group">
               <span className="shop-filter-group__title">{t("common.type")}</span>
              <div className="shop-filter-group__options">
                <button
                  type="button"
                  className={selectedSubcategory === "all" ? "shop-filter-option--active" : ""}
                  onClick={() => handleSubcategoryChange("all")}
                >
                   {t("common.all")}
                </button>

                {subcategories.map((subcategory) => (
                  <button
                    type="button"
                    key={subcategory}
                    className={selectedSubcategory === subcategory ? "shop-filter-option--active" : ""}
                    onClick={() => handleSubcategoryChange(subcategory)}
                  >
                    {subcategory}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="shop-filter-drawer__footer">
          <button
            type="button"
            className="shop-filter-drawer__clear"
            onClick={clearFilters}
          >
             {t("shop.clearFilters")}
          </button>

          <button
            type="button"
            className="shop-filter-drawer__apply"
            onClick={() => setIsFilterOpen(false)}
          >
             {t("actions.viewAll")} {filteredProducts.length}{" "}
             {filteredProducts.length === 1 ? t("common.piece") : t("common.pieces")}
          </button>
        </div>
      </aside>

      <Footer />
    </div>
  );
}

export default Shop;