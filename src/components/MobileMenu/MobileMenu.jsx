import { Heart, Search, ShoppingBag, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

import "./MobileMenu.css";

const navigation = [
  { label: "Women", path: "/category/women" },
  { label: "Men", path: "/category/men" },
  { label: "Collections", path: "/shop" },
  { label: "Journal", path: "/about" },
  { label: "About", path: "/about" },
];

function MobileMenu({
  isOpen,
  onClose,
  onOpenSearch,
  onOpenCart,
  cartCount = 0,
}) {
  return (
    <div
      className={`mobile-menu ${
        isOpen ? "mobile-menu--open" : ""
      }`}
      aria-hidden={!isOpen}
    >
      <div className="mobile-menu__content">
        <div className="mobile-menu__top">
          <span className="label-wide">Explore NEZÉR</span>

          <button
            type="button"
            className="mobile-menu__close"
            onClick={onClose}
            aria-label="Close menu"
          >
            <X size={21} strokeWidth={1.5} />
          </button>
        </div>

        <nav
          className="mobile-menu__navigation"
          aria-label="Mobile navigation"
        >
          {navigation.map((item, index) => (
            <NavLink
              key={item.label}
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
                {item.label}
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
            <span>Search</span>
          </button>

          <Link
            to="/favorites"
            className="mobile-menu__utility"
            onClick={onClose}
          >
            <Heart size={17} strokeWidth={1.4} />
            <span>Favorites</span>
          </Link>

          <button
            type="button"
            className="mobile-menu__utility"
            onClick={onOpenCart}
          >
            <ShoppingBag size={17} strokeWidth={1.4} />

            <span>Bag</span>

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