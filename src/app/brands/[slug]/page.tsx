import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BrandHeroMedia } from "@/components/brand/brand-hero-media";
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
 * Brand page (case studies, brochure p15–21): title and a wide photo, the overview with the
 * calls to action beside a portrait photo, the group's role beside two more photos, then the
 * other brands. Every block sits on the same page grid. Reservations and website go to the brand's own sites;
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
        className="brand-hero relative isolate flex flex-col items-center justify-center overflow-hidden py-16 page-x text-center text-cream"
      >
        <BrandHeroMedia photo={brand.hero} video={brand.video} />
        <div className="relative flex max-w-3xl flex-col items-center gap-4" data-enter>
          <p className="text-xs font-bold tracking-[0.06em]">Portfolio brand</p>
          <h1 id="brand-title" className="text-h1 font-bold">
            {brand.name}
          </h1>
          <span aria-hidden="true" className="h-0.5 w-12 bg-sunny" />
          <p className="text-lead">{brand.tagline}</p>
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

      <section id="overview" aria-labelledby="overview-title" className="bg-cream section-y page-x">
        <div className="page-width grid grid-cols-1 items-center gap-10 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:gap-16">
          <div className="flex flex-col gap-6">
            <SectionHeading id="overview-title">Overview</SectionHeading>
            <div className="flex flex-col gap-3" data-reveal>
              {brand.overview.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div data-reveal>
              <CtaRow ctas={ctas} />
            </div>
          </div>
          <div
            className="relative aspect-[4/5] w-full max-w-[20rem] justify-self-center overflow-hidden rounded-xl md:justify-self-end"
            data-reveal
            style={{ "--reveal-delay": "120ms" } as React.CSSProperties}
          >
            <Image src={brand.cover.src} alt={brand.cover.alt} fill sizes="20rem" className="object-cover" />
          </div>
        </div>
      </section>

      <section aria-labelledby="role-title" className="bg-green section-y page-x text-cream">
        <div className="page-width grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-16">
          <ul className="grid grid-cols-2 gap-4" aria-label={`${brand.name} photographs`}>
            {brand.gallery.map((photo, i) => (
              <li
                key={photo.src}
                data-reveal
                style={{ "--reveal-delay": `${i * 120}ms` } as React.CSSProperties}
                className={cn("relative aspect-[4/5] overflow-hidden rounded-xl", i === 1 && "mt-10")}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 48rem) 22vw, 45vw"
                  className="object-cover"
                />
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-6 md:order-first">
            <SectionHeading kicker="The Feelgood Company" id="role-title" tone="green">
              Our role
            </SectionHeading>
            <div className="flex flex-col gap-3" data-reveal>
              {brand.role.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <nav aria-labelledby="more-title" className="bg-cream section-y page-x">
        <div className="page-width">
          <SectionHeading id="more-title">More from our portfolio</SectionHeading>
          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:gap-6">
            {others.map((other, i) => (
              <li
                key={other.slug}
                data-reveal
                style={{ "--reveal-delay": `${i * 110}ms` } as React.CSSProperties}
              >
                <Link
                  href={`/brands/${other.slug}`}
                  className="group block overflow-hidden rounded-xl bg-cream-deep"
                >
                  <span className="relative block aspect-[4/3] overflow-hidden">
                    <Image
                      src={other.cover.src}
                      alt=""
                      fill
                      sizes="(min-width: 40rem) 30vw, 90vw"
                      className="object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03]"
                    />
                  </span>
                  <span className="block p-5">
                    <span className="block text-h3 font-bold text-green">{other.name}</span>
                    <span className="block text-sm">{other.tagline}</span>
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
                : "text-green ring-1 ring-green ring-inset hover:bg-green/5",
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
