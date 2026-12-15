import type { Metadata } from "next";
import { site } from "@/content/site";

type PageMeta = {
  title?: string;
  description?: string;
  path: `/${string}`;
  noIndex?: boolean;
  /* A page photo for link previews; the brand card is used when left out */
  image?: { url: string; width: number; height: number; alt: string };
};

/** One place to build page metadata, so every page gets a canonical URL and matching OG tags. */
export function pageMetadata({
  title,
  description = site.description,
  path,
  noIndex,
  image,
}: PageMeta): Metadata {
  const ogTitle = title ?? site.shortName;
  const ogImage = image ?? { url: "/opengraph-image.png", width: 1200, height: 630, alt: site.shortName };
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: site.shortName,
      locale: site.locale,
      title: ogTitle,
      description,
      // Repeated here because a page's openGraph object replaces the root one, file images included
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [image ? image.url : "/twitter-image.png"],
    },
    robots: noIndex ? { index: false, follow: true } : undefined,
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    alternateName: site.shortName,
    url: site.url,
    logo: `${site.url}/brand/logo-sunny.png`,
    description: site.description,
    address: { "@type": "PostalAddress", addressCountry: site.address.country },
    ...(site.instagram ? { sameAs: [`https://www.instagram.com/${site.instagram}`] } : {}),
  };
}
