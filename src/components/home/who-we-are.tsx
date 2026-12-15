import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";
import { whoWeAre } from "@/content/home";
import { CountUp } from "./count-up";
import { Arrow } from "@/components/ui/arrow";
import { LogoMarquee } from "./logo-marquee";

/*
 * Mockup layout (text left, picture right) with the brochure p3 figures in place of the picture.
 * Both halves take the same width. Below, the publication logos slide past in a slow loop.
 */
export function WhoWeAre() {
  return (
    <>
      <section id="who" aria-labelledby="who-title" className="bg-cream section-y page-x">
        <div className="page-width grid grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-16">
          <div className="flex min-w-0 flex-col gap-6">
            <SectionHeading id="who-title">{whoWeAre.title}</SectionHeading>
            <div className="flex flex-col gap-4" data-reveal>
              {whoWeAre.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div data-reveal>
              <Link
                href={whoWeAre.more.href}
                className="group inline-flex min-h-11 items-center gap-2 rounded-md bg-sunny px-5 text-sm font-bold text-ink transition-[transform,background-color] duration-150 ease-[var(--ease-out)] hover:bg-butter active:scale-[0.97]"
              >
                {whoWeAre.more.label}
                <Arrow />
              </Link>
            </div>
          </div>

          <dl className="grid grid-cols-1 gap-x-8 gap-y-6 rounded-xl bg-cream-deep p-6 [--stat:clamp(2.25rem,1.8rem+1.6vw,3.25rem)] sm:grid-cols-2 md:p-10">
            {whoWeAre.stats.map((stat, i) => (
              <div
                key={stat.label}
                data-reveal
                style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}
                className="flex flex-col gap-1 last:sm:col-span-2"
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
