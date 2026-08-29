import { useMemo, useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ChevronDown, SlidersHorizontal, X, Loader } from "lucide-react";

import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import ProductCard from "../../components/ProductCard/ProductCard";
import categories from "../../data/categories";

import "./Shop.css";

// ⚠️ UPDATE THIS URL to match your Express server domain & port
const API_BASE_URL = "http://localhost:5000/api/products";

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-low", label: "Price: Low to high" },
  { value: "price-high", label: "Price: High to low" },
  { value: "name", label: "Name" },
];

function Shop() {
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
        const endpoint =
          selectedCategory === "all"
            ? API_BASE_URL
            : `${API_BASE_URL}?category=${encodeURIComponent(selectedCategory)}`;

        const response = await fetch(endpoint);

        if (!response.ok) {
          throw new Error(`Server error: ${response.status}`);
        }

        const data = await response.json();

        // Ensure returned payload is an array before setting state
        if (Array.isArray(data)) {
          setProducts(data);
        } else {
          setProducts([]);
        }
      } catch (err) {
        console.error("Error fetching MongoDB products:", err);
        setError("Could not load products. Make sure your Express backend is running and CORS is enabled.");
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
          return Number(a.price) - Number(a.price);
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
      ? "All"
      : categories.find((c) => c.slug === selectedCategory)?.name ||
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
              <span className="label">The collection</span>
              <span className="shop-hero__line" />
              <span className="shop-hero__number">
                {String(products.length).padStart(2, "0")} pieces
              </span>
            </div>

            <div className="shop-hero__content">
              <h1 className="display-lg">
                The
                <br />
                collection.
              </h1>
              <p className="body-md">
                A considered wardrobe of modern essentials, tailored layers and
                quiet finishing pieces.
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
                  All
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
                    {category.name}
                  </button>
                ))}
              </div>

              <div className="shop-toolbar__right">
                <label
                  className="shop-toolbar__sort"
                  htmlFor="desktop-shop-sort"
                >
                  <span>Sort</span>

                  <select
                    id="desktop-shop-sort"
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

                <button
                  type="button"
                  className="shop-toolbar__desktop-filter"
                  onClick={() => setIsFilterOpen(true)}
                >
                  <SlidersHorizontal size={15} strokeWidth={1.25} />
                  Filters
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
                Filters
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
                  aria-label="Clear filters"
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
                  ? "All types"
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
                  Loading collection...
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
                  Retry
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
                <span className="label">Nothing found</span>
                <h2 className="heading-md">
                  No pieces match
                  <br />
                  your selection.
                </h2>
                <p className="body-sm">
                  Try another category or clear current filters.
                </p>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="shop-products__clear"
                >
                  Clear filters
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
            <span className="label">The NEZÉR perspective</span>
            <h2 className="heading-lg">
              Less noise.
              <br />
              More intention.
            </h2>

            <Link to="/about" className="shop-cta__link">
              <span>Discover NEZÉR</span>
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
        aria-label="Shop filters"
      >
        <div className="shop-filter-drawer__header">
          <div>
            <span className="label">Refine</span>
            <h2>Filters</h2>
          </div>

          <button
            type="button"
            onClick={() => setIsFilterOpen(false)}
            aria-label="Close filters"
          >
            <X size={21} strokeWidth={1.3} />
          </button>
        </div>

        <div className="shop-filter-drawer__body">
          {/* Category */}
          <div className="shop-filter-group">
            <span className="shop-filter-group__title">Category</span>
            <div className="shop-filter-group__options">
              <button
                type="button"
                className={selectedCategory === "all" ? "shop-filter-option--active" : ""}
                onClick={() => handleCategoryChange("all")}
              >
                All
              </button>

              {categories.map((category) => (
                <button
                  type="button"
                  key={category.id}
                  className={selectedCategory === category.slug ? "shop-filter-option--active" : ""}
                  onClick={() => handleCategoryChange(category.slug)}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          {/* Product Type */}
          {subcategories.length > 0 && (
            <div className="shop-filter-group">
              <span className="shop-filter-group__title">Type</span>
              <div className="shop-filter-group__options">
                <button
                  type="button"
                  className={selectedSubcategory === "all" ? "shop-filter-option--active" : ""}
                  onClick={() => handleSubcategoryChange("all")}
                >
                  All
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
            Clear filters
          </button>

          <button
            type="button"
            className="shop-filter-drawer__apply"
            onClick={() => setIsFilterOpen(false)}
          >
            Show {filteredProducts.length}{" "}
            {filteredProducts.length === 1 ? "piece" : "pieces"}
          </button>
        </div>
      </aside>

      <Footer />
    </div>
  );
}

export default Shop;