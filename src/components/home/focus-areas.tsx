"use client";

import { useCallback, useRef } from "react";
import { markSteps, usePinnedSteps } from "@/components/motion/use-pinned-steps";
import { SectionHeading } from "@/components/ui/section-heading";
import { focus } from "@/content/home";

/*
 * Brochure p12, Areas of focus, after the code reference Salwa sent: the titles turn like a
 * wheel as you scroll; the one in focus grows and sharpens, and its description
 * slides in beside it with a soft blur. CSS transitions do the motion (interruptible, off the
 * main thread); scroll only flips data attributes.
 * The pinned version is hidden from screen readers, who get the plain list instead. That list is
 * also what shows without JavaScript, with reduced motion and on short screens.
 */
/* Each title in its own secondary colour instead of Sunny (client team, 15 Dec 2026). There are
   three secondaries for four areas, so the fourth takes Heritage Green. */
const TITLE_COLOURS = [
  "var(--color-terracotta)",
  "var(--color-sage)",
  "var(--color-butter)",
  "var(--color-green)",
];
const titleColour = (i: number) =>
  ({ "--focus-c": TITLE_COLOURS[i % TITLE_COLOURS.length] }) as React.CSSProperties;

export function FocusAreas() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  const onStep = useCallback((index: number) => {
    const section = sectionRef.current;
    if (!section) return;
    markSteps(section.querySelectorAll<HTMLElement>("[data-focus-title]"), index);
    markSteps(section.querySelectorAll<HTMLElement>("[data-focus-copy]"), index);
    if (trackRef.current) trackRef.current.style.transform = `translateY(calc(var(--row) * ${-index}))`;
    if (counterRef.current) counterRef.current.textContent = String(index + 1).padStart(2, "0");
  }, []);

  usePinnedSteps(sectionRef, stageRef, focus.areas.length, onStep);
  const total = String(focus.areas.length).padStart(2, "0");

  return (
    <section
      ref={sectionRef}
      id="focus"
      aria-labelledby="focus-title"
      className="pinned bg-cream page-x text-charcoal"
      style={{ "--steps": focus.areas.length } as React.CSSProperties}
    >
      <div
        ref={stageRef}
        className="pinned-stage pt-[clamp(3rem,2rem+3vw,6rem)] pb-[clamp(4rem,3rem+4vw,8rem)]"
      >
        <div className="page-width">
          <SectionHeading kicker={focus.kicker} id="focus-title">
            {focus.title}
          </SectionHeading>

          {/* Static list: screen readers always; everyone when not pinned */}
          <ol className="static-only mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {focus.areas.map((area, i) => (
              <li
                key={area.title}
                data-reveal
                style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}
                className="flex flex-col gap-2 rounded-lg bg-cream-deep p-6 text-charcoal"
              >
                <h4
                  className="flex items-baseline gap-4 text-h3 font-bold text-[var(--focus-c)]"
                  style={titleColour(i)}
                >
                  <span aria-hidden="true" className="text-sm tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {area.title}
                </h4>
                <p className="text-sm">{area.body}</p>
              </li>
            ))}
          </ol>

          <ol className="pin-only sr-only">
            {focus.areas.map((area) => (
              <li key={area.title}>
                <h4>{area.title}</h4>
                <p>{area.body}</p>
              </li>
            ))}
          </ol>

          <div aria-hidden="true" className="pin-only mt-4 md:mt-8">
            <div className="focus-grid grid grid-cols-1 items-center gap-4 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:gap-16">
              <div className="focus-wheel">
                <div ref={trackRef} className="focus-track">
                  {focus.areas.map((area, i) => (
                    <p
                      key={area.title}
                      data-focus-title
                      data-state={i === 0 ? "active" : "after"}
                      style={titleColour(i)}
                      className="focus-title max-w-none text-[clamp(1.375rem,1rem+1.6vw,2.375rem)] leading-[1.1] font-bold"
                    >
                      {area.title}
                    </p>
                  ))}
                </div>
              </div>
              <div className="focus-copy grid min-h-[7.5rem] grid-cols-[minmax(0,1fr)]">
                {focus.areas.map((area, i) => (
                  <p
                    key={area.title}
                    data-focus-copy
                    data-state={i === 0 ? "active" : "after"}
                    className="step-copy max-w-[40ch] text-base md:text-lg"
                  >
                    {area.body}
                  </p>
                ))}
              </div>
            </div>
            <p className="mt-4 max-w-none text-right text-xs font-bold tracking-[0.1em] text-green tabular-nums">
              <span ref={counterRef}>01</span> / {total}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
