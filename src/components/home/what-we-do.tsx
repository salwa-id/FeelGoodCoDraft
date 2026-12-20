import { SectionHeading } from "@/components/ui/section-heading";
import { whatWeDo } from "@/content/home";

/*
 * Brochure p8, Three business verticals, as cream cards on green: colour bar, number, title and
 * description. The cards fade up one after another. No green text on a green section (client
 * team, 15 Dec 2026). Colours follow brochure p9 (terracotta, Sunny, then Charcoal in place of
 * green), as Salwa asked on 20 Dec 2026.
 */
export function WhatWeDo() {
  return (
    <section id="what" aria-labelledby="what-title" className="bg-green section-y page-x">
      <div className="page-width">
        <SectionHeading kicker={whatWeDo.kicker} id="what-title" tone="green">
          {whatWeDo.title}
        </SectionHeading>
        <ol className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-6">
          {whatWeDo.verticals.map((vertical, i) => (
            <li
              key={vertical.title}
              data-reveal
              style={{ "--reveal-delay": `${i * 140}ms` } as React.CSSProperties}
              className="flex flex-col rounded-lg bg-cream p-6 text-charcoal md:p-7"
            >
              <span aria-hidden="true" className={`h-1 w-10 ${vertical.bar}`} />
              <span aria-hidden="true" className={`mt-5 text-h2 font-bold tabular-nums ${vertical.text}`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className={`mt-3 max-w-[18ch] text-h3 font-bold ${vertical.text}`}>{vertical.title}</h3>
              <p className="mt-3 text-sm">{vertical.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
