import { useEffect, useRef } from "react";

function useReveal(options = {}) {
  const {
    threshold = 0.12,
    rootMargin = "0px 0px -60px 0px",
    once = true,
  } = options;

  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;

    if (!element) {
      return undefined;
    }

    if (
      typeof window === "undefined" ||
      typeof IntersectionObserver === "undefined"
    ) {
      element.classList.add(
        "is-visible"
      );

      return undefined;
    }

    const prefersReducedMotion =
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

    if (prefersReducedMotion) {
      element.classList.add(
        "is-visible"
      );

      return undefined;
    }

    const observer =
      new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) {
              return;
            }

            entry.target.classList.add(
              "is-visible"
            );

            if (once) {
              observer.unobserve(
                entry.target
              );
            } else {
              entry.target.classList.remove(
                "is-reveal-hidden"
              );
            }
          });
        },
        {
          threshold,
          rootMargin,
        }
      );

    element.classList.add(
      "is-reveal-hidden"
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [
    threshold,
    rootMargin,
    once,
  ]);

  return elementRef;
}

export default useReveal;