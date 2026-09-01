import { Heart, Search, ShoppingBag, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";

import "./MobileMenu.css";

const navigation = [
  { key: "women", path: "/category/women" },
  { key: "men", path: "/category/men" },
  { key: "collections", path: "/shop" },
  { key: "journal", path: "/about" },
  { key: "about", path: "/about" },
];

function MobileMenu({
  isOpen,
  onClose,
  onOpenSearch,
  onOpenCart,
  cartCount = 0,
}) {
  const { t } = useLanguage();
  return (
    <div
      className={`mobile-menu ${
        isOpen ? "mobile-menu--open" : ""
      }`}
      aria-hidden={!isOpen}
    >
      <div className="mobile-menu__content">
        <div className="mobile-menu__top">
          <span className="label-wide">{t("actions.explore")} NEZÉR</span>

          <button
            type="button"
            className="mobile-menu__close"
            onClick={onClose}
             aria-label={t("actions.close")}
          >
            <X size={21} strokeWidth={1.5} />
          </button>
        </div>

        <nav
          className="mobile-menu__navigation"
           aria-label={t("nav.collections")}
        >
          {navigation.map((item, index) => (
            <NavLink
               key={item.key}
              to={item.path}
              className={({ isActive }) =>
                `mobile-menu__link ${
                  isActive ? "mobile-menu__link--active" : ""
                }`
              }
              onClick={onClose}
            >
              <span className="mobile-menu__number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="mobile-menu__label">
                {t(`nav.${item.key}`)}
              </span>

              <span className="mobile-menu__line" />
            </NavLink>
          ))}
        </nav>

        <div className="mobile-menu__utilities">
          <button
            type="button"
            className="mobile-menu__utility"
            onClick={onOpenSearch}
          >
            <Search size={17} strokeWidth={1.4} />
             <span>{t("actions.search")}</span>
          </button>

          <Link
            to="/favorites"
            className="mobile-menu__utility"
            onClick={onClose}
          >
            <Heart size={17} strokeWidth={1.4} />
             <span>{t("actions.favorites")}</span>
          </Link>

          <button
            type="button"
            className="mobile-menu__utility"
            onClick={onOpenCart}
          >
            <ShoppingBag size={17} strokeWidth={1.4} />

             <span>{t("actions.bag")}</span>

            {cartCount > 0 && (
              <span className="mobile-menu__count">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </button>
        </div>

        <div className="mobile-menu__bottom">
          <span>NEZÉR / 2026</span>
          <span>Uzbekistan</span>
        </div>
      </div>
    </div>
  );
}

export default MobileMenu;