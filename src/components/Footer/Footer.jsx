import { ArrowUpRight, Instagram, Send } from "lucide-react";
import { Link } from "react-router-dom";

import "./Footer.css";

const footerColumns = [
  {
    title: "Explore",
    links: [
      { label: "Women", path: "/category/women" },
      { label: "Men", path: "/category/men" },
      { label: "Collections", path: "/shop" },
      { label: "Journal", path: "/about" },
    ],
  },
  {
    title: "Information",
    links: [
      { label: "About NEZÉR", path: "/about" },
      { label: "Contact", path: "/contact" },
      { label: "Shipping", path: "/contact" },
      { label: "Returns", path: "/contact" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Favorites", path: "/favorites" },
      { label: "Shopping Bag", path: "/cart" },
      { label: "Sign In", path: "/account" },
    ],
  },
];

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="site-footer">
      <div className="site-footer__main container-wide">
        <div className="site-footer__brand">
          <Link to="/" className="site-footer__logo" aria-label="NEZÉR home">
            NEZÉR
          </Link>

          <p className="site-footer__statement">
            A contemporary study of fashion, form, culture and everyday
            elegance.
          </p>

          <Link to="/about" className="site-footer__brand-link">
            Discover NEZÉR
            <ArrowUpRight size={14} strokeWidth={1.5} />
          </Link>
        </div>

        <div className="site-footer__columns">
          {footerColumns.map((column) => (
            <div className="site-footer__column" key={column.title}>
              <span className="site-footer__column-title label">
                {column.title}
              </span>

              <nav
                className="site-footer__links"
                aria-label={`${column.title} links`}
              >
                {column.links.map((link) => (
                  <Link
                    key={link.label}
                    to={link.path}
                    className="site-footer__link"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
          ))}
        </div>

        <div className="site-footer__social">
          <span className="site-footer__column-title label">Follow</span>

          <div className="site-footer__social-links">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="site-footer__social-link"
              aria-label="Instagram"
            >
              <Instagram size={17} strokeWidth={1.4} />
              <span>Instagram</span>
            </a>

            <a
              href="https://t.me"
              target="_blank"
              rel="noreferrer"
              className="site-footer__social-link"
              aria-label="Telegram"
            >
              <Send size={17} strokeWidth={1.4} />
              <span>Telegram</span>
            </a>
          </div>
        </div>
      </div>

      <div className="site-footer__bottom container-wide">
        <div className="site-footer__copyright">
          © {new Date().getFullYear()} NEZÉR. All rights reserved.
        </div>

        <div className="site-footer__credit">
          <span>Designed in Uzbekistan</span>
          <span className="site-footer__dot">•</span>
          <span>Made for modern living</span>
        </div>

        <button
          type="button"
          className="site-footer__top"
          onClick={scrollToTop}
          aria-label="Back to top"
        >
          Back to top
          <ArrowUpRight size={14} strokeWidth={1.5} />
        </button>
      </div>
    </footer>
  );
}

export default Footer;