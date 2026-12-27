"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/logo";
import { hero } from "@/content/home";
import { cn } from "@/lib/cn";
import { FallingBubbles } from "./falling-bubbles";

/* Where scenes two and three begin, as a share of the hero's scroll distance.
   No scroll snapping: it pulled the page to scene two on load (Salwa, 13 Dec 2026). */
/* Where the green scene begins, as a share of the hero's scroll distance */
const BREAKS = [0.42];
const SLIDE_MS = 5000;

/*
 * Home hero (client meeting, 22 Dec 2026): two scenes that change as the visitor scrolls.
 * Scene one is a slider of the restaurant photos behind the cream logo, with the introduction
 * underneath it; scene two is plain green with the philosophy. The green wipes up from the bottom
 * with an ease-in-out mask.
 * Real page scroll drives it, so there is no scroll-jacking and no stuck point: a tall section
 * with a sticky stage, and the scene index set from scroll progress (no React re-render per frame).
 *
 * Falls back to the scenes stacked in normal flow when:
 * - reduced motion is on (CSS), JavaScript is off (noscript), or
 * - a scene does not fit the screen, e.g. a phone in landscape with large text (measured below).
 */
export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const n = hero.slides.length;
  const go = (step: number) => setActive((i) => (i + step + n) % n);

  // Next photo every five seconds; a click on an arrow or dot restarts the count. No pause button
  // (client request, 22 Dec 2026); it stays on the first photo with reduced motion.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setActive((i) => (i + 1) % n);
    }, SLIDE_MS);
    return () => window.clearInterval(id);
  }, [active, n]);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    let frame = 0;

    const measure = () => {
      // The header floats over the hero, so each scene has the whole screen
      const available = window.innerHeight;
      const scenes = stage.querySelectorAll<HTMLElement>("[data-scene-index]");
      delete section.dataset.stack; // measure in the sticky layout, before the browser paints
      const tooTall = [...scenes].some((scene) => scene.scrollHeight > available + 1);
      if (tooTall) section.dataset.stack = "";
      update();
    };

    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const travel = section.offsetHeight - stage.offsetHeight;
      const progress = travel > 0 ? Math.min(Math.max(-rect.top / travel, 0), 0.9999) : 0;
      const scene = String(BREAKS.filter((b) => progress >= b).length);
      if (section.dataset.scene !== scene) section.dataset.scene = scene;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    measure();
    document.fonts?.ready.then(measure).catch(() => {});
    // Re-measure on rotation, zoom and text-size changes.
    // Not on page height changes: switching to the stacked layout changes the height itself.
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section ref={sectionRef} className="hero" data-tone="dark" data-scene="0" aria-labelledby="hero-title">
      <noscript>
        <style>{`.hero{height:auto}.hero-stage{position:static;height:auto}.hero-layer,.hero-controls{display:none}.hero-scene{position:relative;opacity:1;transform:none;filter:none;visibility:visible;padding-block:4rem}.hero-scene--green{background:var(--color-green)}`}</style>
      </noscript>
      <div ref={stageRef} className="hero-stage">
        {/* Scene one: the restaurant photos crossfade behind the logo, which is Warm Cream here,
            an approved pairing on dark (Brand Guidelines §6) */}
        <HeroSlides active={active} />
        <FallingBubbles avoidSelector="[data-hero-logo]" />
        {/* The green wipes in from below for scene two */}
        <span aria-hidden="true" className="hero-layer hero-layer--green" />

        <div className="hero-scene hero-scene--first" data-scene-index="0">
          <h1 id="hero-title" data-hero-logo>
            <Logo className="hero-logo text-cream" label="The Feelgood Company" />
          </h1>
          {/* The introduction sits under the logo, small (client meeting, 22 Dec 2026) */}
          <p className="hero-intro mt-6 max-w-[40ch] text-sm leading-relaxed text-cream md:mt-8 md:max-w-[52ch] md:text-base">
            {hero.intro}
          </p>
          {/* Slider controls, matching the portfolio's markers and the site's round buttons:
              arrows at the sides and dots at the bottom (Salwa, 22 Dec 2026) */}
          <div className="hero-controls">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous photo"
              className="hero-arrow left-3 md:left-8"
            >
              <Chevron direction="left" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next photo"
              className="hero-arrow right-3 md:right-8"
            >
              <Chevron direction="right" />
            </button>
            <div className="absolute inset-x-0 bottom-4 flex justify-center">
              {hero.slides.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  aria-label={`Show photo ${i + 1} of ${hero.slides.length}`}
                  aria-current={i === active ? "true" : undefined}
                  onClick={() => setActive(i)}
                  className="flex h-11 min-w-6 items-center justify-center px-1"
                >
                  <span
                    className={cn(
                      "block h-1.5 rounded-sm transition-[width,background-color] duration-500 ease-[var(--ease-glide)]",
                      i === active ? "w-8 bg-cream" : "w-2.5 bg-cream/40",
                    )}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Scene two: the title as before, the second line larger, the third smaller
            (client meeting, 22 Dec 2026). Warm Cream on green: no Sunny with green. */}
        <div className="hero-scene hero-scene--green text-cream" data-scene-index="1">
          <h2 className="text-h2 font-black">{hero.philosophy.title}</h2>
          <p className="mt-6 max-w-[34ch] text-[clamp(1.125rem,0.9rem+1vw,1.75rem)] leading-snug font-bold md:mt-8">
            {hero.philosophy.body[0]}
          </p>
          <p className="mt-5 max-w-[44ch] text-sm leading-relaxed md:text-base">{hero.philosophy.body[1]}</p>
        </div>
      </div>
    </section>
  );
}

/*
 * The photo slider behind the logo: a slow crossfade and push-in between photos. The timer and
 * controls live in Hero.
 */
function HeroSlides({ active }: { active: number }) {
  return (
    <div aria-hidden="true" className="hero-media">
      {hero.slides.map((src, i) => (
        <div key={src} className="hero-slide" data-active={i === active ? "" : undefined}>
          <Image
            src={src}
            alt=""
            fill
            priority={i === 0}
            loading={i === 0 ? undefined : "eager"}
            sizes="100vw"
            className="object-cover"
          />
        </div>
      ))}
    </div>
  );
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={direction === "left" ? "M10 3L5 8l5 5" : "M6 3l5 5-5 5"} />
    </svg>
  );
}
