import { ArrowRight, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

import "./FeatureBar.css";

const features = [
  {
    id: "delivery",
    icon: Truck,
    titleKey: "features.delivery",
    descriptionKey: "features.deliveryDescription",
  },
  {
    id: "returns",
    icon: RotateCcw,
    titleKey: "features.returns",
    descriptionKey: "features.returnsDescription",
  },
  {
    id: "quality",
    icon: ShieldCheck,
    titleKey: "features.quality",
    descriptionKey: "features.qualityDescription",
  },
];

function FeatureBar() {
  const { t } = useLanguage();
  return (
    <section className="feature-bar" aria-label={t("features.services")}>
      <div className="feature-bar__inner container-wide">
        {features.map((feature, index) => {
          const Icon = feature.icon;

          return (
            <div className="feature-bar__item" key={feature.id}>
              <div className="feature-bar__icon">
                <Icon size={20} strokeWidth={1.25} />
              </div>

              <div className="feature-bar__content">
                <span className="feature-bar__title">{t(feature.titleKey)}</span>

                <p className="feature-bar__description">
                  {t(feature.descriptionKey)}
                </p>
              </div>

              {index < features.length - 1 && (
                <div className="feature-bar__separator" aria-hidden="true" />
              )}
            </div>
          );
        })}

        <a href="#collections" className="feature-bar__link">
          <span>{t("actions.explore")}</span>
          <ArrowRight size={16} strokeWidth={1.25} />
        </a>
      </div>
    </section>
  );
}

export default FeatureBar;