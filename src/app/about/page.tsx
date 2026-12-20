import Image from "next/image";
import { FounderCard } from "@/components/about/founder";
import { SpecialistCard } from "@/components/about/specialist";
import { SectionHeading } from "@/components/ui/section-heading";
import { about, aboutPhoto } from "@/content/about";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "About", description: about.description, path: "/about" });

/* Layout from the about mockup: a photo banner with the title, then the team and the clients. */
export default function AboutPage() {
  const { team, whoWeWorkWith } = about;
  return (
    <>
      {/* Banner: the team photo in its own colours under an even dark veil, title on top */}
      <section
        aria-labelledby="about-title"
        className="relative isolate flex min-h-[min(70svh,36rem)] items-center justify-center overflow-hidden py-16 page-x"
      >
        <Image
          src={aboutPhoto.src}
          alt={aboutPhoto.alt}
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-[50%_30%]"
        />
        <span aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/45" />
        <div className="flex max-w-3xl flex-col items-center gap-4 text-center text-cream" data-reveal>
          <h1 id="about-title" className="text-h1 font-bold">
            {about.title}
          </h1>
          <span aria-hidden="true" className="h-0.5 w-12 bg-sunny" />
          <p className="text-lead">{about.description}</p>
        </div>
      </section>

      <section aria-labelledby="team-title" className="bg-cream section-y page-x">
        <div className="page-width">
          <SectionHeading kicker={team.title} id="team-title">
            {team.seniorTitle}
          </SectionHeading>
          <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-6">
            {team.founders.map((founder, i) => (
              <FounderCard key={founder.name} founder={founder} delay={i * 140} />
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="specialists-title" className="bg-green section-y page-x text-cream">
        {/* Brochure p7: the specialists in two groups, Corporate and Operational */}
        <div className="page-width">
          <SectionHeading kicker={team.title} id="specialists-title" tone="green">
            {team.specialistsTitle}
          </SectionHeading>
          <div className="mt-10 flex flex-col gap-10">
            {team.specialistGroups.map((group) => (
              <div key={group.title} className="flex flex-col gap-4">
                <h3 className="text-xs font-bold tracking-[0.06em] text-cream" data-reveal>
                  {group.title}
                </h3>
                <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                  {group.people.map((person, i) => (
                    <SpecialistCard key={person.name} person={person} delay={i * 110} />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Laid out like Salwa's "core capabilities" reference (13 Dec 2026): a reading column,
          an indented list with Sunny markers, then the closing lines */}
      <section aria-labelledby="clients-title" className="bg-cream section-y page-x">
        <div className="page-width">
          <div className="mx-auto flex max-w-3xl flex-col gap-6">
            <SectionHeading kicker="Our clients" id="clients-title">
              {whoWeWorkWith.title}
            </SectionHeading>
            <p className="text-[0.9375rem] leading-relaxed md:text-base" data-reveal>
              {whoWeWorkWith.intro[0]}
            </p>
            <div className="rounded-xl bg-cream-deep p-6 sm:p-8" data-reveal>
              <h3 className="text-xs font-bold tracking-[0.06em] text-charcoal">{whoWeWorkWith.intro[1]}</h3>
              <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                {whoWeWorkWith.clients.map((client) => (
                  <li key={client} className="flex max-w-none items-start gap-3 text-sm">
                    <span aria-hidden="true" className="mt-[0.5em] size-2 flex-none rounded-full bg-sunny" />
                    {client}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-3 text-[0.9375rem] leading-relaxed md:text-base" data-reveal>
              {whoWeWorkWith.outro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
