import Image from "next/image";
import type { Specialist } from "@/content/about";

/*
 * Brochure p7, one specialist on the green section, with no card (22 Dec 2026): the square black-and-white portrait, name, title and areas of expertise.
 */
export function SpecialistCard({ person, delay = 0 }: { person: Specialist; delay?: number }) {
  return (
    <li
      className="flex max-w-none min-w-0 flex-col gap-3"
      data-reveal="pop"
      style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}
    >
      <div className="flex items-center gap-4">
        <div className="relative aspect-square w-20 shrink-0 overflow-hidden rounded-lg bg-cream-deep sm:w-24 lg:w-[4.5rem]">
          <Image
            src={person.photo}
            alt={`Portrait of ${person.name}`}
            fill
            sizes="6rem"
            className="object-cover grayscale"
          />
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <h3 className="text-h3 leading-tight font-black [overflow-wrap:anywhere]">{person.name}</h3>
          <p className="text-xs font-bold tracking-[0.12em] uppercase">{person.role}</p>
        </div>
      </div>
      <ul className="flex flex-col gap-1.5">
        {person.expertise.map((item) => (
          <li key={item} className="flex max-w-none items-start gap-2.5 text-sm">
            <span aria-hidden="true" className="mt-[0.5em] size-1.5 flex-none rounded-full bg-cream" />
            {item}
          </li>
        ))}
      </ul>
    </li>
  );
}
