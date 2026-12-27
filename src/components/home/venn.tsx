"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

type Item = { id: string; title: string; body: string };

/*
 * Brochure p4 Venn, redrawn to match the brochure (27 Dec 2026, second round): three solid
 * green-sage circles overlapping in a darker shade, the Holistic approach at the centre in Sunny,
 * light uppercase labels, and the chosen part in terracotta.
 * Beside it, every part is listed as before (Salwa, 27 Dec 2026): picking one in the list or on
 * the diagram opens its explanation. It never changes on its own; the visitor is in control.
 */
// Spaced like the brochure: the circles meet in narrow lenses around a small centre
const R = 100;
const CIRCLES = [
  { cx: 200, cy: 110, label: [200, 96] },
  { cx: 125, cy: 240, label: [112, 268] },
  { cx: 275, cy: 240, label: [288, 268] },
] as const;
const CENTRE = { cx: 200, cy: 197, r: 42 };
const PAIRS = [
  [0, 1],
  [0, 2],
  [1, 2],
] as const;

export function Venn({ items }: { items: Item[] }) {
  const [active, setActive] = useState(0);

  const label = (title: string, x: number, y: number, className: string, size = 13) => {
    const words = title.toUpperCase().split(" ");
    return (
      <text
        x={x}
        y={y}
        textAnchor="middle"
        className={cn("pointer-events-none tracking-[0.05em]", className)}
        style={{ fontSize: size }}
      >
        {words.map((word, w) => (
          <tspan key={word} x={x} dy={w === 0 ? `${-(words.length - 1) * 0.6}em` : "1.25em"}>
            {word}
          </tspan>
        ))}
      </text>
    );
  };

  const on = (i: number) => (active === i ? "" : undefined);

  // The diagram and the list centred against each other (Salwa, 27 Dec 2026)
  return (
    <div className="split" style={{ alignItems: "center" }}>
      <svg
        viewBox="0 0 400 350"
        aria-hidden="true"
        className="venn mx-auto w-full max-w-[24rem] lg:max-w-[30rem]"
        data-reveal="pop"
      >
        <defs>
          {CIRCLES.map((c, i) => (
            <clipPath key={i} id={`venn-clip-${i}`}>
              <circle cx={c.cx} cy={c.cy} r={R} />
            </clipPath>
          ))}
        </defs>
        {CIRCLES.map((c, i) => (
          <circle
            key={items[i].id}
            cx={c.cx}
            cy={c.cy}
            r={R}
            data-active={on(i)}
            onClick={() => setActive(i)}
            className="venn-circle cursor-pointer"
          />
        ))}
        {/* Each overlap: one circle cut to the shape of another, a shade darker */}
        {PAIRS.map(([a, b]) => (
          <circle
            key={`${a}-${b}`}
            cx={CIRCLES[b].cx}
            cy={CIRCLES[b].cy}
            r={R}
            clipPath={`url(#venn-clip-${a})`}
            data-active={active === a || active === b ? "" : undefined}
            className="venn-overlap pointer-events-none"
          />
        ))}
        {CIRCLES.map((c, i) => (
          <g key={`l-${items[i].id}`}>{label(items[i].title, c.label[0], c.label[1], "fill-cream")}</g>
        ))}
        <circle
          cx={CENTRE.cx}
          cy={CENTRE.cy}
          r={CENTRE.r}
          data-active={on(3)}
          onClick={() => setActive(3)}
          className="venn-centre cursor-pointer"
        />
        {label(items[3].title, CENTRE.cx, CENTRE.cy + 4, "venn-centre-label font-bold", 9.5)}
      </svg>

      <ul className="flex flex-col divide-y divide-sage">
        {items.map((item, i) => {
          const on = active === i;
          return (
            <li
              key={item.id}
              data-reveal
              style={{ "--reveal-delay": `${i * 100}ms` } as React.CSSProperties}
              className="max-w-none"
            >
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`venn-${item.id}`}
                onClick={() => setActive(i)}
                className="group flex min-h-14 w-full items-center gap-4 text-left"
              >
                <span aria-hidden="true" className="w-6 text-xs font-black text-charcoal tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "min-w-0 flex-1 text-h3 font-black [overflow-wrap:anywhere] transition-colors duration-500 ease-[var(--ease-in-out)]",
                    on ? "text-terracotta" : "text-charcoal",
                  )}
                >
                  {item.title}
                </span>
                {/* Plus when closed, minus when open: the familiar accordion sign */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "relative flex size-8 flex-none items-center justify-center rounded-full border transition-[background-color,border-color,color] duration-300 ease-[var(--ease-out)]",
                    on ? "border-terracotta bg-terracotta text-cream" : "border-charcoal/40 text-charcoal",
                  )}
                >
                  <span className="absolute h-0.5 w-3 rounded-sm bg-current" />
                  <span
                    className={cn(
                      "absolute h-3 w-0.5 rounded-sm bg-current transition-transform duration-300 ease-[var(--ease-out)]",
                      on && "scale-y-0",
                    )}
                  />
                </span>
              </button>
              <div id={`venn-${item.id}`} className="venn-body" data-open={on ? "" : undefined}>
                <div className="overflow-hidden">
                  <p className="pr-12 pb-5 pl-10 text-[0.9375rem] leading-relaxed">{item.body}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
