/*
 * About page copy. Wording from The Feelgood Company Sourcebook v1.0 (06–08).
 * Senior team details follow the Group Brochure (December 2026), p6, as the client asked on 13 Dec 2026.
 */

export type Person = {
  name: string;
  role: string;
  bio: string[];
  /* Path under /public/team once photography arrives. Initials show until then. */
  photo?: string;
};

/* Brochure p6 layout: portrait, name, title, years of experience, expertise and education */
export type Founder = {
  name: string;
  role: string;
  years: number;
  photo: string;
  expertise: string[];
  education: string[];
};

export const about = {
  title: "Meet the Feelgood team",
  description:
    "The Feelgood Company brings together specialists across concept development, operations, culinary execution, customer experience, marketing and corporate development.",

  team: {
    title: "Our team",
    seniorTitle: "Senior team",
    /* Brochure p6, Senior team: Founders */
    founders: [
      {
        name: "Ahmed Albalooshi",
        role: "Managing Partner",
        years: 20,
        photo: "/images/team/ahmed-albalooshi.jpg",
        expertise: [
          "Brand strategy & concept development",
          "Culinary & creative direction",
          "Business scaling & development",
          "Mergers, acquisitions and capital raising",
        ],
        education: [
          "American University of Beirut · B.B.A. Finance (2005)",
          "IE Business School · M.Sc. in Finance (2008)",
          "Le Cordon Bleu · Cuisine Diploma (2016)",
        ],
      },
      {
        name: "Pavlos Babiolakis",
        role: "Managing Partner",
        years: 15,
        photo: "/images/team/pavlos-babiolakis.jpg",
        expertise: [
          "Brand strategy & concept development",
          "Business strategy & commercial development",
          "Hospitality & retail operations",
          "Consumer behavior & customer experience",
          "Organizational leadership & culture",
        ],
        education: ["Cardiff University · B.Sc. Business Management (2011)"],
      },
    ] satisfies Founder[],
    specialistsTitle: "Specialist team",
    specialists: [
      {
        name: "Farrah",
        role: "Marketing",
        bio: [
          "Farrah supports the marketing and communications side of the business, helping translate hospitality concepts into clear, engaging messages and customer-facing campaigns.",
          "Her area of focus includes brand communications, content, marketing coordination and promotional activities.",
        ],
      },
      {
        name: "Amando Lazaro",
        role: "Back-of-house specialist",
        bio: [
          "Amando specialises in culinary execution, recipe development, food costing and back-of-house training.",
          "He supports kitchen teams in translating menus into consistent, practical production systems, with a focus on quality, efficiency and operational readiness.",
        ],
      },
      {
        name: "Ivy Batino",
        role: "Front-of-house specialist",
        bio: [
          "Ivy brings experience in project coordination, staffing, administration and front-of-house operations.",
          "Her focus includes service readiness, team coordination, guest-facing operations and the practical organisation required to deliver a consistent customer experience.",
        ],
      },
      {
        name: "John",
        role: "Bar specialist",
        bio: [
          "John supports beverage execution, bar menu development and practical bar training.",
          "His role focuses on beverage preparation, consistency, presentation and developing the skills and systems needed for effective bar operations.",
        ],
      },
      {
        name: "Khalid",
        role: "Corporate development",
        bio: [
          "Khalid supports the corporate development and strategic growth side of The Feelgood Company.",
          "His focus includes commercial planning, business development, partnership opportunities and supporting the wider growth and development of the business.",
        ],
      },
    ] satisfies Person[],
  },

  whoWeWorkWith: {
    title: "Who we work with",
    intro: [
      "The Feelgood Company works with businesses and individuals across the hospitality ecosystem.",
      "These may include:",
    ],
    clients: [
      "Entrepreneurs developing their first concept",
      "Established restaurant and café operators",
      "Hospitality groups",
      "Investors",
      "Clubs",
      "Lifestyle destinations",
      "Businesses looking to reposition or improve their existing offering",
    ],
    outro: [
      "We can support a complete development journey or provide specialist expertise for a specific challenge.",
      "Our involvement is shaped by the needs of each project.",
    ],
  },
};

/* Brochure p5 team photograph in its original colours (no grading, Salwa 13 Dec 2026). */
export const aboutPhoto = {
  src: "/images/about/team.jpg",
  alt: "The Feelgood Company team together in one of the group’s restaurants",
  width: 1024,
  height: 768,
};
