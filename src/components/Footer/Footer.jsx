import { ArrowUpRight, Instagram, Send } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";

import "./Footer.css";

const footerColumns = [
  {
    titleKey: "footer.explore",
    links: [
      { labelKey: "nav.women", path: "/category/women" },
      { labelKey: "nav.men", path: "/category/men" },
      { labelKey: "nav.collections", path: "/shop" },
      { labelKey: "nav.journal", path: "/about" },
    ],
  },
  {
    titleKey: "footer.information",
    links: [
      { labelKey: "footer.about", path: "/about" },
      { labelKey: "footer.contact", path: "/contact" },
      { labelKey: "footer.shipping", path: "/contact" },
      { labelKey: "footer.returns", path: "/contact" },
    ],
  },
  {
    titleKey: "footer.account",
    links: [
      { labelKey: "actions.favorites", path: "/favorites" },
      { labelKey: "footer.shoppingBag", path: "/cart" },
      { labelKey: "footer.signIn", path: "/account" },
    ],
  },
];

function Footer() {
  const { t } = useLanguage();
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
            {t("footer.statement")}
          </p>

          <Link to="/about" className="site-footer__brand-link">
            {t("footer.discover")}
            <ArrowUpRight size={14} strokeWidth={1.5} />
          </Link>
        </div>

        <div className="site-footer__columns">
          {footerColumns.map((column) => (
           <div className="site-footer__column" key={column.titleKey}>
              <span className="site-footer__column-title label">
                 {t(column.titleKey)}
              </span>

              <nav
                className="site-footer__links"
                 aria-label={t(column.titleKey)}
              >
                {column.links.map((link) => (
                  <Link
                    key={link.labelKey}
                    to={link.path}
                    className="site-footer__link"
                  >
                    {t(link.labelKey)}
                  </Link>
                ))}
              </nav>
            </div>
          ))}
        </div>

        <div className="site-footer__social">
           <span className="site-footer__column-title label">{t("footer.follow")}</span>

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
           © {new Date().getFullYear()} NEZÉR. {t("footer.rights")}
        </div>

        <div className="site-footer__credit">
           <span>{t("footer.designed")}</span>
          <span className="site-footer__dot">•</span>
           <span>{t("footer.modernLiving")}</span>
        </div>

        <button
          type="button"
          className="site-footer__top"
          onClick={scrollToTop}
           aria-label={t("footer.backToTop")}
        >
           {t("footer.backToTop")}
          <ArrowUpRight size={14} strokeWidth={1.5} />
        </button>
      </div>
    </footer>
  );
}

export default Footer;