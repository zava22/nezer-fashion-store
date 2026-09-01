import { useEffect, useState } from "react";
import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  UserRound,
  X,
} from "lucide-react";
import {
  Link,
  NavLink,
  useLocation,
} from "react-router-dom";

import { useCart } from "../../hooks/useCart";
import { useLanguage } from "../../context/LanguageContext";

import CartDrawer from "../CartDrawer/CartDrawer";
import MobileMenu from "../MobileMenu/MobileMenu";
import SearchModal from "../SearchModal/SearchModal";

import "./Header.css";

const navigation = [
  {
    key: "women",
    path: "/category/women",
  },
  {
    key: "men",
    path: "/category/men",
  },
  {
    key: "collections",
    path: "/shop",
  },
  {
    key: "journal",
    path: "/about",
  },
  {
    key: "about",
    path: "/about",
  },
];

const overlayRoutes = [
  "/",
  "/category/",
  "/about",
];

function Header() {
  const location = useLocation();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const { totalQuantity } = useCart();
  const { language, setLanguage, t } = useLanguage();

  const isOverlayPage = overlayRoutes.some(
    (route) => {
      if (route.endsWith("/")) {
        return location.pathname.startsWith(route);
      }

      return location.pathname === route;
    }
  );

  const shouldUseLightAtTop =
    isOverlayPage && !isScrolled;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 32);
    };

    handleScroll();

    window.addEventListener(
      "scroll",
      handleScroll,
      {
        passive: true,
      }
    );

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setIsSearchOpen(false);
    setIsCartOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key !== "Escape") {
        return;
      }

      setIsMenuOpen(false);
      setIsSearchOpen(false);
      setIsCartOpen(false);
    };

    window.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, []);

  useEffect(() => {
    const shouldLockScroll =
      isMenuOpen ||
      isSearchOpen ||
      isCartOpen;

    document.body.style.overflow =
      shouldLockScroll
        ? "hidden"
        : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [
    isMenuOpen,
    isSearchOpen,
    isCartOpen,
  ]);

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

  const headerClassName = [
    "site-header",
    isScrolled
      ? "site-header--scrolled"
      : "",
    isMenuOpen
      ? "site-header--menu-open"
      : "",
    shouldUseLightAtTop
      ? "site-header--hero"
      : "site-header--light",
    isSearchOpen
      ? "site-header--search-open"
      : "",
    isCartOpen
      ? "site-header--cart-open"
      : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <header
        className={headerClassName}
        data-route={location.pathname}
        data-overlay-page={
          isOverlayPage
            ? "true"
            : "false"
        }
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

            <span
              className="site-logo__dot"
              aria-hidden="true"
            />
          </Link>

          {/* ========================================
              Desktop Navigation
              ======================================== */}

          <nav
            className="desktop-navigation"
            aria-label={t("nav.collections")}
          >
            {navigation.map((item) => (
              <NavLink
                key={`${item.key}-${item.path}`}
                to={item.path}
                className={({ isActive }) =>
                  [
                    "desktop-navigation__link",
                    isActive
                      ? "desktop-navigation__link--active"
                      : "",
                  ]
                    .filter(Boolean)
                    .join(" ")
                }
                onClick={closeAllOverlays}
              >
                <span className="desktop-navigation__text">
                  {t(`nav.${item.key}`)}
                </span>
              </NavLink>
            ))}
          </nav>

          {/* ========================================
              Header Actions
              ======================================== */}

          <div className="header-actions">
            <button
              type="button"
              className="language-toggle"
              onClick={() => setLanguage(language === "ru" ? "uz" : "ru")}
              aria-label={t("common.language")}
            >
              {language.toUpperCase()}
            </button>
            {/* Search */}

            <button
              type="button"
              className={`header-action header-action--search ${
                isSearchOpen
                  ? "header-action--active"
                  : ""
              }`}
              aria-label={t("actions.search")}
              aria-expanded={
                isSearchOpen
              }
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
              aria-label={t("actions.favorites")}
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
              className={[
                "header-action",
                "header-action--bag",
                isCartOpen
                  ? "header-action--active"
                  : "",
              ]
                .filter(Boolean)
                .join(" ")}
              aria-label={`Shopping bag, ${totalQuantity} ${
                totalQuantity === 1
                  ? "item"
                  : "items"
              }`}
              aria-expanded={
                isCartOpen
              }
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
              aria-label={t("actions.account")}
              onClick={closeAllOverlays}
            >
              <UserRound
                size={18}
                strokeWidth={1.4}
              />
            </Link>

            {/* Mobile Toggle */}

            <button
              type="button"
              className={[
                "header-menu-toggle",
                isMenuOpen
                  ? "header-menu-toggle--active"
                  : "",
              ]
                .filter(Boolean)
                .join(" ")}
              aria-label={
                isMenuOpen
                  ? t("actions.close")
                   : t("actions.explore")
              }
              aria-expanded={
                isMenuOpen
              }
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
            Bottom Accent
            ======================================== */}

        <div
          className="site-header__accent"
          aria-hidden="true"
        />

        {/* ========================================
            Bottom Progress
            ======================================== */}

        <div
          className="site-header__progress"
          aria-hidden="true"
        />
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