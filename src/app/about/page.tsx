import Image from "next/image";
import { FounderCard } from "@/components/about/founder";
import { SpecialistCard } from "@/components/about/specialist";
import { Breadcrumb, SectionHeading } from "@/components/ui/section-heading";
import { about, aboutPhoto } from "@/content/about";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "About", description: about.description, path: "/about" });

/*
 * About (brochure pages 5 to 7), as it was before 22 Dec at Salwa's request (27 Dec 2026): the
 * team photograph with the title centred, the two founders side by side, then the specialists in
 * two rows. No cards.
 */
export default function AboutPage() {
  const { team } = about;
  return (
    <>
      {/* Banner as before 22 Dec (Salwa, 27 Dec 2026): the team photo under an even dark veil,
          "The Feelgood Team" centred on top */}
      <section
        aria-labelledby="about-title"
        data-tone="dark"
        className="relative isolate flex items-center justify-center overflow-hidden py-24 page-x text-center"
      >
        <Image
          src={aboutPhoto.src}
          alt={aboutPhoto.alt}
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-[50%_30%]"
        />
        <span aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/50" />
        {/* One line, one size (Salwa, 27 Dec 2026) */}
        <h1 id="about-title" className="text-title font-black text-cream" data-enter>
          {about.title}
        </h1>
      </section>

      {/* The two founders side by side, without cards */}
      <section aria-labelledby="team-title" className="bg-cream-deep page-x section-y">
        <div className="page-width">
          <SectionHeading kicker={team.title} id="team-title">
            {team.seniorTitle}
          </SectionHeading>
          <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            {team.founders.map((founder, i) => (
              <FounderCard key={founder.name} founder={founder} delay={i * 160} />
            ))}
          </div>
        </div>
      </section>

      {/* Brochure p7: the specialists in two rows, Corporate then Operational, without cards */}
      <section aria-labelledby="specialists-title" className="bg-green page-x section-y text-cream">
        <div className="page-width">
          <SectionHeading kicker={team.title} id="specialists-title" tone="green">
            {team.specialistsTitle}
          </SectionHeading>
          <div className="mt-8 flex flex-col gap-8 lg:mt-6 lg:gap-6">
            {team.specialistGroups.map((group) => (
              <div key={group.title} className="flex flex-col gap-4">
                <Breadcrumb tone="green">
                  <span data-reveal>{group.title}</span>
                </Breadcrumb>
                <ul className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                  {group.people.map((person, i) => (
                    <SpecialistCard key={person.name} person={person} delay={i * 140} />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
