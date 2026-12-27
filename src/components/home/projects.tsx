import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/ui/arrow";
import { ctaClasses } from "@/components/ui/button-styles";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "@/content/home";
import { cn } from "@/lib/cn";

/*
 * Brochure p11, Projects in development, on green. The projects run side by side, each with its
 * photo, number, name and the brochure description, no card around it (client meeting,
 * 22 Dec 2026). One invitation under all of them replaces the button on each project.
 * Fits one to five projects: three or fewer share a row, four or five wrap evenly.
 */
const columns: Record<number, string> = {
  1: "md:grid-cols-1 md:max-w-xl",
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "md:grid-cols-2 xl:grid-cols-4",
  5: "md:grid-cols-3",
};

/* Brochure p11 dashes, without Sunny or green on the green section */
const dash = ["bg-terracotta", "bg-butter", "bg-sage"];

export function Projects() {
  const items = projects.items.slice(0, 5);

  return (
    <section id="projects" aria-labelledby="projects-title" className="bg-green page-x section-y text-cream">
      <div className="page-width">
        <SectionHeading kicker={projects.kicker} id="projects-title" tone="green" long>
          {projects.title}
        </SectionHeading>

        <ol
          className={cn(
            "mt-8 grid grid-cols-1 gap-x-8 gap-y-10 md:mt-10 lg:gap-x-12",
            columns[items.length] ?? columns[3],
          )}
        >
          {items.map((project, i) => (
            <li
              key={project.id}
              data-reveal="pop"
              style={{ "--reveal-delay": `${i * 150}ms` } as React.CSSProperties}
              className="flex max-w-none min-w-0 flex-col"
            >
              <div className="relative aspect-[3/2] overflow-hidden rounded-lg lg:aspect-[16/10] lg:max-h-[30svh] lg:w-full">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(min-width: 48rem) 30vw, 90vw"
                  className="object-cover"
                />
              </div>
              <span aria-hidden="true" className={cn("mt-5 block h-1 w-10", dash[i % dash.length])} />
              <h3 className="mt-3 flex items-baseline gap-3 text-h3 font-black">
                <span aria-hidden="true" className="text-sm tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {project.name}
              </h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed">{project.body}</p>
            </li>
          ))}
        </ol>

        {/* One call to action under all the projects (client meeting, 22 Dec 2026) */}
        <div
          className="mt-10 flex flex-col gap-4 border-t border-cream/25 pt-6 sm:flex-row sm:items-center sm:justify-between"
          data-reveal
        >
          <p className="text-h3 font-black">{projects.cta.question}</p>
          <Link href={projects.cta.href} className={ctaClasses.cream}>
            {projects.cta.label}
            <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
