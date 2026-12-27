import Image from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";
import { awards, awardsPage, hasPlaceholderAwards } from "@/content/awards";
import { brands } from "@/content/brands";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/cn";

export const metadata = pageMetadata({
  title: "Awards",
  description: awardsPage.description,
  path: "/awards",
  noIndex: hasPlaceholderAwards,
});

const brandName = (slug: string) => brands.find((b) => b.slug === slug)?.name ?? "The Feelgood Company";
const dateFormat = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });

/*
 * Awards, laid out like a journal: the newest entry wide at the top, the rest in a grid.
 * Content comes from src/content/awards.ts until a CMS is connected.
 */
export default function AwardsPage() {
  const [featured, ...rest] = awards;
  return (
    <>
      <section aria-labelledby="awards-title" data-short className="bg-green page-x section-y text-cream">
        <div className="page-width split lg:items-end">
          <SectionHeading as="h1" kicker="Recognition" id="awards-title" tone="green">
            {awardsPage.title}
          </SectionHeading>
          <p className="max-w-[46ch] text-[0.9375rem] leading-relaxed" data-reveal>
            {awardsPage.lead}
          </p>
        </div>
      </section>

      <section aria-label="All awards" className="bg-cream-deep page-x section-y">
        <div className="page-width flex flex-col gap-6">
          {featured ? <AwardCard award={featured} featured /> : <p>Awards will be listed here soon.</p>}
          {rest.length ? (
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {rest.map((award, i) => (
                <li
                  key={award.slug}
                  data-reveal="pop"
                  style={{ "--reveal-delay": `${i * 130}ms` } as React.CSSProperties}
                  className="flex"
                >
                  <AwardCard award={award} />
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </section>
    </>
  );
}

function AwardCard({ award, featured }: { award: (typeof awards)[number]; featured?: boolean }) {
  const Heading = featured ? "h2" : "h3";
  return (
    <article
      className={cn(
        "group grid w-full grid-cols-1 overflow-hidden rounded-xl bg-cream",
        featured && "md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]",
      )}
      data-reveal={featured ? "pop" : undefined}
    >
      <div
        className={cn(
          "relative overflow-hidden bg-cream-deep",
          featured ? "aspect-[16/10] md:aspect-auto md:min-h-[22rem]" : "aspect-[4/3]",
        )}
      >
        {award.image ? (
          <Image
            src={award.image.src}
            alt={award.image.alt}
            fill
            sizes={
              featured
                ? "(min-width: 48rem) 55vw, 90vw"
                : "(min-width: 64rem) 30vw, (min-width: 40rem) 45vw, 90vw"
            }
            className="object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03]"
          />
        ) : null}
      </div>
      <div className={cn("flex flex-col gap-2 p-6", featured && "md:justify-center md:p-10")}>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold">
          {award.placeholder ? (
            <span className="rounded-sm bg-butter px-1.5 text-charcoal">Placeholder</span>
          ) : null}
          <time dateTime={award.date}>{dateFormat.format(new Date(award.date))}</time>
          <span aria-hidden="true">·</span>
          <span className="tracking-[0.12em] uppercase">{brandName(award.brand)}</span>
        </p>
        <Heading className={cn("font-black text-charcoal", featured ? "text-h2" : "text-h3")}>
          {award.title}
        </Heading>
        <p className="text-xs font-bold tracking-[0.06em]">{award.publication}</p>
        <p className="text-sm">{award.excerpt}</p>
      </div>
    </article>
  );
}
