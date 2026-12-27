"use client";

import { useEffect } from "react";

/*
 * Publishes the floating header's height as --header-h on <html>, so sections leave room for it
 * at the top (client meeting, 22 Dec 2026: header items must never overlap the content).
 * Updates on resize, rotation and text-size changes.
 */
export function HeaderMeasure() {
  useEffect(() => {
    const header = document.querySelector<HTMLElement>("header");
    if (!header) return;
    const root = document.documentElement;
    const update = () => root.style.setProperty("--header-h", `${header.offsetHeight}px`);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);
  return null;
}
