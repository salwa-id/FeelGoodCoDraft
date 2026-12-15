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
  /* TODO(client): public contact email. The brochure lists a founder's address; confirm which to publish. */
  contactEmail: "",
  /* TODO(client): Instagram handle. The footer hides the link while this is empty. */
  instagram: "",
  address: { country: "BH", countryName: "Bahrain" },
} as const;

export type NavItem = { label: string; href: string };

/* Jakob's law: logo top-left goes home, primary links top-right, same links in the footer. */
export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Awards", href: "/awards" },
  { label: "Contact", href: "/contact" },
];

export const legalNav: NavItem[] = [{ label: "Privacy policy", href: "/privacy" }];
