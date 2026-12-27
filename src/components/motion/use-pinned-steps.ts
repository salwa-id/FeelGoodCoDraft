"use client";

import { useEffect, type RefObject } from "react";

/*
 * Scroll-pinned steps, shared by the portfolio strip and the areas of focus.
 * A tall section with a sticky stage; real page scroll moves through the steps, so there is no
 * scroll-jacking. Each step change calls onStep(index); components write data attributes
 * straight onto the DOM, so scrolling never re-renders React.
 *
 * The section renders in its static layout (data-mode unset) on the server, without JavaScript,
 * with reduced motion, on short screens (phones in landscape, large text), and when the stage
 * would not fit. Only then does it switch to data-mode="pin".
 */
export function usePinnedSteps(
  sectionRef: RefObject<HTMLElement | null>,
  stageRef: RefObject<HTMLElement | null>,
  count: number,
  onStep: (index: number) => void,
) {
  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let current = -1;

    const update = () => {
      frame = 0;
      if (section.dataset.mode !== "pin") return;
      const rect = section.getBoundingClientRect();
      const travel = section.offsetHeight - stage.offsetHeight;
      const progress = travel > 0 ? Math.min(Math.max(-rect.top / travel, 0), 0.9999) : 0;
      const index = Math.floor(progress * count);
      if (index !== current) {
        current = index;
        onStep(index);
      }
    };

    const measure = () => {
      // The stage fills the whole screen: the header fades away while scrolling (15 Dec 2026)
      const available = window.innerHeight;
      // Try the pinned layout, then fall back if the reader prefers less motion or it does not fit
      section.dataset.mode = "pin";
      // Wide screens always hold the section, whatever the window height or display scaling
      // (Salwa, 27 Dec 2026): the stage scales its contents to the screen instead
      const wide = window.matchMedia("(min-width: 64rem)").matches;
      const fits = (wide || stage.scrollHeight <= available + 1) && window.innerHeight >= 480;
      if (reduce.matches || !fits) delete section.dataset.mode;
      current = -1;
      update();
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    measure();
    document.fonts?.ready.then(measure).catch(() => {});
    window.addEventListener("resize", measure);
    reduce.addEventListener("change", measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", measure);
      reduce.removeEventListener("change", measure);
      window.removeEventListener("scroll", onScroll);
    };
  }, [sectionRef, stageRef, count, onStep]);
}

/** Marks children of a list as before / active / after the current step. */
export function markSteps(items: Iterable<HTMLElement>, index: number) {
  let i = 0;
  for (const item of items) {
    item.dataset.state = i < index ? "before" : i === index ? "active" : "after";
    if (i === index) item.setAttribute("data-active", "");
    else item.removeAttribute("data-active");
    i++;
  }
}
