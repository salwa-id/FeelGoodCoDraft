"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const EASE_OUT = "cubic-bezier(0.23, 1, 0.32, 1)";

/*
 * Longer, softer reveals (client meeting, 22 Dec 2026):
 * - text (default): a slow fade with a small rise that comes into focus
 * - title: the same, a little further and slower
 * - pop: items that used to be cards (stats, verticals, projects, people) fade up from slightly
 *   smaller, one after another
 * - line: a divider draws from the left, like the brochure's rules
 */
const KEYFRAMES = {
  text: [
    { opacity: 0, transform: "translateY(1rem)", filter: "blur(4px)" },
    { opacity: 1, transform: "none", filter: "blur(0)" },
  ],
  title: [
    { opacity: 0, transform: "translateY(1.75rem)", filter: "blur(6px)" },
    { opacity: 1, transform: "none", filter: "blur(0)" },
  ],
  pop: [
    { opacity: 0, transform: "translateY(2rem) scale(0.96)" },
    { opacity: 1, transform: "none" },
  ],
  line: [
    { transform: "scaleX(0)", transformOrigin: "left" },
    { transform: "scaleX(1)", transformOrigin: "left" },
  ],
};

/*
 * Reveals [data-reveal] elements once, the first time they scroll into view, each after its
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
      const kind = el.dataset.reveal;
      const animation = el.animate(KEYFRAMES[kind as keyof typeof KEYFRAMES] ?? KEYFRAMES.text, {
        duration: kind === "line" ? 1400 : kind === "pop" ? 1100 : kind === "title" ? 1300 : 1100,
        delay,
        easing: EASE_OUT,
        fill: "backwards",
      });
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
