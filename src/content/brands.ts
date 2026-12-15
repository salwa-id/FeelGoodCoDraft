/*
 * Portfolio brands. Copy from the Group Brochure (December 2026) case studies, p15–21.
 * Photos are taken from the brochure. TODO(client): supply full-resolution originals.
 *
 * Links: each brand page has its own website, reservations, partnerships and collaborations link.
 * TODO(client): website and reservation addresses. Until they arrive the buttons point to "#"
 * (placeholders, as agreed with Salwa on 10 Dec 2026).
 * Partnerships and collaborations open the enquiry form with the brand already chosen.
 */

export type BrandPhoto = { src: string; alt: string; width: number; height: number };

export type Brand = {
  slug: string;
  name: string;
  tagline: string;
  /* One or two lines for the home page portfolio */
  summary: string;
  overview: string[];
  role: string[];
  cover: BrandPhoto; // portrait, used in the home portfolio strip
  hero: BrandPhoto; // wide, top of the brand page
  gallery: BrandPhoto[];
  /* Muted background loop for the brand page hero. TODO(client): video files (MP4, ~10s, no sound) */
  video?: string;
  website?: string;
  reservations?: string;
};

export const brandsSection = {
  kicker: "Brand ownership & development",
  title: "Portfolio brands",
};

export const brands: Brand[] = [
  {
    slug: "ramenara",
    name: "Ramenara",
    tagline: "Ramen & beyond",
    summary:
      "A cult favourite in Bahrain’s dining scene, bringing a creative take on ramen and Asian-influenced cuisine.",
    overview: [
      "A cult favorite in Bahrain’s dining scene, Ramenara brings a creative take on ramen and Asian-influenced cuisine. Known for bold flavors, rich broths, house-made noodles and flavor-packed small plates, the concept blends familiar favorites with modern creativity, with each dish drawing inspiration from the founders’ culinary journey and love for food.",
      "Rooted in Ramenara’s feelgood ethos.",
    ],
    role: [
      "TFG Co. owns and developed the Ramenara IP, licensing it to Ramenara WLL, the operating company. TFG Co. is the brand, marketing and innovation engine, guiding the concept’s identity and ongoing development.",
      "TFG Co. further provides outsourced management services to Ramenara in the areas of people, marketing & communication, and operations.",
    ],
    cover: {
      src: "/images/brands/ramenara-cover.jpg",
      alt: "A bowl of ramen with noodles, greens and chilli on a wooden table",
      width: 698,
      height: 1019,
    },
    hero: {
      src: "/images/brands/ramenara-hero.jpg",
      alt: "Chefs at work behind the candlelit counter of the Ramenara open kitchen",
      width: 1651,
      height: 1239,
    },
    gallery: [
      {
        src: "/images/brands/ramenara-1.jpg",
        alt: "Warm wooden booths in the Ramenara dining room",
        width: 512,
        height: 768,
      },
      {
        src: "/images/brands/ramenara-2.jpg",
        alt: "Small plates and bowls shared across a candlelit table",
        width: 512,
        height: 768,
      },
    ],
  },
  {
    slug: "florencia",
    name: "Florencia",
    tagline: "Artisanal gelato",
    summary:
      "A Bahrain-based artisanal ice cream concept built around handmade products and distinctive flavours.",
    overview: [
      "Florencia is a Bahrain-based artisanal ice cream concept built around handmade products and distinctive flavors. Its founder’s approach combines natural, quality ingredients with a personal connection to the craft.",
      "The business spans retail outlets and other sales channels, with opportunities to strengthen brand consistency and commercial performance.",
    ],
    role: [
      "TFG Co. provides management consulting services to Florencia, supporting business planning, financial analysis and outlet performance improvement. This includes guidance on brand evolution, helping refine the brand’s positioning and customer experience while preserving its identity.",
    ],
    cover: {
      src: "/images/brands/florencia-cover.jpg",
      alt: "A smiling guest tasting a cup of Florencia gelato",
      width: 512,
      height: 768,
    },
    hero: {
      src: "/images/brands/florencia-hero.jpg",
      alt: "Florencia gelato cups being enjoyed",
      width: 1024,
      height: 768,
    },
    gallery: [
      {
        src: "/images/brands/florencia-1.jpg",
        alt: "A turquoise Florencia cup of gelato topped with a wafer",
        width: 512,
        height: 768,
      },
      {
        src: "/images/brands/florencia-2.jpg",
        alt: "Three cups of berry gelato with fresh raspberries and blackberries",
        width: 614,
        height: 679,
      },
    ],
  },
  {
    slug: "manos",
    name: "Manos",
    tagline: "A family bistro since 2003",
    summary:
      "Greek and Mediterranean hospitality in a relaxed family-bistro setting, welcoming guests since 2003.",
    overview: [
      "Founded by Mano and Rena Babiolakis in Bahrain, Manos brings Greek and Mediterranean hospitality to a relaxed family-bistro setting. Its story reflects family recipes and a tradition of welcoming guests with warmth.",
      "The offering combines Mediterranean dishes, steaks and food made for sharing, with a focus on generous hospitality and a sense of belonging.",
      "TFG Co.’s Managing Partner, Pavlos Babiolakis, took over the business in 2020.",
    ],
    role: [
      "Manos forms part of the founders’ hospitality experience. TFG Co. contributes as a brand-development and innovation engine, drawing on that experience to inform concept direction and the guest offering.",
    ],
    cover: {
      src: "/images/brands/manos-cover.jpg",
      alt: "Sharing plates of steak, fries and Mediterranean dishes on a Manos table",
      width: 512,
      height: 768,
    },
    hero: {
      src: "/images/brands/manos-hero.jpg",
      alt: "The Manos dining room under woven lamps, beside a spread of dishes",
      width: 1024,
      height: 768,
    },
    gallery: [
      {
        src: "/images/brands/manos-1.jpg",
        alt: "Set tables under woven pendant lamps in the Manos dining room",
        width: 512,
        height: 768,
      },
      {
        src: "/images/brands/manos-2.jpg",
        alt: "Grilled fish, lamb chops and fries served on Manos plates",
        width: 785,
        height: 852,
      },
    ],
  },
  {
    slug: "zimari",
    name: "Zimari",
    tagline: "Greek baking, rooted in family",
    summary:
      "A Greek bakery inspired by three generations of family recipes and the Manos family’s culinary heritage.",
    overview: [
      "Zimari, meaning “dough” in Greek, is a Greek bakery concept in Bahrain inspired by three generations of family recipes and the Manos family’s culinary heritage.",
      "The concept offers a selection of traditional Greek sweet and savory baked goods, bringing the flavors and warmth of Greek home baking to the local market.",
    ],
    role: [
      "TFG Co. serves as the brand’s development and innovation engine. The focus connects the concept’s family heritage with its evolving identity and customer experience.",
    ],
    cover: {
      src: "/images/brands/zimari-cover.jpg",
      alt: "Breakfast plates of eggs, salad and bread at Zimari",
      width: 512,
      height: 768,
    },
    hero: {
      src: "/images/brands/zimari-hero.jpg",
      alt: "The Zimari bakery counter beside a table of breakfast plates",
      width: 1024,
      height: 768,
    },
    gallery: [
      {
        src: "/images/brands/zimari-1.jpg",
        alt: "Shelves of baked goods and plants behind the Zimari counter",
        width: 512,
        height: 768,
      },
      {
        src: "/images/brands/zimari-2.jpg",
        alt: "Savoury pastries topped with cream cheese and salmon roses",
        width: 791,
        height: 798,
      },
    ],
  },
];

export function getBrand(slug: string) {
  return brands.find((brand) => brand.slug === slug);
}
