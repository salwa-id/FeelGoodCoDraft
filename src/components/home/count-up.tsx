"use client";

import { useEffect, useRef } from "react";

/*
 * A number that counts up once when it scrolls into view. The real value is in the HTML, so
 * search engines, screen readers and visitors without JavaScript always get the right figure.
 * Skipped for reduced motion, Save-Data, and numbers already on screen when the page loads.
 * Width is fixed in ch with tabular figures, so nothing shifts while it counts.
 */
export function CountUp({ value, from = 0, suffix = "" }: { value: number; from?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || saveData || !("IntersectionObserver" in window)) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    let frame = 0;
    el.textContent = String(from);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const duration = 1600;
        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 4); // ease-out: fast start, gentle landing
          el.textContent = String(Math.round(from + (value - from) * eased));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = String(value);
    };
  }, [value, from]);

  return (
    <span className="inline-block tabular-nums" style={{ minWidth: `${String(value).length}ch` }}>
      <span ref={ref}>{value}</span>
      {suffix}
    </span>
  );
}
