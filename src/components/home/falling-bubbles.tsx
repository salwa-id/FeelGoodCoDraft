"use client";

import { useEffect, useRef } from "react";

type Bubble = {
  x: number;
  r: number;
  delay: number;
  duration: number;
  distance: number;
  sway: number;
  phase: number;
  alpha: number;
};

const BUBBLE = "246, 240, 232"; // Warm Cream: the bubbles now fall over a dark photo

/*
 * Charcoal bubbles fall slowly once when the page opens, sway a little and fade out before the
 * bottom (proposal §2 and §4). They keep clear of the logo's clear space, never repeat while
 * scrolling, and are skipped for reduced motion, Save-Data and hidden tabs.
 * One canvas, one requestAnimationFrame loop that stops when the last bubble has faded.
 */
export function FallingBubbles({ avoidSelector }: { avoidSelector: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || saveData || document.visibilityState === "hidden") return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.scale(dpr, dpr);

    // Logo clear space: bubbles above the logo fade out before reaching it (plus a margin)
    const box = canvas.getBoundingClientRect();
    const logo = document.querySelector(avoidSelector)?.getBoundingClientRect();
    const margin = logo ? Math.max(24, logo.width * 0.15) : 0;
    const blockLeft = logo ? logo.left - box.left - margin : 0;
    const blockRight = logo ? logo.right - box.left + margin : 0;
    const ceiling = logo ? logo.top - box.top - margin : height; // how far a bubble over the logo may fall

    const count = width < 640 ? 12 : 22;
    const rand = (min: number, max: number) => min + Math.random() * (max - min);
    const bubbles: Bubble[] = Array.from({ length: count }, () => {
      const r = rand(3, width < 640 ? 9 : 14);
      const sway = rand(4, 14);
      const x = rand(sway + r, width - sway - r);
      const overLogo = logo && x + sway + r > blockLeft && x - sway - r < blockRight;
      const max = overLogo ? Math.max(0, ceiling) : height;
      return {
        x,
        r,
        delay: rand(0, 1800),
        duration: rand(5200, 8200),
        distance: max * rand(0.55, 0.85),
        sway,
        phase: rand(0, Math.PI * 2),
        alpha: rand(0.35, 0.8),
      };
    });

    let frame = 0;
    const start = performance.now();
    const ease = (t: number) => 1 - Math.pow(1 - t, 2); // soft slow-down as they fall

    const draw = (now: number) => {
      const elapsed = now - start;
      ctx.clearRect(0, 0, width, height);
      let alive = false;
      for (const b of bubbles) {
        const t = (elapsed - b.delay) / b.duration;
        if (t < 0) {
          alive = true;
          continue;
        }
        if (t >= 1) continue;
        alive = true;
        const y = -b.r + ease(t) * b.distance;
        const x = b.x + Math.sin(b.phase + t * Math.PI * 2) * b.sway;
        const fade = t < 0.12 ? t / 0.12 : t > 0.65 ? Math.max(0, 1 - (t - 0.65) / 0.35) : 1;
        ctx.beginPath();
        ctx.arc(x, y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${BUBBLE}, ${b.alpha * fade})`;
        ctx.fill();
      }
      if (alive) frame = requestAnimationFrame(draw);
      else ctx.clearRect(0, 0, width, height);
    };

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [avoidSelector]);

  return <canvas ref={canvasRef} aria-hidden="true" className="hero-bubbles" />;
}
