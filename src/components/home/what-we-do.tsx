import Link from "next/link";
import { Arrow } from "@/components/ui/arrow";
import { ctaClasses } from "@/components/ui/button-styles";
import { SectionHeading } from "@/components/ui/section-heading";
import { whatWeDo } from "@/content/home";
import { cn } from "@/lib/cn";

/*
 * Brochure p9, Three business verticals, on green: the big title on the left with a button to
 * the services page (client meeting, 22 Dec 2026); the verticals on the right as rows between
 * thin rules, each with the brochure's short coloured dash and number. No cards, and no Sunny on
 * green: the dashes are terracotta, Butter and Sage.
 * On the services page it opens the page (h1) and each row jumps to its section there.
 */
export function WhatWeDo({
  as = "h2",
  onServicesPage = false,
}: {
  as?: "h1" | "h2";
  onServicesPage?: boolean;
}) {
  return (
    <section
      id={onServicesPage ? "verticals" : "what"}
      aria-labelledby="what-title"
      className="bg-green page-x section-y text-cream"
    >
      <div className="page-width split">
        <div className="flex flex-col gap-8">
          <SectionHeading as={as} kicker={whatWeDo.kicker} id="what-title" tone="green">
            {whatWeDo.title}
          </SectionHeading>
          {onServicesPage ? null : (
            <div data-reveal>
              <Link href={whatWeDo.cta.href} className={ctaClasses.cream}>
                {whatWeDo.cta.label}
                <Arrow />
              </Link>
            </div>
          )}
        </div>
        <ol className="flex flex-col">
          {whatWeDo.verticals.map((vertical, i) => {
            const body = (
              <>
                <span aria-hidden="true" className={cn("block h-1 w-10", vertical.bar)} />
                <div className="mt-4 grid grid-cols-[2rem_minmax(0,1fr)] items-baseline gap-x-2">
                  <span aria-hidden="true" className="text-sm font-black tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-h3 font-black">{vertical.title}</h3>
                  <p className="col-start-2 mt-2 text-[0.9375rem] leading-relaxed">{vertical.body}</p>
                </div>
              </>
            );
            return (
              <li
                key={vertical.title}
                data-reveal="pop"
                style={{ "--reveal-delay": `${i * 150}ms` } as React.CSSProperties}
                className="max-w-none py-5 first:pt-0 last:pb-0"
              >
                {onServicesPage ? (
                  <a href={`#${vertical.anchor}`} className="group block rounded-sm">
                    {body}
                    <span className="mt-3 inline-flex min-h-11 items-center gap-2 pl-10 text-sm font-bold underline decoration-cream/50 underline-offset-4 group-hover:decoration-cream">
                      See {vertical.title.toLowerCase()}
                      <Arrow />
                    </span>
                  </a>
                ) : (
                  body
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
