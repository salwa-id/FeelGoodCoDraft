"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Arrow } from "@/components/ui/arrow";
import { brands } from "@/content/brands";
import { hero } from "@/content/home";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

const INTERVAL = 6000;

const subscribeMotion = (cb: () => void) => {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

/*
 * Trial hero for comparison (client team, 15 Dec 2026): the brand photos crossfade behind the
 * introduction, each with a slow push-in, under the same neutral dark veil as the About banner.
 * The brand names below work as the slide controls, and a pause button stops the slideshow
 * (anything that moves for more than five seconds can be paused, WCAG 2.2.2). With reduced
 * motion it starts paused and the photos change without zooming.
 */
export function HeroSlider({ nextId }: { nextId: string }) {
  const [active, setActive] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const reduced = useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
  const paused = userPaused || reduced;
  const n = brands.length;

  useEffect(() => {
    if (paused || hovered) return;
    const id = window.setTimeout(() => setActive((i) => (i + 1) % n), INTERVAL);
    return () => window.clearTimeout(id);
  }, [active, paused, hovered, n]);

  return (
    <section
      aria-labelledby="hero-title"
      aria-roledescription="carousel"
      className="hero-slider relative isolate flex min-h-[calc(100svh-var(--header-h,4.5rem))] flex-col overflow-hidden page-x text-cream"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      {brands.map((brand, i) => (
        <div
          key={brand.slug}
          aria-hidden={i !== active}
          data-active={i === active ? "" : undefined}
          className="hero-slide absolute inset-0 -z-20"
        >
          <Image
            src={brand.hero.src}
            alt=""
            fill
            priority={i === 0}
            sizes="100vw"
            className="hero-slide-photo object-cover"
          />
        </div>
      ))}
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/50" />

      <div className="page-width flex flex-1 flex-col items-center justify-center gap-5 py-16 text-center">
        <p className="text-xs font-bold tracking-[0.06em]" data-enter>
          {site.name}
        </p>
        <h1 id="hero-title" className="max-w-[18ch] text-h1 font-bold" data-enter>
          {hero.philosophy.body[0]}
        </h1>
        <span aria-hidden="true" className="h-0.5 w-12 bg-sunny" />
        <p className="max-w-[52ch] text-sm md:text-base" data-enter>
          {hero.intro}
        </p>
        <div className="mt-2 flex flex-wrap justify-center gap-3" data-enter>
          <Link
            href={`#${nextId}`}
            className="inline-flex min-h-12 items-center gap-2 rounded-md bg-butter px-5 text-sm font-bold text-charcoal transition-[transform,background-color] duration-150 ease-[var(--ease-out)] hover:bg-sunny active:scale-[0.97]"
          >
            Discover the group
            <Arrow />
          </Link>
          <Link
            href="#contact"
            className="inline-flex min-h-12 items-center rounded-md px-5 text-sm font-bold text-cream ring-1 ring-cream/70 transition-[transform,background-color] duration-150 ease-[var(--ease-out)] ring-inset hover:bg-cream/10 active:scale-[0.97]"
          >
            Work with us
          </Link>
        </div>
      </div>

      {/* Slide controls: the brand names, with a line that fills while each photo shows */}
      <div className="page-width flex flex-wrap items-center justify-between gap-x-6 gap-y-2 pb-6">
        <ul className="flex flex-wrap gap-x-5" aria-label="Brand photos">
          {brands.map((brand, i) => (
            <li key={brand.slug} className="max-w-none">
              <button
                type="button"
                aria-current={i === active ? "true" : undefined}
                aria-label={`Show ${brand.name}`}
                onClick={() => setActive(i)}
                className={cn(
                  "flex min-h-11 flex-col justify-center gap-1.5 text-xs font-bold tracking-[0.06em] transition-opacity duration-200 ease-[var(--ease-out)]",
                  i === active ? "opacity-100" : "opacity-70 hover:opacity-100",
                )}
              >
                {brand.name}
                <span
                  aria-hidden="true"
                  className="block h-0.5 w-full overflow-hidden rounded-sm bg-cream/30"
                >
                  <span
                    key={i === active ? `${active}-${paused || hovered}` : undefined}
                    data-run={i === active && !paused && !hovered ? "" : undefined}
                    className={cn(
                      "hero-slide-progress block h-full bg-sunny",
                      i === active ? "w-full" : "w-0",
                    )}
                    style={{ "--slide-ms": `${INTERVAL}ms` } as React.CSSProperties}
                  />
                </span>
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => setUserPaused((p) => !p)}
          aria-pressed={paused}
          className="inline-flex min-h-11 items-center gap-2 text-xs font-bold tracking-[0.06em] opacity-80 transition-opacity duration-200 ease-[var(--ease-out)] hover:opacity-100"
        >
          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
            {paused ? <path d="M3 1.5v9l7.5-4.5z" /> : <path d="M2.5 1.5h2.5v9H2.5zM7 1.5h2.5v9H7z" />}
          </svg>
          {paused ? "Play" : "Pause"}
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        Photo {active + 1} of {n}: {brands[active].name}
      </p>
    </section>
  );
}
