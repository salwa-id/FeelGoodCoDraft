/**
 * Site-wide settings. Wording comes from The Feelgood Company Sourcebook v1.0.
 * Page copy lives next to its section in src/content/<page>.ts as sections are built.
 */

export const site = {
  name: "The Feelgood Company",
  shortName: "The Feelgood Co.",
  /* TODO(client): confirm the production domain. Taken from the brochure email address. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://thefeelgood.co",
  locale: "en_BH",
  /* Sourcebook, 01. Who We Are */
  description:
    "The Feelgood Company is a Bahrain-based hospitality and management consulting group focused on creating, operating and growing distinctive food, beverage and lifestyle concepts.",
  /* Sourcebook, Our philosophy */
  tagline: "We combine the creativity of hospitality with the discipline of business.",
  /* Brochure 2026 (15 Dec edition), Contact: for business enquiries, partnerships, collaborations and media */
  contactEmail: "team@thefeelgood.co",
  /* TODO(client): Instagram handle. The footer hides the link while this is empty. */
  instagram: "",
  address: { country: "BH", countryName: "Bahrain" },
} as const;

import { brands } from "./brands";

export type NavItem = { label: string; href: string; children?: NavItem[] };

/* Jakob's law: logo top-left goes home, primary links top-right, same links in the footer.
   Brands opens a short list of the brand pages (client team, 15 Dec 2026). */
export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  {
    label: "Brands",
    href: "/brands",
    children: brands.map((b) => ({ label: b.name, href: `/brands/${b.slug}` })),
  },
  { label: "Awards", href: "/awards" },
  { label: "Contact", href: "/contact" },
];

export const legalNav: NavItem[] = [{ label: "Privacy policy", href: "/privacy" }];
