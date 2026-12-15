"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const EASE_OUT = "cubic-bezier(0.23, 1, 0.32, 1)";

/*
 * Fades [data-reveal] elements up once, the first time they scroll into view, each after its
 * own --reveal-delay (for staggered rows).
 * Content is visible by default: only elements still below the fold when this runs are held
 * back, so nothing stays hidden if JavaScript fails or loads late.
 * The motion uses the Web Animations API, which never touches the element's attributes or
 * styles. That matters: parts of a page can still be hydrating when this runs, and React
 * reports any attribute it did not render as a hydration mismatch.
 * Reduced motion and Save-Data skip it entirely.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || saveData || !("IntersectionObserver" in window) || !Element.prototype.animate) return;

    const held = new Map<Element, Animation>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const animation = held.get(entry.target);
          observer.unobserve(entry.target);
          held.delete(entry.target);
          if (!animation) continue;
          animation.onfinish = () => animation.cancel(); // leave no trace on the element
          animation.play();
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.01 },
    );

    const viewport = window.innerHeight;
    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
      if (el.getBoundingClientRect().top < viewport) return; // already on screen: leave it alone
      const delay = parseFloat(getComputedStyle(el).getPropertyValue("--reveal-delay")) || 0;
      const animation = el.animate(
        [
          { opacity: 0, transform: "translateY(1.25rem)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 650, delay, easing: EASE_OUT, fill: "backwards" },
      );
      animation.pause(); // holds the first frame until the element scrolls into view
      held.set(el, animation);
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
      held.forEach((animation) => animation.cancel());
    };
  }, [pathname]);

  return null;
}
