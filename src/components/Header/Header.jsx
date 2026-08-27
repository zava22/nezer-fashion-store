import { useEffect, useState } from "react";
import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  UserRound,
  X,
} from "lucide-react";
import { Link, NavLink } from "react-router-dom";

import { useCart } from "../../hooks/useCart";

import CartDrawer from "../CartDrawer/CartDrawer";
import MobileMenu from "../MobileMenu/MobileMenu";
import SearchModal from "../SearchModal/SearchModal";

import "./Header.css";

const navigation = [
  {
    label: "Women",
    path: "/category/women",
  },
  {
    label: "Men",
    path: "/category/men",
  },
  {
    label: "Collections",
    path: "/shop",
  },
  {
    label: "Journal",
    path: "/about",
  },
  {
    label: "About",
    path: "/about",
  },
];

function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const { totalQuantity } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key !== "Escape") {
        return;
      }

      setIsMenuOpen(false);
      setIsSearchOpen(false);
      setIsCartOpen(false);
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    const shouldLockScroll =
      isMenuOpen ||
      isSearchOpen ||
      isCartOpen;

    document.body.style.overflow = shouldLockScroll
      ? "hidden"
      : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen, isSearchOpen, isCartOpen]);

  const closeAllOverlays = () => {
    setIsMenuOpen(false);
    setIsSearchOpen(false);
    setIsCartOpen(false);
  };

  const openMenu = () => {
    setIsMenuOpen(true);
    setIsSearchOpen(false);
    setIsCartOpen(false);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen((current) => {
      const nextState = !current;

      if (nextState) {
        setIsSearchOpen(false);
        setIsCartOpen(false);
      }

      return nextState;
    });
  };

  const openSearch = () => {
    setIsSearchOpen(true);
    setIsMenuOpen(false);
    setIsCartOpen(false);
  };

  const closeSearch = () => {
    setIsSearchOpen(false);
  };

  const openCart = () => {
    setIsCartOpen(true);
    setIsMenuOpen(false);
    setIsSearchOpen(false);
  };

  const closeCart = () => {
    setIsCartOpen(false);
  };

  return (
    <>
      <header
        className={`site-header ${
          isScrolled ? "site-header--scrolled" : ""
        } ${isMenuOpen ? "site-header--menu-open" : ""}`}
      >
        <div className="site-header__inner container-wide">
          {/* ========================================
              Logo
              ======================================== */}

          <Link
            to="/"
            className="site-logo"
            aria-label="NEZÉR home"
            onClick={closeAllOverlays}
          >
            <span className="site-logo__text">
              NEZÉR
            </span>
          </Link>

          {/* ========================================
              Desktop Navigation
              ======================================== */}

          <nav
            className="desktop-navigation"
            aria-label="Main navigation"
          >
            {navigation.map((item) => (
              <NavLink
                key={`${item.label}-${item.path}`}
                to={item.path}
                className={({ isActive }) =>
                  `desktop-navigation__link ${
                    isActive
                      ? "desktop-navigation__link--active"
                      : ""
                  }`
                }
              >
                <span className="desktop-navigation__text">
                  {item.label}
                </span>
              </NavLink>
            ))}
          </nav>

          {/* ========================================
              Header Actions
              ======================================== */}

          <div className="header-actions">
            {/* Search */}

            <button
              type="button"
              className="header-action header-action--search"
              aria-label="Open search"
              aria-expanded={isSearchOpen}
              onClick={openSearch}
            >
              <Search
                size={18}
                strokeWidth={1.4}
              />
            </button>

            {/* Favorites */}

            <Link
              to="/favorites"
              className="header-action header-action--favorites"
              aria-label="Favorites"
              onClick={closeAllOverlays}
            >
              <Heart
                size={18}
                strokeWidth={1.4}
              />
            </Link>

            {/* Bag */}

            <button
              type="button"
              className={`header-action header-action--bag ${
                isCartOpen
                  ? "header-action--bag-active"
                  : ""
              }`}
              aria-label={`Shopping bag, ${totalQuantity} ${
                totalQuantity === 1
                  ? "item"
                  : "items"
              }`}
              aria-expanded={isCartOpen}
              onClick={openCart}
            >
              <ShoppingBag
                size={18}
                strokeWidth={1.4}
              />

              {totalQuantity > 0 && (
                <span className="header-cart-count">
                  {totalQuantity > 99
                    ? "99+"
                    : totalQuantity}
                </span>
              )}
            </button>

            {/* Account */}

            <Link
              to="/account"
              className="header-action header-action--account"
              aria-label="Account"
              onClick={closeAllOverlays}
            >
              <UserRound
                size={18}
                strokeWidth={1.4}
              />
            </Link>

            {/* Mobile Menu */}

            <button
              type="button"
              className={`header-menu-toggle ${
                isMenuOpen
                  ? "header-menu-toggle--active"
                  : ""
              }`}
              aria-label={
                isMenuOpen
                  ? "Close navigation"
                  : "Open navigation"
              }
              aria-expanded={isMenuOpen}
              onClick={toggleMenu}
            >
              <span className="header-menu-toggle__icon">
                {isMenuOpen ? (
                  <X
                    size={21}
                    strokeWidth={1.4}
                  />
                ) : (
                  <Menu
                    size={21}
                    strokeWidth={1.4}
                  />
                )}
              </span>
            </button>
          </div>
        </div>

        {/* ========================================
            Header Bottom Accent
            ======================================== */}

        <div className="site-header__accent" />
      </header>

      {/* ========================================
          Mobile Menu
          ======================================== */}

      <MobileMenu
        isOpen={isMenuOpen}
        onClose={closeMenu}
        onOpenSearch={openSearch}
        onOpenCart={openCart}
        cartCount={totalQuantity}
      />

      {/* ========================================
          Search Modal
          ======================================== */}

      <SearchModal
        isOpen={isSearchOpen}
        onClose={closeSearch}
      />

      {/* ========================================
          Cart Drawer
          ======================================== */}

      <CartDrawer
        isOpen={isCartOpen}
        onClose={closeCart}
      />
    </>
  );
}

export default Header;