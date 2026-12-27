/*
 * Awards and recognition, shown as a blog-style list on /awards.
 * A CMS will feed this later; until then entries live here, newest first.
 *
 * TODO(client): the brochure mentions 15+ awards but does not list them. The entries below are
 * layout placeholders (placeholder: true). While any placeholder is listed the page asks search
 * engines not to index it, and each card says "Placeholder" so nothing reads as a real award.
 */

export type Award = {
  slug: string;
  title: string;
  brand: string; // brand slug, or "group"
  publication: string;
  date: string; // ISO date
  excerpt: string;
  image?: { src: string; alt: string };
  link?: string;
  placeholder?: boolean;
};

export const awardsPage = {
  title: "Awards and recognition",
  lead: "Recognition received by our brands from industry and media publications.",
  description: "Awards and recognition received by The Feelgood Company’s hospitality brands in Bahrain.",
};

export const awards: Award[] = [
  {
    slug: "placeholder-1",
    title: "Award title",
    brand: "ramenara",
    publication: "Publication name",
    date: "2026-11-01",
    excerpt: "A short note on the award, the category and what it recognised. Supplied by the client.",
    image: { src: "/images/brands/ramenara-cover.jpg", alt: "" },
    placeholder: true,
  },
  {
    slug: "placeholder-2",
    title: "Award title",
    brand: "manos",
    publication: "Publication name",
    date: "2026-06-01",
    excerpt: "A short note on the award, the category and what it recognised. Supplied by the client.",
    image: { src: "/images/brands/manos-cover-hd.jpg", alt: "" },
    placeholder: true,
  },
  {
    slug: "placeholder-3",
    title: "Award title",
    brand: "florencia",
    publication: "Publication name",
    date: "2026-02-01",
    excerpt: "A short note on the award, the category and what it recognised. Supplied by the client.",
    image: { src: "/images/brands/florencia-cover-hd.jpg", alt: "" },
    placeholder: true,
  },
  {
    slug: "placeholder-4",
    title: "Award title",
    brand: "zimari",
    publication: "Publication name",
    date: "2025-10-01",
    excerpt: "A short note on the award, the category and what it recognised. Supplied by the client.",
    image: { src: "/images/brands/zimari-cover-hd.jpg", alt: "" },
    placeholder: true,
  },
];

export const hasPlaceholderAwards = awards.some((award) => award.placeholder);
