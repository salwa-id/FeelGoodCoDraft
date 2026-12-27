import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BrandHeroMedia } from "@/components/brand/brand-hero-media";
import { PhotoStack } from "@/components/brand/photo-stack";
import { Arrow } from "@/components/ui/arrow";
import { SectionHeading } from "@/components/ui/section-heading";
import { brands, getBrand } from "@/content/brands";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/cn";

export function generateStaticParams() {
  return brands.map((brand) => ({ slug: brand.slug }));
}

export async function generateMetadata({ params }: PageProps<"/brands/[slug]">) {
  const { slug } = await params;
  const brand = getBrand(slug);
  if (!brand) return {};
  return pageMetadata({
    title: `${brand.name}, ${brand.tagline.toLowerCase()}`,
    description: brand.summary,
    path: `/brands/${brand.slug}`,
    image: { url: brand.hero.src, width: brand.hero.width, height: brand.hero.height, alt: brand.hero.alt },
  });
}

const button =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 text-sm font-bold transition-[transform,background-color,color] duration-150 ease-[var(--ease-out)] active:scale-[0.97]";

/*
 * Brand page (case studies, brochure p15–22): a full-screen photo with the name; the overview
 * beside a portrait photo; the group's role beside two photographs (both as before 22 Dec, Salwa
 * 27 Dec 2026); then the other brands as a list between thin rules. Reservations and website go to the brand's own sites;
 * partnerships and collaborations open the enquiry form with this brand chosen.
 */
