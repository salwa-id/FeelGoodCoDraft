"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { usePinnedSteps } from "@/components/motion/use-pinned-steps";
import { Arrow } from "@/components/ui/arrow";
import { SectionHeading } from "@/components/ui/section-heading";
import { brands, brandsSection } from "@/content/brands";
import { cn } from "@/lib/cn";

/*
 * Brochure p9, Portfolio brands, built from Salwa's accordion reference: the section pins while
 * scrolling moves through the brands; the active one opens wide, the others fold into narrow
 * labelled panels. Tapping a panel or a step marker scrolls to that brand; swiping the strip or
 * the arrow keys move one brand. The caption below links to the brand page.
 * Reduced motion, short screens: no pinning; panels, markers and swipes change the brand directly.
 */
export function Portfolio() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const swipeX = useRef<number | null>(null);
  const n = brands.length;

  const onStep = useCallback((index: number) => setActive(index), []);
  usePinnedSteps(sectionRef, stageRef, n, onStep);

  const goTo = (i: number) => {
    const index = Math.min(Math.max(i, 0), n - 1);
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (section?.dataset.mode === "pin" && stage) {
      const travel = section.offsetHeight - stage.offsetHeight;
      const top = section.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + ((index + 0.5) / n) * travel });
    } else {
      setActive(index);
    }
  };

  const brand = brands[active];

  return (
    <section
      ref={sectionRef}
      id="brands"
      aria-labelledby="brands-title"
      className="pinned bg-cream page-x"
      style={{ "--steps": n, "--step": "55svh" } as React.CSSProperties}
    >
      <div ref={stageRef} className="pinned-stage py-[clamp(2.5rem,2rem+2vw,4.5rem)]">
        <div className="folio-body page-width">
          <div className="flex items-end justify-between gap-6">
            <SectionHeading kicker={brandsSection.kicker} id="brands-title" className="min-w-0">
              {brandsSection.title}
            </SectionHeading>
            <p
              aria-hidden="true"
              className="hidden shrink-0 pb-5 text-xs font-bold tracking-[0.1em] text-green tabular-nums sm:block"
            >
              {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
            </p>
          </div>

          {/* On wide screens the strip shares the row with the caption, so the photos are not
              stretched into a wide letterbox (client team, 15 Dec 2026) */}
          <div className="folio-main mt-6">
            <div
              className="folio-strip touch-pan-y"
              onPointerDown={(e) => (swipeX.current = e.clientX)}
              onPointerUp={(e) => {
                if (swipeX.current === null) return;
                const dx = e.clientX - swipeX.current;
                swipeX.current = null;
                if (Math.abs(dx) > 45) goTo(active + (dx < 0 ? 1 : -1));
              }}
              onPointerCancel={() => (swipeX.current = null)}
            >
              {brands.map((b, i) => {
                const on = i === active;
                return (
                  <button
                    key={b.slug}
                    type="button"
                    aria-label={`Show ${b.name}`}
                    aria-pressed={on}
                    onClick={() => goTo(i)}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowRight") goTo(i + 1);
                      if (e.key === "ArrowLeft") goTo(i - 1);
                    }}
                    data-active={on ? "" : undefined}
                    className="folio-panel text-left text-cream"
                  >
                    <Image
                      src={b.cover.src}
                      alt=""
                      fill
                      sizes="(min-width: 64rem) 60rem, 80vw"
                      className="folio-image object-cover"
                    />
                    <span className="folio-shade" />
                    <span aria-hidden="true" className="absolute top-3 left-3 text-xs font-bold tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span aria-hidden="true" className="folio-label text-sm font-bold tracking-[0.12em]">
                      {b.name}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="folio-side flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10 lg:flex-col lg:items-start lg:justify-center lg:gap-6">
              <div key={brand.slug} className="folio-caption min-w-0" aria-live="polite">
                <h3 className="text-h3 font-bold text-green">{brand.name}</h3>
                <p className="mt-0.5 text-xs font-bold tracking-[0.06em] text-charcoal/80">{brand.tagline}</p>
                <p className="mt-2 max-w-[60ch] text-sm">{brand.summary}</p>
                <Link
                  href={`/brands/${brand.slug}`}
                  className="group mt-4 inline-flex min-h-11 items-center gap-2 rounded-md bg-green px-5 text-sm font-bold text-cream transition-[transform,background-color] duration-150 ease-[var(--ease-out)] hover:bg-green/90 active:scale-[0.97]"
                >
                  Explore {brand.name}
                  <Arrow />
                </Link>
              </div>
              <div className="-ml-1 flex items-center">
                {brands.map((b, i) => (
                  <button
                    key={b.slug}
                    type="button"
                    aria-label={`Go to ${b.name}`}
                    onClick={() => goTo(i)}
                    className="flex h-11 min-w-6 items-center justify-center px-1"
                  >
                    <span
                      className={cn(
                        "block h-1.5 rounded-sm transition-[width,background-color] duration-500 ease-[var(--ease-glide)]",
                        i === active ? "w-8 bg-green" : "w-2.5 bg-green/30",
                      )}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Every brand page, for screen readers and keyboard users who skip the strip */}
          <ul className="sr-only">
            {brands.map((b) => (
              <li key={b.slug}>
                <Link href={`/brands/${b.slug}`}>{b.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
