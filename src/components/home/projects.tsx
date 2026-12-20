import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/ui/arrow";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "@/content/home";
import { cn } from "@/lib/cn";

/*
 * Brochure p10, Projects in development. The heading and a short invitation sit above in one
 * column, the status line below the cards; the projects run side by side in one row (Salwa, 13 Dec 2026), each with its photo, a large number,
 * the description and a "Got one?" button to the enquiry form about that project.
 * Fits one to five projects: three or fewer share a row, four or five wrap evenly.
 */
const columns: Record<number, string> = {
  1: "md:grid-cols-1 md:max-w-xl",
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "md:grid-cols-2 xl:grid-cols-4",
  5: "md:grid-cols-3",
};

/* Brochure p11 colours: terracotta, green, Sunny; green becomes Charcoal on this green section
   (Salwa, 20 Dec 2026) */
const tone = ["text-terracotta", "text-charcoal", "text-sunny"];

export function Projects() {
  const items = projects.items.slice(0, 5);

  return (
    <section id="projects" aria-labelledby="projects-title" className="bg-green section-y page-x text-cream">
      <div className="page-width">
        <div className="flex flex-col gap-5">
          <SectionHeading kicker={projects.kicker} id="projects-title" tone="green">
            {projects.title}
          </SectionHeading>
          <p className="max-w-[60ch] text-sm leading-relaxed" data-reveal>
            {projects.lead}
          </p>
        </div>

        <ol className={cn("mt-10 grid grid-cols-1 gap-4 lg:gap-6", columns[items.length] ?? columns[3])}>
          {items.map((project, i) => (
            <li
              key={project.id}
              data-reveal
              style={{ "--reveal-delay": `${i * 110}ms` } as React.CSSProperties}
              className="group flex max-w-none min-w-0 flex-col rounded-xl bg-cream p-3 text-charcoal transition-transform duration-300 ease-[var(--ease-out)] hover:-translate-y-0.5"
            >
              <div className="relative aspect-[3/2] overflow-hidden rounded-lg">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(min-width: 48rem) 30vw, 90vw"
                  className="object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col gap-2 px-3 pt-5 pb-3">
                <p className="flex flex-wrap items-baseline gap-x-3">
                  <span
                    aria-hidden="true"
                    className={cn("text-h3 font-bold tabular-nums", tone[i % tone.length])}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={cn("text-h3 font-bold", tone[i % tone.length])}>{project.name}</span>
                </p>
                <p className="text-sm leading-relaxed">{project.body}</p>
                {/* Every card says why "Got one?" is asked (client team, 15 Dec 2026) */}
                <p className="mt-auto flex items-center gap-2 pt-3 text-xs font-bold tracking-[0.04em] text-charcoal">
                  <Pin />
                  {projects.status}
                </p>
                <Link
                  href={`/contact?enquiry=location&about=${project.id}`}
                  className="mt-3 inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-sage px-5 text-sm font-bold text-ink transition-[transform,background-color] duration-150 ease-[var(--ease-out)] hover:bg-sage/80 active:scale-[0.97]"
                >
                  {projects.cta}
                  <span className="sr-only"> Tell us about a location for {project.name}</span>
                  <Arrow />
                </Link>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Pin() {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    >
      <path d="M8 14.5s4.5-4.2 4.5-7.8a4.5 4.5 0 0 0-9 0c0 3.6 4.5 7.8 4.5 7.8z" />
      <circle cx="8" cy="6.7" r="1.6" />
    </svg>
  );
}
