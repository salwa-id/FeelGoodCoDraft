"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Logo } from "@/components/brand/logo";
import { hero } from "@/content/home";
import { FallingBubbles } from "./falling-bubbles";

/* Where scenes two and three begin, as a share of the hero's scroll distance.
   No scroll snapping: it pulled the page to scene two on load (Salwa, 13 Dec 2026). */
const BREAKS = [0.2, 0.62];

/*
 * Proposal §2: three scenes (logo, introduction, philosophy) that crossfade as the visitor scrolls.
 * Since the client meeting (13 Dec 2026): scene two sits on green with cream text and scene three
 * on Sunny with cream text. Each colour wipes up from the bottom with an ease-in-out mask.
 * Real page scroll drives it, so there is no scroll-jacking and no stuck point: a tall section
 * with a sticky stage, and the scene index set from scroll progress (no React re-render per frame).
 *
 * Falls back to the three scenes stacked in normal flow when:
 * - reduced motion is on (CSS), JavaScript is off (noscript), or
 * - a scene does not fit the screen, e.g. a phone in landscape with large text (measured below).
 */
export function Hero({ nextId }: { nextId: string }) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const header = document.querySelector<HTMLElement>("header");
    let frame = 0;

    const measure = () => {
      const offset = header?.offsetHeight ?? 96;
      section.style.setProperty("--hero-offset", `${offset}px`);
      const available = window.innerHeight - offset;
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
      // Scene two gets the longest stretch of scroll, so it is hard to skip past (Salwa, 13 Dec)
      const scene = String(BREAKS.filter((b) => progress >= b).length);
      if (section.dataset.scene !== scene) section.dataset.scene = scene;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    measure();
    document.fonts?.ready.then(measure).catch(() => {});
    // Re-measure on rotation, zoom and text-size changes (which resize the header).
    // Not on page height changes: switching to the stacked layout changes the height itself.
    const resize = new ResizeObserver(measure);
    if (header) resize.observe(header);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section ref={sectionRef} className="hero" data-scene="0" aria-labelledby="hero-title">
      <noscript>
        <style>{`.hero{height:auto}.hero-stage{position:static;height:auto}.hero-layer,.hero-cue{display:none}.hero-scene{position:relative;opacity:1;transform:none;filter:none;visibility:visible;padding-block:4rem}.hero-scene--green{background:var(--color-green)}.hero-scene--sunny{background:var(--color-sunny)}`}</style>
      </noscript>
      <div ref={stageRef} className="hero-stage">
        {/* Scene one: a dimmed photo (a video once the client sends one) behind the logo, which
            is Warm Cream here, an approved pairing on dark (Brand Guidelines §6) */}
        <div aria-hidden="true" className="hero-media hero-media--first">
          {hero.media.first.video ? (
            <video
              src={hero.media.first.video}
              poster={hero.media.first.src}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            />
          ) : (
            <Image src={hero.media.first.src} alt="" fill priority sizes="100vw" />
          )}
        </div>
        <FallingBubbles avoidSelector="[data-hero-logo]" />
        {/* Colour layers wipe in from below as the scenes change: green, then Sunny, each with
            its own faded photo */}
        <span aria-hidden="true" className="hero-layer hero-layer--green">
          <span className="hero-media">
            <Image src={hero.media.green.src} alt="" fill loading="eager" sizes="100vw" />
          </span>
        </span>
        <span aria-hidden="true" className="hero-layer hero-layer--sunny">
          <span className="hero-media">
            <Image src={hero.media.sunny.src} alt="" fill loading="eager" sizes="100vw" />
          </span>
        </span>

        <div className="hero-scene hero-scene--first" data-scene-index="0">
          <h1 id="hero-title" data-hero-logo>
            <Logo className="hero-logo text-cream" label="The Feelgood Company" />
          </h1>
          <a href={`#${nextId}`} className="hero-cue">
            <span>Scroll</span>
            <span aria-hidden="true" className="hero-cue-dot">
              <svg
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 6l5 5 5-5" />
              </svg>
            </span>
          </a>
        </div>

        <div className="hero-scene hero-scene--green text-cream" data-scene-index="1">
          <p className="max-w-[34ch] text-[clamp(1.0625rem,0.95rem+0.5vw,1.375rem)] leading-normal md:max-w-[44ch]">
            {hero.intro}
          </p>
        </div>

        <div className="hero-scene hero-scene--sunny gap-5 text-cream" data-scene-index="2">
          <h2 className="text-h2 font-bold">{hero.philosophy.title}</h2>
          <span aria-hidden="true" className="h-0.5 w-12 bg-cream" />
          <div className="flex flex-col items-center gap-2">
            {hero.philosophy.body.map((line) => (
              <p
                key={line}
                className="max-w-[36ch] text-[clamp(1rem,0.92rem+0.4vw,1.25rem)] leading-normal md:max-w-[46ch]"
              >
                {line}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
