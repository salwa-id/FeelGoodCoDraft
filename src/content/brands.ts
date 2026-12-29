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
  /* The first sentence of the brochure case study, for the home page portfolio */
  summary: string;
  overview: string[];
  role: string[];
  cover: BrandPhoto; // portrait: the brand page photo stack, and the portfolio strip unless `strip` is set
  strip?: BrandPhoto; // the photo in the brand portfolio strip (home and services), when it differs
  hero: BrandPhoto; // wide, top of the brand page
  gallery: BrandPhoto[];
  /* Muted background loop for the brand page hero. TODO(client): video files (MP4, ~10s, no sound) */
  video?: string;
  website?: string;
  reservations?: string;
  /* Instagram username, without the @ (client meeting, 22 Dec 2026). Found on press listings,
     not yet confirmed by the client. TODO(client): confirm, and Zimari's. */
  instagram?: string;
};

export const brandsSection = {
  kicker: "Brand development & partnerships",
  title: "Our brand portfolio & strategic partnerships",
};

export const brands: Brand[] = [
  {
    slug: "ramenara",
    name: "Ramenara",
    instagram: "ramenara_official",
    tagline: "Ramen & beyond",
    summary:
      "A cult favorite in Bahrain’s dining scene, Ramenara brings a creative take on ramen and Asian-influenced cuisine.",
    overview: [
      "A cult favorite in Bahrain’s dining scene, Ramenara brings a creative take on ramen and Asian-influenced cuisine. Known for bold flavors, rich broths, house-made noodles and flavor-packed small plates, the concept blends familiar favorites with modern creativity, with each dish drawing inspiration from the founders’ culinary journey and love for food.",
      "Rooted in Ramenara’s feelgood ethos.",
    ],
    role: [
      "The Feelgood Company created and developed the Ramenara brand, owns its intellectual property and licenses it to Ramenara WLL, the operating company.",
      "As the driving force behind the brand, The Feelgood Company leads its creative and culinary direction, brand development, marketing, innovation and strategic growth, while providing ongoing management support across people and operations.",
    ],
    /* Salwa, 29 Dec 2026: this photo in the brand portfolio on home and services */
    strip: {
      src: "/images/brands/ramenara-table-hd.jpg",
      alt: "Ramenara small plates and bowls shared across a candlelit table",
      width: 1920,
      height: 1080,
    },
    cover: {
      src: "/images/brands/ramenara-cover.jpg",
      alt: "A bowl of ramen with noodles, greens and chilli on a wooden table",
      width: 698,
      height: 1019,
    },
    hero: {
      src: "/images/brands/ramenara-hero-hd.jpg",
      alt: "Chefs at work behind the candlelit counter of the Ramenara open kitchen",
      width: 1920,
      height: 1080,
    },
    gallery: [
      {
        src: "/images/brands/ramenara-1.jpg",
        alt: "Warm wooden booths in the Ramenara dining room",
        width: 512,
        height: 768,
      },
      {
        src: "/images/brands/ramenara-2-hd.jpg",
        alt: "Small plates and bowls shared across a candlelit table",
        width: 1920,
        height: 1080,
      },
      {
        src: "/images/brands/ramenara-3-hd.jpg",
        alt: "Wooden tables and green chairs under pendant lamps in the dining room",
        width: 1080,
        height: 1920,
      },
    ],
  },
  {
    slug: "florencia",
    name: "Florencia",
    instagram: "florenciaicecreambh",
    tagline: "Artisanal gelato",
    summary:
      "Florencia is a Bahrain-based artisanal gelato brand built around handcrafted products, distinctive flavours and a passion for the craft.",
    overview: [
      "Florencia is a Bahrain-based artisanal gelato brand built around handcrafted products, distinctive flavours and a passion for the craft. Its founder combines quality natural ingredients with creativity and a deeply personal approach to gelato making.",
      "Through its retail presence and multiple sales channels, Florencia brings its distinctive approach to artisanal gelato to a growing audience.",
    ],
    role: [
      "The Feelgood Company works closely with Florencia as a strategic development partner, providing management consulting and ongoing business advisory services.",
      "Our involvement spans business planning, financial analysis, operational improvement, brand positioning and creative development, with a focus on strengthening the business, enhancing the customer experience and supporting sustainable commercial growth while preserving the founder’s vision and the brand’s distinctive identity.",
    ],
    cover: {
      src: "/images/brands/florencia-cover-hd.jpg",
      alt: "A smiling guest tasting a cup of Florencia gelato",
      width: 720,
      height: 1080,
    },
    hero: {
      src: "/images/brands/florencia-hero-hd.jpg",
      alt: "A smiling guest tasting a cup of Florencia gelato",
      width: 1920,
      height: 1080,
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
      {
        src: "/images/brands/florencia-3-hd.jpg",
        alt: "Two hands holding a Florencia gelato cone topped with a wafer",
        width: 1080,
        height: 1920,
      },
      {
        src: "/images/brands/florencia-4-hd.jpg",
        alt: "A hand holding a cone of chocolate and coffee gelato",
        width: 1920,
        height: 1080,
      },
    ],
  },
  {
    slug: "manos",
    name: "Manos",
    instagram: "manos.bh",
    tagline: "A family bistro since 2003",
    summary:
      "Founded by Manos and Rena Babiolakis in Bahrain in 2003, Manos brings Greek and Mediterranean hospitality to a relaxed family bistro setting.",
    overview: [
      "Founded by Manos and Rena Babiolakis in Bahrain in 2003, Manos brings Greek and Mediterranean hospitality to a relaxed family bistro setting, inspired by family recipes and a longstanding tradition of bringing people together around the table.",
      "Its offering combines Mediterranean dishes, steaks and food made for sharing, with an emphasis on generous hospitality and a genuine sense of belonging.",
      "In 2020, Pavlos Babiolakis, Managing Partner of The Feelgood Company, took over the family business, carrying its legacy forward.",
    ],
    role: [
      "Manos represents part of the founding partners’ hospitality heritage and operational experience.",
      "The Feelgood Company supports the continued evolution of the brand through creative direction, concept development and innovation, building on its established identity while shaping its future guest experience and culinary offering.",
    ],
    cover: {
      src: "/images/brands/manos-cover-hd.jpg",
      alt: "A table of Manos salads, grilled dishes and fresh bread seen from above",
      width: 1080,
      height: 1620,
    },
    hero: {
      src: "/images/brands/manos-hero-hd.jpg",
      alt: "A spread of Manos dishes with steak, beans, dips and salads seen from above",
      width: 1920,
      height: 1080,
    },
    gallery: [
      {
        src: "/images/brands/manos-1-hd.jpg",
        alt: "Set tables under woven pendant lamps in the Manos dining room",
        width: 1920,
        height: 1080,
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
      "Zimari, meaning ‘dough’ in Greek, is a Greek bakery concept in Bahrain inspired by three generations of family recipes and the Manos family’s culinary heritage.",
    overview: [
      "Zimari, meaning ‘dough’ in Greek, is a Greek bakery concept in Bahrain inspired by three generations of family recipes and the Manos family’s culinary heritage.",
      "Offering a selection of traditional Greek sweet and savoury baked goods, Zimari brings the authentic flavours, traditions and warmth of Greek home baking to Bahrain.",
    ],
    role: [
      "The Feelgood Company supports the development and creative direction of Zimari, translating generations of family recipes and culinary traditions into a contemporary bakery brand.",
      "Its role focuses on shaping the brand’s identity, developing its product offering and evolving the customer experience, while preserving the authenticity of its Greek heritage.",
    ],
    cover: {
      src: "/images/brands/zimari-cover-hd.jpg",
      alt: "Breakfast plates of eggs, salad and bread at Zimari",
      width: 1080,
      height: 1620,
    },
    hero: {
      src: "/images/brands/zimari-hero-hd.jpg",
      alt: "The Zimari bakery counter with its chalkboard menu, shelves and flowers",
      width: 1920,
      height: 1080,
    },
    gallery: [
      {
        src: "/images/brands/zimari-1-hd.jpg",
        alt: "Shelves of baked goods and plants behind the Zimari counter",
        width: 1920,
        height: 1080,
      },
      {
        src: "/images/brands/zimari-2-hd.jpg",
        alt: "Boxes of savoury canapés and small filled buns",
        width: 1920,
        height: 1080,
      },
    ],
  },
];

export function getBrand(slug: string) {
  return brands.find((brand) => brand.slug === slug);
}
