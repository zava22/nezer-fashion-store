import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import "./SectionHeader.css";

function SectionHeader({
  eyebrow,
  title,
  description,
  linkLabel,
  linkPath,
  align = "left",
  theme = "light",
}) {
  return (
    <div
      className={`section-header-component section-header-component--${align} section-header-component--${theme}`}
    >
      <div className="section-header-component__content">
        {eyebrow && (
          <span className="section-header-component__eyebrow label">
            {eyebrow}
          </span>
        )}

        {title && (
          <h2 className="section-header-component__title heading-lg">
            {title}
          </h2>
        )}

        {description && (
          <p className="section-header-component__description body-sm">
            {description}
          </p>
        )}
      </div>

      {linkLabel && linkPath && (
        <Link
          to={linkPath}
          className="section-header-component__link"
          aria-label={linkLabel}
        >
          <span>{linkLabel}</span>
          <ArrowRight size={16} strokeWidth={1.25} />
        </Link>
      )}
    </div>
  );
}

export default SectionHeader;