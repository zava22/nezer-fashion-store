import { useMemo, useState } from "react";
import {
  Link,
} from "react-router-dom";

import {
  ChevronDown,
  SlidersHorizontal,
  X,
} from "lucide-react";

import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import ProductCard from "../../components/ProductCard/ProductCard";

import categories from "../../data/categories";
import products, {
  getProductsByCategory,
} from "../../data/products";

import "./Shop.css";

const sortOptions = [
  {
    value: "featured",
    label: "Featured",
  },
  {
    value: "newest",
    label: "Newest",
  },
  {
    value: "price-low",
    label: "Price: Low to high",
  },
  {
    value: "price-high",
    label: "Price: High to low",
  },
  {
    value: "name",
    label: "Name",
  },
];

function Shop() {
  const [selectedCategory, setSelectedCategory] =
    useState("all");

  const [selectedSubcategory, setSelectedSubcategory] =
    useState("all");

  const [sortBy, setSortBy] =
    useState("featured");

  const [isFilterOpen, setIsFilterOpen] =
    useState(false);

  /* ========================================
     Base Category Products
     ======================================== */

  const categoryProducts = useMemo(() => {
    return getProductsByCategory(
      selectedCategory
    );
  }, [selectedCategory]);

  /* ========================================
     Dynamic Subcategories
     ======================================== */

  const subcategories = useMemo(() => {
    const availableTypes = [
      ...new Set(
        categoryProducts
          .map(
            (product) =>
              product.subcategory
          )
          .filter(Boolean)
      ),
    ];

    return availableTypes.sort(
      (a, b) => a.localeCompare(b)
    );
  }, [categoryProducts]);

  /* ========================================
     Filter + Sort
     ======================================== */

  const filteredProducts = useMemo(() => {
    const result =
      selectedSubcategory === "all"
        ? categoryProducts
        : categoryProducts.filter(
            (product) =>
              product.subcategory
                ?.toLowerCase() ===
              selectedSubcategory.toLowerCase()
          );

    return [...result].sort(
      (a, b) => {
        switch (sortBy) {
          case "newest":
            return (
              Number(b.newArrival) -
              Number(a.newArrival)
            );

          case "price-low":
            return (
              Number(a.price) -
              Number(b.price)
            );

          case "price-high":
            return (
              Number(b.price) -
              Number(a.price)
            );

          case "name":
            return a.name.localeCompare(
              b.name
            );

          case "featured":
          default:
            return (
              Number(b.featured) -
                Number(a.featured) ||
              Number(b.bestseller) -
                Number(a.bestseller) ||
              Number(b.newArrival) -
                Number(a.newArrival)
            );
        }
      }
    );
  }, [
    categoryProducts,
    selectedSubcategory,
    sortBy,
  ]);

  /* ========================================
     Handlers
     ======================================== */

  const handleCategoryChange = (
    category
  ) => {
    setSelectedCategory(category);
    setSelectedSubcategory("all");
  };

  const handleSubcategoryChange = (
    subcategory
  ) => {
    setSelectedSubcategory(
      subcategory
    );
  };

  const clearFilters = () => {
    setSelectedCategory("all");
    setSelectedSubcategory("all");
  };

  const hasActiveFilters =
    selectedCategory !== "all" ||
    selectedSubcategory !== "all";

  const selectedCategoryName =
    selectedCategory === "all"
      ? "All"
      : categories.find(
          (category) =>
            category.slug ===
            selectedCategory
        )?.name || selectedCategory;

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
              <span className="label">
                The collection
              </span>

              <span className="shop-hero__line" />

              <span className="shop-hero__number">
                {String(products.length).padStart(
                  2,
                  "0"
                )}{" "}
                pieces
              </span>
            </div>

            <div className="shop-hero__content">
              <h1 className="display-lg">
                The
                <br />
                collection.
              </h1>

              <p className="body-md">
                A considered wardrobe of modern
                essentials, tailored layers and quiet
                finishing pieces.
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
                  onClick={() =>
                    handleCategoryChange(
                      "all"
                    )
                  }
                >
                  All
                </button>

                {categories.map(
                  (category) => (
                    <button
                      type="button"
                      key={category.id}
                      className={`shop-toolbar__category ${
                        selectedCategory ===
                        category.slug
                          ? "shop-toolbar__category--active"
                          : ""
                      }`}
                      onClick={() =>
                        handleCategoryChange(
                          category.slug
                        )
                      }
                    >
                      {category.name}
                    </button>
                  )
                )}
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
                    onChange={(event) =>
                      setSortBy(
                        event.target.value
                      )
                    }
                  >
                    {sortOptions.map(
                      (option) => (
                        <option
                          key={
                            option.value
                          }
                          value={
                            option.value
                          }
                        >
                          {option.label}
                        </option>
                      )
                    )}
                  </select>

                  <ChevronDown
                    size={15}
                    strokeWidth={1.25}
                  />
                </label>

                <button
                  type="button"
                  className="shop-toolbar__desktop-filter"
                  onClick={() =>
                    setIsFilterOpen(
                      true
                    )
                  }
                >
                  <SlidersHorizontal
                    size={15}
                    strokeWidth={1.25}
                  />

                  Filters
                </button>
              </div>
            </div>

            {/* ========================================
                Mobile Toolbar
                ======================================== */}

            <div className="shop-toolbar__mobile">
              <button
                type="button"
                className="shop-toolbar__mobile-filter"
                onClick={() =>
                  setIsFilterOpen(
                    true
                  )
                }
              >
                <SlidersHorizontal
                  size={15}
                  strokeWidth={1.25}
                />

                Filters
              </button>

              <label
                className="shop-toolbar__sort"
                htmlFor="mobile-shop-sort"
              >
                <select
                  id="mobile-shop-sort"
                  value={sortBy}
                  onChange={(event) =>
                    setSortBy(
                      event.target.value
                    )
                  }
                >
                  {sortOptions.map(
                    (option) => (
                      <option
                        key={
                          option.value
                        }
                        value={
                          option.value
                        }
                      >
                        {option.label}
                      </option>
                    )
                  )}
                </select>

                <ChevronDown
                  size={15}
                  strokeWidth={1.25}
                />
              </label>
            </div>

            {/* ========================================
                Active Filters
                ======================================== */}

            {hasActiveFilters && (
              <div className="shop-toolbar__active">
                {selectedCategory !==
                  "all" && (
                  <span>
                    {selectedCategoryName}
                  </span>
                )}

                {selectedSubcategory !==
                  "all" && (
                  <span>
                    {
                      selectedSubcategory
                    }
                  </span>
                )}

                <button
                  type="button"
                  onClick={
                    clearFilters
                  }
                  aria-label="Clear filters"
                >
                  <X
                    size={13}
                    strokeWidth={1.4}
                  />
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ========================================
            Products
            ======================================== */}

        <section className="shop-products">
          <div className="container-wide">
            <div className="shop-products__top">
              <span className="shop-products__count">
                {filteredProducts.length}{" "}
                {filteredProducts.length ===
                1
                  ? "piece"
                  : "pieces"}
              </span>

              <span className="shop-products__view">
                {selectedCategoryName}
                {" / "}
                {selectedSubcategory ===
                "all"
                  ? "All types"
                  : selectedSubcategory}
              </span>
            </div>

            {filteredProducts.length >
            0 ? (
              <div className="shop-products__grid">
                {filteredProducts.map(
                  (product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                    />
                  )
                )}
              </div>
            ) : (
              <div className="shop-products__empty">
                <span className="label">
                  Nothing found
                </span>

                <h2 className="heading-md">
                  No pieces match
                  <br />
                  your selection.
                </h2>

                <p className="body-sm">
                  Try another category or
                  clear the current filters.
                </p>

                <button
                  type="button"
                  onClick={
                    clearFilters
                  }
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
            <span className="label">
              The NEZÉR perspective
            </span>

            <h2 className="heading-lg">
              Less noise.
              <br />
              More intention.
            </h2>

            <Link
              to="/about"
              className="shop-cta__link"
            >
              <span>
                Discover NEZÉR
              </span>

              <ChevronDown
                size={15}
                strokeWidth={1.25}
              />
            </Link>
          </div>
        </section>
      </main>

      {/* ========================================
          Mobile Filter Drawer
          ======================================== */}

      <div
        className={`shop-filter-drawer__backdrop ${
          isFilterOpen
            ? "shop-filter-drawer__backdrop--open"
            : ""
        }`}
        onClick={() =>
          setIsFilterOpen(false)
        }
        aria-hidden="true"
      />

      <aside
        className={`shop-filter-drawer ${
          isFilterOpen
            ? "shop-filter-drawer--open"
            : ""
        }`}
        aria-hidden={!isFilterOpen}
        aria-label="Shop filters"
      >
        <div className="shop-filter-drawer__header">
          <div>
            <span className="label">
              Refine
            </span>

            <h2>Filters</h2>
          </div>

          <button
            type="button"
            onClick={() =>
              setIsFilterOpen(false)
            }
            aria-label="Close filters"
          >
            <X
              size={21}
              strokeWidth={1.3}
            />
          </button>
        </div>

        <div className="shop-filter-drawer__body">
          {/* Category */}

          <div className="shop-filter-group">
            <span className="shop-filter-group__title">
              Category
            </span>

            <div className="shop-filter-group__options">
              <button
                type="button"
                className={
                  selectedCategory ===
                  "all"
                    ? "shop-filter-option--active"
                    : ""
                }
                onClick={() =>
                  handleCategoryChange(
                    "all"
                  )
                }
              >
                All
              </button>

              {categories.map(
                (category) => (
                  <button
                    type="button"
                    key={category.id}
                    className={
                      selectedCategory ===
                      category.slug
                        ? "shop-filter-option--active"
                        : ""
                    }
                    onClick={() =>
                      handleCategoryChange(
                        category.slug
                      )
                    }
                  >
                    {category.name}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Product Type */}

          {subcategories.length >
            0 && (
            <div className="shop-filter-group">
              <span className="shop-filter-group__title">
                Type
              </span>

              <div className="shop-filter-group__options">
                <button
                  type="button"
                  className={
                    selectedSubcategory ===
                    "all"
                      ? "shop-filter-option--active"
                      : ""
                  }
                  onClick={() =>
                    handleSubcategoryChange(
                      "all"
                    )
                  }
                >
                  All
                </button>

                {subcategories.map(
                  (
                    subcategory
                  ) => (
                    <button
                      type="button"
                      key={
                        subcategory
                      }
                      className={
                        selectedSubcategory ===
                        subcategory
                          ? "shop-filter-option--active"
                          : ""
                      }
                      onClick={() =>
                        handleSubcategoryChange(
                          subcategory
                        )
                      }
                    >
                      {subcategory}
                    </button>
                  )
                )}
              </div>
            </div>
          )}
        </div>

        {/* Drawer Footer */}

        <div className="shop-filter-drawer__footer">
          <button
            type="button"
            className="shop-filter-drawer__clear"
            onClick={
              clearFilters
            }
          >
            Clear filters
          </button>

          <button
            type="button"
            className="shop-filter-drawer__apply"
            onClick={() =>
              setIsFilterOpen(
                false
              )
            }
          >
            Show{" "}
            {filteredProducts.length}{" "}
            {filteredProducts.length ===
            1
              ? "piece"
              : "pieces"}
          </button>
        </div>
      </aside>

      <Footer />
    </div>
  );
}

export default Shop;