export default async function BrandPage({ params }: PageProps<"/brands/[slug]">) {
  const { slug } = await params;
  const brand = getBrand(slug);
  if (!brand) notFound();

  const others = brands.filter((b) => b.slug !== brand.slug);
  const ctas = [
    { label: "Partnerships", href: `/contact?enquiry=partnership&about=${brand.slug}` },
    { label: "Collaborations", href: `/contact?enquiry=collaboration&about=${brand.slug}` },
  ];

  return (
    <>
      {/* Full-screen hero over the brand's video or photo (Salwa's reference, 13 Dec 2026) */}
      <section
        aria-labelledby="brand-title"
        data-tone="dark"
        className="brand-hero relative isolate flex flex-col items-center justify-center overflow-hidden py-16 page-x text-center text-cream"
      >
        <BrandHeroMedia photo={brand.hero} video={brand.video} />
        <div className="relative flex max-w-3xl flex-col items-center gap-4" data-enter>
          <p className="text-xs font-bold tracking-[0.12em] uppercase">Our brand portfolio</p>
          <h1 id="brand-title" className="text-title font-black">
            {brand.name}
          </h1>
          <p className="text-sm font-bold tracking-[0.12em] uppercase">{brand.tagline}</p>
          <ul className="mt-4 flex flex-wrap justify-center gap-3">
            <li>
              {/* TODO(client): reservation address. "#" is a placeholder until it arrives. */}
              <Link
                href={brand.reservations ?? "#"}
                {...(brand.reservations ? { target: "_blank", rel: "noopener" } : {})}
                className={cn(button, "group bg-sunny text-ink hover:bg-butter")}
              >
                Reserve a table
                <Arrow />
                {brand.reservations ? <span className="sr-only"> (opens in a new tab)</span> : null}
              </Link>
            </li>
            <li>
              {/* TODO(client): brand website. "#" is a placeholder until the address arrives. */}
              <Link
                href={brand.website ?? "#"}
                {...(brand.website ? { target: "_blank", rel: "noopener" } : {})}
                className={cn(button, "text-cream ring-1 ring-cream/80 ring-inset hover:bg-cream/10")}
              >
                Visit the website
                {brand.website ? <span className="sr-only"> (opens in a new tab)</span> : null}
              </Link>
            </li>
          </ul>
        </div>
        {/* The same scroll cue as the home page hero */}
        <a
          href="#overview"
          className="absolute bottom-6 left-1/2 flex min-h-11 -translate-x-1/2 flex-col items-center gap-2 text-xs font-bold"
        >
          Scroll
          <span
            aria-hidden="true"
            className="brand-hero-cue flex size-9 items-center justify-center rounded-full bg-butter text-ink"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 6l5 5 5-5" />
            </svg>
          </span>
        </a>
      </section>

      {/* Overview as before 22 Dec (Salwa, 27 Dec 2026): the text, calls to action and Instagram
          on the left; on the right the brand's photos fanned like cards (27 Dec 2026) */}
      <section id="overview" aria-labelledby="overview-title" className="bg-cream-deep page-x section-y">
        <div className="page-width split">
          <div className="flex flex-col gap-6">
            <SectionHeading kicker="Overview" id="overview-title">
              {brand.name}
            </SectionHeading>
            <p className="text-xs font-bold tracking-[0.12em] text-charcoal uppercase" data-reveal>
              {brand.tagline}
            </p>
            <div className="flex flex-col gap-3 text-[0.9375rem] leading-relaxed" data-reveal>
              {brand.overview.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div data-reveal style={{ "--reveal-delay": "140ms" } as React.CSSProperties}>
              <CtaRow ctas={ctas} />
            </div>
            {/* Each brand's Instagram (client meeting, 22 Dec 2026) */}
            {brand.instagram ? (
              <p data-reveal style={{ "--reveal-delay": "220ms" } as React.CSSProperties}>
                <a
                  href={`https://www.instagram.com/${brand.instagram}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-11 items-center gap-2.5 text-sm font-bold text-charcoal underline decoration-sage decoration-2 underline-offset-4 hover:decoration-charcoal"
                >
                  <InstagramIcon />
                  Follow {brand.name} on Instagram
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </p>
            ) : null}
          </div>
          <PhotoStack photos={[brand.cover, ...brand.gallery]} name={brand.name} />
        </div>
      </section>

      {/* The group's role on green with two staggered photographs, as before 22 Dec */}
      <section aria-labelledby="role-title" className="bg-green page-x section-y text-cream">
        <div className="page-width split">
          <div className="flex flex-col gap-6">
            <SectionHeading kicker={brand.name} id="role-title" tone="green">
              Our role
            </SectionHeading>
            <div className="flex flex-col gap-3 text-[0.9375rem] leading-relaxed" data-reveal>
              {brand.role.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <ul
            className="mx-auto grid w-full max-w-[34rem] grid-cols-2 gap-4"
            aria-label={`${brand.name} photographs`}
          >
            {brand.gallery.slice(0, 2).map((photo, i) => (
              <li
                key={photo.src}
                data-reveal="pop"
                style={{ "--reveal-delay": `${i * 140}ms` } as React.CSSProperties}
                className={cn(
                  "relative aspect-[4/5] max-w-none overflow-hidden rounded-lg lg:max-h-[56svh]",
                  i === 1 && "mt-10",
                )}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 64rem) 17rem, 45vw"
                  className="object-cover"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <nav aria-labelledby="more-title" className="bg-cream-deep page-x section-y">
        <div className="page-width split">
          <SectionHeading kicker="Our brand portfolio" id="more-title">
            More brands
          </SectionHeading>
          <ul className="flex flex-col divide-y divide-sage">
            {others.map((other, i) => (
              <li
                key={other.slug}
                data-reveal="pop"
                style={{ "--reveal-delay": `${i * 140}ms` } as React.CSSProperties}
                className="max-w-none"
              >
                <Link href={`/brands/${other.slug}`} className="group flex items-center gap-5 py-4">
                  <span className="relative block aspect-square w-20 flex-none overflow-hidden rounded-md sm:w-24">
                    <Image
                      src={other.cover.src}
                      alt=""
                      fill
                      sizes="6rem"
                      className="object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.04]"
                    />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="text-h3 font-black text-charcoal">{other.name}</span>
                    <span className="text-xs font-bold tracking-[0.12em] uppercase">{other.tagline}</span>
                  </span>
                  <span className="text-charcoal">
                    <Arrow />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}

function CtaRow({ ctas }: { ctas: Array<{ label: string; href: string }> }) {
  return (
    <ul className="flex flex-wrap gap-3">
      {ctas.map((cta, i) => (
        <li key={cta.label}>
          <Link
            href={cta.href}
            className={cn(
              button,
              "group",
              i === 0
                ? "bg-green text-cream hover:bg-green/90"
                : "text-charcoal ring-1 ring-charcoal ring-inset hover:bg-charcoal/5",
            )}
          >
            {cta.label} enquiry
            <Arrow />
          </Link>
        </li>
      ))}
    </ul>
  );
}

function InstagramIcon() {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
