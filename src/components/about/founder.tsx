import Image from "next/image";
import type { Founder } from "@/content/about";

/*
 * Brochure p6, one founder, side by side with the other and without a card (Salwa, 27 Dec 2026):
 * black-and-white
 * portrait beside the name, title and years of experience; expertise and education underneath.
 */
export function FounderCard({ founder, delay = 0 }: { founder: Founder; delay?: number }) {
  return (
    <article
      className="flex min-w-0 flex-col gap-6"
      data-reveal="pop"
      style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}
    >
      <div className="flex flex-wrap items-center gap-5 sm:gap-6">
        <div className="relative aspect-square w-28 shrink-0 overflow-hidden rounded-lg bg-cream sm:w-32">
          <Image
            src={founder.photo}
            alt={`Portrait of ${founder.name}`}
            fill
            sizes="8rem"
            className="object-cover grayscale"
          />
        </div>
        <div className="flex min-w-[min(100%,9rem)] flex-1 flex-col gap-1">
          <h3 className="text-h3 font-black text-charcoal">{founder.name}</h3>
          <p className="text-xs font-bold tracking-[0.12em] uppercase">{founder.role}</p>
          <p className="mt-2 flex flex-wrap items-center gap-x-2">
            <span className="text-2xl leading-none font-black text-sunny tabular-nums">{founder.years}+</span>
            <span className="text-xs font-bold tracking-[0.12em] uppercase">Years of experience</span>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <h4 className="text-xs font-bold tracking-[0.12em] text-charcoal uppercase">Expertise</h4>
          <ul className="mt-2 flex flex-col gap-1.5 text-sm">
            {founder.expertise.map((item) => (
              <li key={item} className="flex gap-2.5">
                <span aria-hidden="true" className="mt-[0.6em] size-1.5 flex-none rounded-full bg-sunny" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-bold tracking-[0.12em] text-charcoal uppercase">Education</h4>
          <ul className="mt-2 flex flex-col gap-1.5 text-sm">
            {founder.education.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
