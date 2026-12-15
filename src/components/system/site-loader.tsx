"use client";

import { useEffect } from "react";

/*
 * Ends the intro loader (Salwa's reference, 13 Dec 2026). The loader shows once per visit:
 * an inline script in <head> hides it when this tab has already seen it, and a CSS timeout
 * hides it after 4s even if this script never runs (poor connection, script error).
 */
const MIN_MS = 700; // long enough to read as intended, short enough not to be in the way

export function SiteLoader() {
  useEffect(() => {
    const loader = document.getElementById("loader");
    if (!loader) return;
    try {
      sessionStorage.setItem("fg-intro", "1");
    } catch {
      /* private mode: the loader simply shows again next time */
    }
    const started = performance.now();
    let timer = 0;
    const finish = () => {
      const wait = Math.max(0, MIN_MS - (performance.now() - started));
      timer = window.setTimeout(() => {
        loader.dataset.done = "";
        // Hide, never remove: React owns this node, and removing it breaks React's later
        // inserts into <body> ("Failed to execute 'insertBefore' on 'Node'").
        timer = window.setTimeout(() => (loader.dataset.gone = ""), 700);
      }, wait);
    };
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", finish);
    };
  }, []);
  return null;
}
