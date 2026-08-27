import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import "./CategoryCard.css";

function CategoryCard({
  name,
  image,
  path,
  eyebrow = "Collection",
  description = "",
  featured = false,
}) {
  return (
    <article
      className={`category-card ${
        featured ? "category-card--featured" : ""
      }`}
    >
      <Link to={path} className="category-card__link">
        <div className="category-card__media">
          {image ? (
            <img
              src={image}
              alt={`${name} collection`}
              className="category-card__image"
              loading="lazy"
            />
          ) : (
            <div className="category-card__placeholder" aria-hidden="true">
              <span>{name}</span>
            </div>
          )}

          <div className="category-card__overlay" />

          <div className="category-card__content">
            <span className="category-card__eyebrow">{eyebrow}</span>

            <div className="category-card__title-row">
              <h3 className="category-card__title">{name}</h3>

              <span className="category-card__arrow" aria-hidden="true">
                <ArrowUpRight size={20} strokeWidth={1.25} />
              </span>
            </div>

            {description && (
              <p className="category-card__description">{description}</p>
            )}
          </div>
        </div>
      </Link>
    </article>
  );
}

export default CategoryCard;