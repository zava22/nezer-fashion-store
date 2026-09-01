import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, SlidersHorizontal } from "lucide-react";
import { Link, useParams } from "react-router-dom";

import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import ProductCard from "../../components/ProductCard/ProductCard";
import SectionHeader from "../../components/SectionHeader/SectionHeader";

import categories, {
  getCategoryBySlug,
} from "../../data/categories";

import { getProducts } from "../../services/api";
import { useLanguage } from "../../context/LanguageContext";

import "./Category.css";

function Category() {
  const { category: categorySlug } = useParams();
  const { t } = useLanguage();

  const category = getCategoryBySlug(categorySlug);

  const [categoryProducts, setCategoryProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!category) {
      setIsLoading(false);
      return undefined;
    }
    let active = true;
    setIsLoading(true);
    getProducts(`?category=${encodeURIComponent(category.slug)}`)
      .then((items) => active && setCategoryProducts(items))
      .catch(() => active && setCategoryProducts([]))
      .finally(() => active && setIsLoading(false));
    return () => { active = false; };
  }, [category]);

  const subcategories = useMemo(() => {
    return [
      ...new Set(
        categoryProducts
          .map((product) => product.subcategory)
          .filter(Boolean)
      ),
    ];
  }, [categoryProducts]);

  const [selectedType, setSelectedType] = useState("all");
  const [sortBy, setSortBy] = useState("featured");

  const filteredProducts = useMemo(() => {
    const filtered = categoryProducts.filter((product) => {
      if (selectedType === "all") {
        return true;
      }

      return (
        product.subcategory.toLowerCase() ===
        selectedType.toLowerCase()
      );
    });

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return Number(a.price) - Number(b.price);

        case "price-high":
          return Number(b.price) - Number(a.price);

        case "name":
          return a.name.localeCompare(b.name);

        case "newest":
          return (
            Number(b.newArrival) -
            Number(a.newArrival)
          );

        case "featured":
        default:
          return (
            Number(b.featured) -
              Number(a.featured) ||
            Number(b.bestseller) -
              Number(a.bestseller)
          );
      }
    });
  }, [
    categoryProducts,
    selectedType,
    sortBy,
  ]);

  if (!category) {
    return (
      <div className="category-page category-page--not-found">
        <Header />

        <main className="category-not-found">
          <div className="container">
             <span className="label">{t("category.unavailable")}</span>

            <h1 className="display-md">
               {t("category.notFound")}
            </h1>

            <p className="body-md">
               {t("category.moved")}
            </p>

            <Link
              to="/shop"
              className="category-not-found__link"
            >
              <ArrowLeft
                size={16}
                strokeWidth={1.25}
              />
               {t("actions.backToCollection")}
            </Link>
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  const clearFilter = () => {
    setSelectedType("all");
  };

  const categoryName = t(`categories.${category.slug}`);
  const categoryDescription = t(`categories.${category.slug}Description`);

  return (
    <div className="category-page">
      <Header />

      <main>
        {/* ========================================
            Category Hero
            ======================================== */}

        <section className="category-hero">
          <div className="category-hero__media">
            <img
              src={category.image}
              alt={`${category.name} collection`}
            />

            <div className="category-hero__overlay" />
          </div>

          <div className="category-hero__content container-wide">
            <div className="category-hero__top">
              <span className="category-hero__eyebrow">
                 {String(category.id).padStart(2, "0")} / {categoryName}
              </span>

              <Link
                to="/shop"
                className="category-hero__back"
              >
                <ArrowLeft
                  size={15}
                  strokeWidth={1.2}
                />
                 {t("category.allCollections")}
              </Link>
            </div>

            <div className="category-hero__bottom">
              <div className="category-hero__copy">
                <h1 className="category-hero__title">
                   {categoryName}.
                </h1>

                <p className="category-hero__description">
                   {categoryDescription}
                </p>
              </div>

              <span className="category-hero__count">
                {String(categoryProducts.length).padStart(
                  2,
                  "0"
                )}{" "}
                 {t("common.pieces")}
              </span>
            </div>
          </div>
        </section>

        {/* ========================================
            Intro
            ======================================== */}

        <section className="category-intro">
          <div className="container-wide">
            <div className="category-intro__grid">
              <span className="label">
                 {t("category.edit", { name: categoryName })}
              </span>

              <p className="category-intro__text">
                 {t("category.intro")}
              </p>
            </div>
          </div>
        </section>

        {/* ========================================
            Toolbar
            ======================================== */}

        <section className="category-toolbar">
          <div className="container-wide">
            <div className="category-toolbar__inner">
              <div className="category-toolbar__types">
                <button
                  type="button"
                  className={
                    selectedType === "all"
                      ? "category-toolbar__type category-toolbar__type--active"
                      : "category-toolbar__type"
                  }
                  onClick={() => setSelectedType("all")}
                >
                   {t("common.all")}
                </button>

                {subcategories.map((subcategory) => (
                  <button
                    type="button"
                    key={subcategory}
                    className={
                      selectedType === subcategory
                        ? "category-toolbar__type category-toolbar__type--active"
                        : "category-toolbar__type"
                    }
                    onClick={() =>
                      setSelectedType(subcategory)
                    }
                  >
                    {subcategory}
                  </button>
                ))}
              </div>

              <div className="category-toolbar__tools">
                <span className="category-toolbar__count">
                  {filteredProducts.length}{" "}
                  {filteredProducts.length === 1
                     ? t("common.piece")
                     : t("common.pieces")}
                </span>

                <label
                  className="category-toolbar__sort"
                  htmlFor="category-sort"
                >
                   <span>{t("shop.sort")}</span>

                  <select
                    id="category-sort"
                    value={sortBy}
                    onChange={(event) =>
                      setSortBy(event.target.value)
                    }
                  >
                    <option value="featured">
                       {t("shop.featured")}
                    </option>

                    <option value="newest">
                       {t("shop.newest")}
                    </option>

                    <option value="price-low">
                       {t("shop.priceLow")}
                    </option>

                    <option value="price-high">
                       {t("shop.priceHigh")}
                    </option>

                    <option value="name">
                       {t("shop.nameSort")}
                    </option>
                  </select>
                </label>

                <button
                  type="button"
                  className="category-toolbar__filter"
                >
                  <SlidersHorizontal
                    size={15}
                    strokeWidth={1.25}
                  />

                   {t("actions.filters")}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================
            Product Grid
            ======================================== */}

        <section className="category-products">
          <div className="container-wide">
            {isLoading ? (
              <div className="category-products__empty"><span className="label">{t("common.loading")}</span></div>
            ) : filteredProducts.length > 0 ? (
              <div className="category-products__grid">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                  />
                ))}
              </div>
            ) : (
              <div className="category-products__empty">
                <span className="label">
                   {t("category.noPieces")}
                </span>

                <h2 className="heading-md">
                   {t("category.noMatch")}
                </h2>

                <button
                  type="button"
                  onClick={clearFilter}
                  className="category-products__clear"
                >
                   {t("category.reset")}
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ========================================
            Other Collections
            ======================================== */}

        <section className="category-other">
          <div className="container-wide">
            <SectionHeader
               eyebrow={t("category.continueExploring")}
               title={t("category.moreFrom")}
               description={t("category.moreDescription")}
               linkLabel={t("actions.viewAll")}
              linkPath="/shop"
            />

            <div className="category-other__links">
              {categories
                .filter(
                  (item) => item.slug !== category.slug
                )
                .map((item) => (
                  <Link
                    to={item.path}
                    key={item.id}
                    className="category-other__link"
                  >
                    <span className="category-other__number">
                      {String(item.id).padStart(2, "0")}
                    </span>

                    <span className="category-other__name">
                       {t(`categories.${item.slug}`)}
                    </span>

                    <ArrowRight
                      size={17}
                      strokeWidth={1.25}
                    />
                  </Link>
                ))}
            </div>
          </div>
        </section>

        {/* ========================================
            Category Statement
            ======================================== */}

        <section className="category-statement">
          <div className="container">
            <span className="label">
               {t("category.perspective")}
            </span>

            <p>
               {t("category.statement")}
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Category;