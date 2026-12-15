"use client";

import { useEffect } from "react";

/*
 * Publishes the sticky header's height as --header-h on <html> (0px when it isn't sticky),
 * so anchors land below it and sticky sections sit under it. Updates on resize, rotation
 * and text-size changes.
 */
export function HeaderMeasure() {
  useEffect(() => {
    const header = document.querySelector<HTMLElement>("header");
    if (!header) return;
    const root = document.documentElement;
    const update = () => {
      const sticky = getComputedStyle(header).position === "sticky";
      root.style.setProperty("--header-h", sticky ? `${header.offsetHeight}px` : "0px");
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(header);
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);
  return null;
}
