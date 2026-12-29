"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { usePinnedSteps } from "@/components/motion/use-pinned-steps";
import { Arrow } from "@/components/ui/arrow";
import { ctaClasses } from "@/components/ui/button-styles";
import { SectionHeading } from "@/components/ui/section-heading";
import { brands, brandsSection } from "@/content/brands";
import { cn } from "@/lib/cn";

/*
 * Brochure p9, Portfolio brands, built from Salwa's accordion reference: the section pins while
 * scrolling moves through the brands; the active one opens wide, the others fold into narrow
 * labelled panels. Tapping a panel or a step marker scrolls to that brand; swiping the strip or
 * the arrow keys move one brand. Since 22 Dec 2026 the big title and the caption sit on the left
 * and the strip on the right; folded brands are darkened with black.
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
      className="pinned bg-cream-deep page-x"
      style={{ "--steps": n, "--step": "75svh" } as React.CSSProperties}
    >
      <div
        ref={stageRef}
        className="pinned-stage folio-stage pt-[calc(var(--top-clear)+1rem)] pb-[clamp(2rem,1.5rem+2vw,4rem)]"
      >
        <div className="folio-body page-width">
          <SectionHeading kicker={brandsSection.kicker} id="brands-title" className="folio-head" long>
            {brandsSection.title}
          </SectionHeading>

          {/* The strip fills the right column on wide screens, beside the title (22 Dec 2026) */}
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
                    src={(b.strip ?? b.cover).src}
                    alt=""
                    fill
                    sizes="(min-width: 64rem) 50vw, 90vw"
                    className="folio-image object-cover"
                  />
                  <span className="folio-shade" />
                  <span aria-hidden="true" className="absolute top-3 left-3 text-xs font-bold tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    aria-hidden="true"
                    className="folio-label text-sm font-bold tracking-[0.12em] uppercase"
                  >
                    {b.name}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="folio-side flex flex-col gap-4">
            <div key={brand.slug} className="folio-caption min-w-0" aria-live="polite">
              <h3 className="text-h3 font-black text-charcoal">{brand.name}</h3>
              <p className="mt-1 text-xs font-bold tracking-[0.12em] text-charcoal uppercase">
                {brand.tagline}
              </p>
              <p className="mt-3 max-w-[54ch] text-sm leading-relaxed">{brand.summary}</p>
              <Link href={`/brands/${brand.slug}`} className={cn(ctaClasses.green, "mt-5")}>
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
