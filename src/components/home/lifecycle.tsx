"use client";

import { useState, useSyncExternalStore } from "react";
import { Arrow } from "@/components/ui/arrow";
import { SectionHeading } from "@/components/ui/section-heading";
import { lifecycle } from "@/content/home";
import { cn } from "@/lib/cn";

/*
 * Brochure p11, Competency across the lifecycle, as a journey (Salwa, 13 Dec 2026: "better and
 * more interesting"). Four stages along a track; a green line fills up to the chosen stage, so
 * the visitor sees how far along the journey it sits. The chosen stage opens in a panel below:
 * its name large on one side, what it covers on the other, and a button to the next stage.
 * Before JavaScript loads (or without it) every stage's panel is shown, one under the other.
 * Brought back as it was at Salwa's request (27 Dec 2026), without the panel's background.
 */
export function Lifecycle() {
  const [active, setActive] = useState(0);
  const ready = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const n = lifecycle.stages.length;

  const span = 100 - 100 / n; // the line runs between the first and last circle centres

  return (
    <section id="lifecycle" aria-labelledby="lifecycle-title" className="bg-cream-deep page-x section-y">
      <div className="page-width">
        <SectionHeading kicker={lifecycle.kicker} id="lifecycle-title" align="center" long>
          {lifecycle.title}
        </SectionHeading>

        <div className="relative mx-auto mt-8 max-w-5xl">
          {/* The track: a faint line between the circles, filled green up to the chosen stage */}
          <span
            aria-hidden="true"
            className="absolute top-[calc(var(--num)+0.75rem+0.5rem)] h-0.5 bg-green/15 [--num:1.75rem] md:[--num:2.75rem]"
            style={{ left: `${50 / n}%`, width: `${span}%` }}
          >
            <span
              className="absolute inset-y-0 left-0 bg-green transition-[width] duration-[900ms] ease-[var(--ease-glide)]"
              style={{ width: `${((ready ? active : n - 1) / (n - 1)) * 100}%` }}
            />
          </span>
          <div role="tablist" aria-label="Lifecycle stages" className="relative grid grid-cols-4">
            {lifecycle.stages.map((stage, i) => {
              const on = ready && active === i;
              const reached = !ready || i <= active;
              return (
                <button
                  key={stage.title}
                  type="button"
                  role="tab"
                  id={`lc-tab-${i}`}
                  aria-selected={on}
                  aria-controls={`lc-panel-${i}`}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowRight") setActive((i + 1) % n);
                    if (e.key === "ArrowLeft") setActive((i - 1 + n) % n);
                  }}
                  tabIndex={!ready || on ? 0 : -1}
                  data-reveal
                  style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}
                  className="group flex min-w-0 flex-col items-center gap-3 px-1 text-center"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex h-[var(--num)] items-end text-[clamp(1.75rem,1.3rem+1.8vw,2.75rem)] leading-none font-black tabular-nums transition-colors duration-500 ease-[var(--ease-in-out)] [--num:1.75rem] md:[--num:2.75rem]",
                      on ? "text-sunny" : reached ? "text-green" : "text-green/25 group-hover:text-green/50",
                    )}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {/* The stage's circle on the track */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "relative size-4 rounded-full border-2 transition-[background-color,border-color,transform] duration-500 ease-[var(--ease-in-out)] group-active:scale-90",
                      reached ? "border-green bg-green" : "border-green/30 bg-cream-deep",
                      on && "scale-125 border-sunny bg-sunny",
                    )}
                  />
                  <span
                    className={cn(
                      "max-w-[16ch] text-xs leading-snug [overflow-wrap:anywhere] transition-colors duration-500 ease-[var(--ease-in-out)] sm:text-sm",
                      on ? "font-bold text-green" : "font-medium text-charcoal",
                    )}
                  >
                    {stage.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mx-auto mt-6 grid max-w-xl grid-cols-[minmax(0,1fr)]">
          {lifecycle.stages.map((stage, i) => (
            <div
              key={stage.title}
              role="tabpanel"
              id={`lc-panel-${i}`}
              aria-labelledby={`lc-tab-${i}`}
              /* All panels share one grid cell and stay laid out, so the box is always the size of
                 the largest stage (client team, 15 Dec 2026); the others are invisible and inert. */
              data-off={ready && active !== i ? "" : undefined}
              aria-hidden={ready && active !== i ? true : undefined}
              inert={ready && active !== i}
              className={cn(
                "flex flex-col items-center justify-center gap-3 px-6 py-6 text-center md:px-10 md:py-7",
                ready && "lc-panel [grid-area:1/1]",
                !ready && "mb-4",
              )}
            >
              <p className="text-xs font-bold tracking-[0.06em] text-charcoal">
                Stage {String(i + 1).padStart(2, "0")} of {String(n).padStart(2, "0")}
              </p>
              <h3 className="text-h3 font-black text-green">{stage.title}</h3>
              <span aria-hidden="true" className="h-0.5 w-10 bg-sunny" />
              <ul className="mt-1 flex flex-col items-start gap-2.5">
                {stage.items.map((item, j) => (
                  <li
                    key={item}
                    className="lc-item flex max-w-none items-center gap-2.5 text-sm font-bold text-charcoal"
                    style={{ "--i": j } as React.CSSProperties}
                  >
                    <Check />
                    {item}
                  </li>
                ))}
              </ul>
              {ready ? (
                <button
                  type="button"
                  onClick={() => setActive((i + 1) % n)}
                  className="group mt-1 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-green underline decoration-sunny decoration-2 underline-offset-4 hover:decoration-green"
                >
                  {i < n - 1 ? `Next: ${lifecycle.stages[i + 1].title}` : "Back to the start"}
                  <Arrow />
                </button>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Check() {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 20 20"
      fill="none"
      className="flex-none text-green"
    >
      <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M6 10.5l2.5 2.5L14 7.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
