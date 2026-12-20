"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/cn";

type Item = { id: string; title: string; body: string };

/*
 * Brochure p4 Venn, in one colour: green outlines, and the part in focus fills with a light
 * green tint from its centre. On the right every part is listed, so visitors see all four at a
 * glance; the one in focus opens to show its description. Picking a part in the list or on the
 * diagram focuses it. It never changes on a timer: the visitor is in control (UX review, 14 Dec).
 */
const CIRCLES = [
  { cx: 200, cy: 145, label: [200, 100] },
  { cx: 140, cy: 250, label: [100, 285] },
  { cx: 260, cy: 250, label: [300, 285] },
] as const;
const CENTRE = { cx: 200, cy: 215, r: 40 };

export function Venn({ items, className }: { items: Item[]; className?: string }) {
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);

  const choose = (i: number) => setActive(i);

  const label = (i: number, x: number, y: number) => {
    const words = items[i].title.split(" ");
    return (
      <text
        x={x}
        y={y}
        textAnchor="middle"
        className={cn("venn-label fill-green text-[14px]", active === i ? "font-bold" : "font-normal")}
      >
        {words.map((word, w) => (
          <tspan key={word} x={x} dy={w === 0 ? `${-(words.length - 1) * 0.6}em` : "1.2em"}>
            {word}
          </tspan>
        ))}
      </text>
    );
  };

  return (
    <div
      ref={rootRef}
      className={cn("grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-16", className)}
    >
      <svg viewBox="0 0 400 370" className="mx-auto w-full max-w-[24rem]" aria-hidden="true" data-reveal>
        {CIRCLES.map((c, i) => (
          <g
            key={items[i].id}
            data-active={active === i ? "" : undefined}
            onClick={() => choose(i)}
            className="cursor-pointer"
          >
            <circle cx={c.cx} cy={c.cy} r="100" className="fill-cream" fillOpacity="0" />
            <circle cx={c.cx} cy={c.cy} r="100" className="venn-fill fill-green" fillOpacity="0.16" />
          </g>
        ))}
        {CIRCLES.map((c, i) => (
          <circle
            key={`o-${items[i].id}`}
            cx={c.cx}
            cy={c.cy}
            r="100"
            className="pointer-events-none fill-none stroke-green"
            strokeWidth={active === i ? 2.5 : 1.25}
          />
        ))}
        <g data-active={active === 3 ? "" : undefined} onClick={() => choose(3)} className="cursor-pointer">
          <circle cx={CENTRE.cx} cy={CENTRE.cy} r={CENTRE.r} className="fill-cream" />
          <circle cx={CENTRE.cx} cy={CENTRE.cy} r={CENTRE.r} className="venn-fill fill-green" />
          <circle
            cx={CENTRE.cx}
            cy={CENTRE.cy}
            r={CENTRE.r}
            className="fill-none stroke-green"
            strokeWidth={active === 3 ? 2.5 : 1.25}
          />
        </g>
        {CIRCLES.map((c, i) => (
          <g key={`l-${items[i].id}`} className="pointer-events-none">
            {label(i, c.label[0], c.label[1])}
          </g>
        ))}
        <text
          x={CENTRE.cx}
          y={CENTRE.cy}
          textAnchor="middle"
          className={cn(
            "venn-label pointer-events-none text-[12px] font-bold",
            active === 3 ? "fill-cream" : "fill-green",
          )}
        >
          <tspan x={CENTRE.cx} dy="-0.2em">
            Holistic
          </tspan>
          <tspan x={CENTRE.cx} dy="1.2em">
            approach
          </tspan>
        </text>
      </svg>

      <ul className="flex flex-col gap-2">
        {items.map((item, i) => {
          const on = active === i;
          return (
            <li
              key={item.id}
              data-reveal
              style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}
              className={cn(
                "rounded-lg px-5 ring-1 transition-[background-color,box-shadow] duration-[320ms] ease-[var(--ease-out)]",
                on
                  ? "bg-cream-deep ring-transparent"
                  : "bg-transparent ring-green/25 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-cream-deep/60 [@media(hover:hover)_and_(pointer:fine)]:hover:ring-green/50",
              )}
            >
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`venn-${item.id}`}
                onClick={() => choose(i)}
                className="flex min-h-13 w-full items-center gap-4 text-left text-base font-bold text-green"
              >
                <span aria-hidden="true" className="text-xs font-black text-sunny tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">{item.title}</span>
                {/* Plus when closed, minus when open: the familiar accordion sign */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "relative flex size-7 flex-none items-center justify-center rounded-full border transition-[background-color,border-color] duration-300 ease-[var(--ease-out)]",
                    on ? "border-green bg-green text-cream" : "border-green/40 text-green",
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
                  <p className="pr-11 pb-4 pl-[2.125rem] text-sm">{item.body}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
