"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/*
 * Sections slide up over one another, like the client's reference site (alghalia.com,
 * 22 Dec 2026). A section that fits on the screen gets data-panel and stays put at the top
 * (CSS: position sticky) while the next one slides over it. Taller sections and the scroll-driven
 * ones (hero, pinned) scroll normally, so nothing is ever cut off. Real scroll only, no snapping.
 * Measured after every page change and on resize, rotation and text-size changes.
 */
export function SectionStack() {
  const pathname = usePathname();

  useEffect(() => {
    const main = document.querySelector("main");
    if (!main) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const sections = [...main.children].filter(
        (el): el is HTMLElement => el instanceof HTMLElement && /^(SECTION|NAV)$/.test(el.tagName),
      );
      sections.forEach((el, i) => {
        const last = i === sections.length - 1;
        const scrolling = ["hero", "pinned", "marquee"].some((c) => el.classList.contains(c));
        delete el.dataset.panel; // measure in normal flow
        if (!last && !scrolling && el.offsetHeight <= window.innerHeight + 1) el.dataset.panel = "";
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    document.fonts?.ready.then(schedule).catch(() => {});
    const observer = new ResizeObserver(schedule);
    observer.observe(main);
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  return null;
}
