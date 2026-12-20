import Image from "next/image";
import type { Specialist } from "@/content/about";

/*
 * Brochure p7, Our specialists, as cream cards on the green section: square black-and-white
 * portrait, name, title, a short bio and their areas of expertise (Sunny markers).
 */
export function SpecialistCard({ person, delay = 0 }: { person: Specialist; delay?: number }) {
  return (
    <li
      className="flex max-w-none min-w-0 flex-col gap-4 rounded-xl bg-cream p-5 text-charcoal md:p-6"
      data-reveal
      style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}
    >
      <div className="flex items-center gap-4">
        <div className="relative aspect-square w-20 shrink-0 overflow-hidden rounded-lg bg-cream-deep sm:w-24">
          <Image
            src={person.photo}
            alt={`Portrait of ${person.name}`}
            fill
            sizes="6rem"
            className="object-cover grayscale"
          />
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <h4 className="text-h3 leading-tight font-bold [overflow-wrap:anywhere]">{person.name}</h4>
          <p className="text-xs font-bold tracking-[0.06em] text-charcoal/80">{person.role}</p>
        </div>
      </div>
      <p className="text-sm">{person.bio}</p>
      <ul className="flex flex-col gap-1.5">
        {person.expertise.map((item) => (
          <li key={item} className="flex max-w-none items-start gap-2.5 text-sm">
            <span aria-hidden="true" className="mt-[0.5em] size-1.5 flex-none rounded-full bg-sunny" />
            {item}
          </li>
        ))}
      </ul>
    </li>
  );
}
