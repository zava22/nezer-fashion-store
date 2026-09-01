import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import { useLanguage } from "../../context/LanguageContext";

import "./About.css";

const principleKeys = [
  {
    number: "01",
    title: "form",
    text: "formText",
  },
  {
    number: "02",
    title: "material",
    text: "materialText",
  },
  {
    number: "03",
    title: "permanence",
    text: "permanenceText",
  },
];

function About() {
  const { t } = useLanguage();
  return (
    <div className="about-page">
      <Header />

      <main>
        {/* ========================================
            Hero
            ======================================== */}

        <section className="about-hero">
          <div className="about-hero__media">
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=2400&q=90"
              alt="NEZÉR fashion editorial"
            />

            <div className="about-hero__overlay" />
          </div>

          <div className="about-hero__content container-wide">
            <div className="about-hero__eyebrow">
              <span>NEZÉR / 2026</span>
              <span>Uzbekistan</span>
            </div>

            <div className="about-hero__bottom">
               <span className="label">{t("about.aboutNezer")}</span>

              <h1 className="about-hero__title">
                 {t("about.beyond")}
                <br />
                 <em>{t("about.obvious")}</em>
              </h1>
            </div>
          </div>
        </section>

        {/* ========================================
            Introduction
            ======================================== */}

        <section className="about-intro">
          <div className="container-wide">
            <div className="about-intro__grid">
              <div className="about-intro__label">
                 <span className="label">{t("about.perspective")}</span>
                <span className="about-intro__line" />
              </div>

              <div className="about-intro__content">
                <p className="about-intro__lead">
                   {t("about.intro")}
                </p>

                <p className="about-intro__body">
                   {t("about.body")}
                </p>

                <Link
                  to="/shop"
                  className="about-intro__link"
                >
                   <span>{t("actions.exploreCollection")}</span>
                  <ArrowRight
                    size={16}
                    strokeWidth={1.25}
                  />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================
            Statement
            ======================================== */}

        <section className="about-statement">
          <div className="container">
            <div className="about-statement__top">
              <span className="label">
                 {t("about.statementLabel")}
              </span>

              <span className="about-statement__index">
                01 / 03
              </span>
            </div>

            <blockquote className="about-statement__quote">
               “{t("about.quote")}”
            </blockquote>
          </div>
        </section>

        {/* ========================================
            Editorial Image
            ======================================== */}

        <section className="about-image">
          <div className="container-wide">
            <div className="about-image__frame">
              <img
                src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=2200&q=90"
                alt="NEZÉR collection editorial"
                loading="lazy"
              />

              <div className="about-image__caption">
                 <span>{t("about.editorial")}</span>
                 <span>{t("about.editorialCaption")}</span>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================
            Principles
            ======================================== */}

        <section className="about-principles">
          <div className="container-wide">
            <div className="about-principles__header">
              <div>
                <span className="label">
                  {t("about.shapes")}
                </span>

                <h2 className="heading-lg">
                  {t("about.threePrinciples")}
                </h2>
              </div>

              <p className="about-principles__intro">
                {t("about.principleIntro")}
              </p>
            </div>

            <div className="about-principles__grid">
              {principleKeys.map((principle) => (
                <article
                  key={principle.number}
                  className="about-principle"
                >
                  <span className="about-principle__number">
                    {principle.number}
                  </span>

                  <h3>{t(`about.${principle.title}`)}</h3>

                  <p>{t(`about.${principle.text}`)}</p>

                  <span className="about-principle__line" />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================
            Origin
            ======================================== */}

        <section className="about-origin">
          <div className="container-wide">
            <div className="about-origin__media">
              <img
                src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1800&q=90"
                alt="Fashion detail from NEZÉR"
                loading="lazy"
              />
            </div>

            <div className="about-origin__content">
              <span className="label">
                {t("about.fromUzbekistan")}
              </span>

              <h2 className="heading-lg">
                {t("about.builtLocally")}
                <br />
                {t("about.designedGlobally")}
              </h2>

              <p>
                {t("about.originFirst")}
              </p>

              <p>
                {t("about.originSecond")}
              </p>

              <Link
                to="/contact"
                className="about-origin__link"
              >
                <span>{t("about.getInTouch")}</span>
                <ArrowUpRight
                  size={16}
                  strokeWidth={1.25}
                />
              </Link>
            </div>
          </div>
        </section>

        {/* ========================================
            Journal CTA
            ======================================== */}

        <section className="about-journal">
          <div className="container">
            <span className="label">{t("about.journal")}</span>

            <h2 className="about-journal__title">
              {t("about.journalTitle")}
            </h2>

            <p className="about-journal__text">
              {t("about.journalText")}
            </p>

            <Link
              to="/shop"
              className="about-journal__link"
            >
              <span>{t("about.exploreNezer")}</span>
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

export default About;