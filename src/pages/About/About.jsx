import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";

import "./About.css";

const principles = [
  {
    number: "01",
    title: "Form",
    text: "Clean silhouettes, balanced proportions and a focus on how a piece moves with the person wearing it.",
  },
  {
    number: "02",
    title: "Material",
    text: "Texture and fabrication are considered as carefully as shape, creating depth without unnecessary decoration.",
  },
  {
    number: "03",
    title: "Permanence",
    text: "We build around pieces that can be worn repeatedly, layered differently and remembered over time.",
  },
];

function About() {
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
              <span className="label">About NEZÉR</span>

              <h1 className="about-hero__title">
                Beyond
                <br />
                <em>the obvious.</em>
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
                <span className="label">Our perspective</span>
                <span className="about-intro__line" />
              </div>

              <div className="about-intro__content">
                <p className="about-intro__lead">
                  NEZÉR is a contemporary fashion project built
                  around the belief that elegance doesn't need to
                  announce itself.
                </p>

                <p className="about-intro__body">
                  We explore the relationship between clothing,
                  architecture, culture and everyday life —
                  creating an environment where considered
                  design can exist without noise.
                </p>

                <Link
                  to="/shop"
                  className="about-intro__link"
                >
                  <span>Explore the collection</span>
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
                A study in restraint
              </span>

              <span className="about-statement__index">
                01 / 03
              </span>
            </div>

            <blockquote className="about-statement__quote">
              "The strongest pieces are often the ones that
              become part of your life without asking for
              attention."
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
                <span>Editorial 01</span>
                <span>Form / Movement / Texture</span>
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
                  What shapes NEZÉR
                </span>

                <h2 className="heading-lg">
                  Three simple
                  <br />
                  principles.
                </h2>
              </div>

              <p className="about-principles__intro">
                Every decision begins with the same question:
                does it add something meaningful to the
                experience?
              </p>
            </div>

            <div className="about-principles__grid">
              {principles.map((principle) => (
                <article
                  key={principle.number}
                  className="about-principle"
                >
                  <span className="about-principle__number">
                    {principle.number}
                  </span>

                  <h3>{principle.title}</h3>

                  <p>{principle.text}</p>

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
                From Uzbekistan, outward
              </span>

              <h2 className="heading-lg">
                Built locally.
                <br />
                Designed globally.
              </h2>

              <p>
                NEZÉR began as an independent idea in
                Uzbekistan — a space for thoughtful fashion,
                visual storytelling and a slower approach to
                building a wardrobe.
              </p>

              <p>
                The project continues to grow through
                collections, editorials and collaborations that
                connect local perspective with a broader visual
                language.
              </p>

              <Link
                to="/contact"
                className="about-origin__link"
              >
                <span>Get in touch</span>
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
            <span className="label">The journal</span>

            <h2 className="about-journal__title">
              Fashion is more
              <br />
              than what we wear.
            </h2>

            <p className="about-journal__text">
              Explore stories about clothing, people,
              architecture, culture and the quiet details
              that surround everyday style.
            </p>

            <Link
              to="/shop"
              className="about-journal__link"
            >
              <span>Explore NEZÉR</span>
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