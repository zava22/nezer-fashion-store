import { useState } from "react";
import {
  ArrowRight,
  Instagram,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { Link } from "react-router-dom";

import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import { useLanguage } from "../../context/LanguageContext";

import "./Contact.css";

const contactDetails = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@nezer.store",
    href: "mailto:hello@nezer.store",
  },
  {
    icon: Send,
    label: "Telegram",
    value: "@nezer",
    href: "https://t.me/nezer",
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: "@nezer",
    href: "https://instagram.com/nezer",
  },
];

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const { t } = useLanguage();

  const handleSubmit = (event) => {
    event.preventDefault();

    setSubmitted(true);

    window.setTimeout(() => {
      setSubmitted(false);
    }, 3500);
  };

  return (
    <div className="contact-page">
      <Header />

      <main>
        {/* ========================================
            Hero
            ======================================== */}

        <section className="contact-hero">
          <div className="container-wide">
            <div className="contact-hero__top">
              <span className="label">{t("contact.getInTouch")}</span>

              <span className="contact-hero__number">
                01 / CONTACT
              </span>
            </div>

            <div className="contact-hero__content">
              <h1 className="display-lg">
                {t("contact.startConversation")}
              </h1>

              <p className="body-md">
                {t("contact.heroDescription")}
              </p>
            </div>
          </div>
        </section>

        {/* ========================================
            Contact Details
            ======================================== */}

        <section className="contact-details">
          <div className="container-wide">
            <div className="contact-details__intro">
              <span className="label">{t("contact.connect")}</span>

              <p>
                {t("contact.connectDescription")}
              </p>
            </div>

            <div className="contact-details__grid">
              {contactDetails.map((detail) => {
                const Icon = detail.icon;

                return (
                  <a
                    href={detail.href}
                    key={detail.label}
                    className="contact-detail"
                    target={
                      detail.href.startsWith("http")
                        ? "_blank"
                        : undefined
                    }
                    rel={
                      detail.href.startsWith("http")
                        ? "noreferrer"
                        : undefined
                    }
                  >
                    <div className="contact-detail__icon">
                      <Icon size={18} strokeWidth={1.25} />
                    </div>

                    <div className="contact-detail__content">
                      <span className="contact-detail__label">
                        {detail.label}
                      </span>

                      <span className="contact-detail__value">
                        {detail.value}
                      </span>
                    </div>

                    <ArrowRight
                      className="contact-detail__arrow"
                      size={16}
                      strokeWidth={1.25}
                    />
                  </a>
                );
              })}

              <div className="contact-detail contact-detail--location">
                <div className="contact-detail__icon">
                  <MapPin size={18} strokeWidth={1.25} />
                </div>

                <div className="contact-detail__content">
                  <span className="contact-detail__label">
                    {t("contact.basedIn")}
                  </span>

                  <span className="contact-detail__value">
                    Uzbekistan
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================
            Contact Form
            ======================================== */}

        <section className="contact-form-section">
          <div className="container-wide">
            <div className="contact-form-section__heading">
              <span className="label">{t("contact.writeToUs")}</span>

              <h2 className="heading-lg">
                {t("contact.tellUs")}
              </h2>
            </div>

            <form
              className={`contact-form ${
                submitted ? "contact-form--submitted" : ""
              }`}
              onSubmit={handleSubmit}
            >
              <div className="contact-form__row">
                <div className="contact-form__field">
                  <label htmlFor="contact-name">
                    {t("contact.yourName")}
                  </label>

                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder={t("common.name")}
                    autoComplete="name"
                    required
                  />
                </div>

                <div className="contact-form__field">
                  <label htmlFor="contact-email">
                    {t("common.email")}
                  </label>

                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder={t("common.email")}
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              <div className="contact-form__field">
                <label htmlFor="contact-subject">
                  {t("contact.subject")}
                </label>

                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder={t("contact.helpWith")}
                  required
                />
              </div>

              <div className="contact-form__field">
                <label htmlFor="contact-message">
                  {t("contact.message")}
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows="7"
                  placeholder={t("contact.writeMessage")}
                  required
                />
              </div>

              <div className="contact-form__bottom">
                <p>
                  {t("contact.frontendNote")}
                </p>

                <button type="submit">
                  <span>
                     {submitted
                       ? t("contact.messageSent")
                       : t("contact.sendMessage")}
                  </span>

                  <ArrowRight
                    size={17}
                    strokeWidth={1.25}
                  />
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* ========================================
            FAQ / Help
            ======================================== */}

        <section className="contact-help">
          <div className="container-wide">
            <div className="contact-help__header">
               <span className="label">{t("contact.needHelp")}</span>

              <h2 className="heading-lg">
                 {t("contact.questions")}
              </h2>
            </div>

            <div className="contact-help__items">
              <Link
                to="/shop"
                className="contact-help__item"
              >
                 <span>{t("contact.browse")}</span>

                <ArrowRight
                  size={17}
                  strokeWidth={1.25}
                />
              </Link>

              <Link
                to="/about"
                className="contact-help__item"
              >
                 <span>{t("contact.begin")}</span>

                <ArrowRight
                  size={17}
                  strokeWidth={1.25}
                />
              </Link>

              <Link
                to="/cart"
                className="contact-help__item"
              >
                 <span>{t("contact.ordering")}</span>

                <ArrowRight
                  size={17}
                  strokeWidth={1.25}
                />
              </Link>
            </div>
          </div>
        </section>

        {/* ========================================
            Closing Statement
            ======================================== */}

        <section className="contact-closing">
          <div className="container">
            <span className="label">NEZÉR / 2026</span>

            <p>
               {t("contact.design")}
            </p>

            <Link to="/shop">
               <span>{t("contact.return")}</span>

              <ArrowRight
                size={16}
                strokeWidth={1.25}
              />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Contact;