import { ArrowRight, RotateCcw, ShieldCheck, Truck } from "lucide-react";

import "./FeatureBar.css";

const features = [
  {
    id: "delivery",
    icon: Truck,
    title: "Careful Delivery",
    description: "Thoughtfully packed and delivered to your door.",
  },
  {
    id: "returns",
    icon: RotateCcw,
    title: "Easy Returns",
    description: "Simple returns within our flexible return window.",
  },
  {
    id: "quality",
    icon: ShieldCheck,
    title: "Curated Quality",
    description: "Every piece is selected with attention to detail.",
  },
];

function FeatureBar() {
  return (
    <section className="feature-bar" aria-label="NEZÉR services">
      <div className="feature-bar__inner container-wide">
        {features.map((feature, index) => {
          const Icon = feature.icon;

          return (
            <div className="feature-bar__item" key={feature.id}>
              <div className="feature-bar__icon">
                <Icon size={20} strokeWidth={1.25} />
              </div>

              <div className="feature-bar__content">
                <span className="feature-bar__title">{feature.title}</span>

                <p className="feature-bar__description">
                  {feature.description}
                </p>
              </div>

              {index < features.length - 1 && (
                <div className="feature-bar__separator" aria-hidden="true" />
              )}
            </div>
          );
        })}

        <a href="#collections" className="feature-bar__link">
          <span>Explore</span>
          <ArrowRight size={16} strokeWidth={1.25} />
        </a>
      </div>
    </section>
  );
}

export default FeatureBar;