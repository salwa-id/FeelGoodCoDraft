import Image from "next/image";
import type { Founder } from "@/content/about";

/*
 * Brochure p6, in a card: black-and-white portrait beside the name, title and years of
 * experience; expertise and education side by side underneath.
 */
export function FounderCard({ founder, delay = 0 }: { founder: Founder; delay?: number }) {
  return (
    <article
      className="flex min-w-0 flex-col gap-6 rounded-xl bg-cream-deep p-6 md:p-8"
      data-reveal
      style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}
    >
      <div className="flex flex-wrap items-center gap-5 sm:gap-6">
        <div className="relative aspect-square w-28 shrink-0 overflow-hidden rounded-lg bg-cream sm:w-36">
          <Image
            src={founder.photo}
            alt={`Portrait of ${founder.name}`}
            fill
            sizes="9rem"
            className="object-cover grayscale"
          />
        </div>
        <div className="flex min-w-[min(100%,9rem)] flex-1 flex-col gap-1">
          <h3 className="text-h3 font-bold text-green">{founder.name}</h3>
          <p className="text-xs font-bold tracking-[0.06em]">{founder.role}</p>
          <p className="mt-2 flex flex-wrap items-baseline gap-x-2">
            <span className="text-xl leading-none font-black text-sunny tabular-nums">{founder.years}+</span>
            <span className="text-xs font-bold">years of experience</span>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <h4 className="text-xs font-bold tracking-[0.06em] text-green">Expertise</h4>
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
          <h4 className="text-xs font-bold tracking-[0.06em] text-green">Education</h4>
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
