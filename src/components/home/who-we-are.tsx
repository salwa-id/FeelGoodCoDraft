import Link from "next/link";
import { Arrow } from "@/components/ui/arrow";
import { ctaClasses } from "@/components/ui/button-styles";
import { SectionHeading } from "@/components/ui/section-heading";
import { whoWeAre } from "@/content/home";
import { CountUp } from "./count-up";
import { LogoMarquee } from "./logo-marquee";

/*
 * Brochure p3, Who we are: Company snapshot. The big title on the left; on the right the
 * figures as a list between thin rules, like the brochure, with no box around them (client
 * meeting, 22 Dec 2026). Below, the publication logos slide past in a slow loop.
 */
export function WhoWeAre() {
  return (
    <>
      <section id="who" aria-labelledby="who-title" className="bg-cream-deep page-x section-y">
        <div className="page-width split">
          <div className="flex flex-col gap-8">
            <SectionHeading kicker={whoWeAre.kicker} id="who-title">
              {whoWeAre.title}
            </SectionHeading>
            <div data-reveal>
              <Link href={whoWeAre.more.href} className={ctaClasses.green}>
                {whoWeAre.more.label}
                <Arrow />
              </Link>
            </div>
          </div>

          <dl className="flex flex-col divide-y divide-sage [--stat:clamp(2.25rem,1.7rem+1.8vw,3.5rem)]">
            {whoWeAre.stats.map((stat, i) => (
              <div
                key={stat.label}
                data-reveal="pop"
                style={{ "--reveal-delay": `${i * 120}ms` } as React.CSSProperties}
                className="grid grid-cols-[minmax(6.5rem,auto)_minmax(0,1fr)] items-baseline gap-x-6 py-4 first:pt-0 last:pb-0 sm:grid-cols-[9rem_minmax(0,1fr)] md:py-5"
              >
                <dt className="order-last text-sm font-bold text-charcoal">{stat.label}</dt>
                <dd className="text-(length:--stat) leading-none font-black text-sunny">
                  <CountUp value={stat.value} from={stat.from} suffix={stat.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <LogoMarquee />
    </>
  );
}
