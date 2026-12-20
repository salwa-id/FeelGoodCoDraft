/*
 * About page copy. Wording from The Feelgood Company Sourcebook v1.0 (06–08).
 * Senior team details follow the Group Brochure (December 2026), p6, as the client asked on 13 Dec 2026.
 */

export type Specialist = {
  name: string;
  role: string;
  photo: string;
  expertise: string[];
  bio: string;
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
    seniorTitle: "Our founders",
    /* Brochure p6, Team: Our founders */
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
    /* Brochure 2026 (15 Dec edition) p7, Our specialists: names, titles, groups, expertise and
       portraits. The short bio under each comes from the Sourcebook, 06. Our team. */
    specialistsTitle: "Our specialists",
    specialistGroups: [
      {
        title: "Corporate",
        people: [
          {
            name: "Khalid Almoulani",
            role: "Corporate development",
            photo: "/images/team/khalid-almoulani.jpg",
            expertise: ["Finance & accounting", "Commercial planning", "Corporate development"],
            bio: "Khalid supports the corporate development and strategic growth side of The Feelgood Company.",
          },
          {
            name: "Farrah Alsayed",
            role: "Brand development",
            photo: "/images/team/farrah-alsayed.jpg",
            expertise: ["Brand communications", "Content creation", "Marketing coordination"],
            bio: "Farrah helps translate hospitality concepts into clear, engaging messages and customer-facing campaigns.",
          },
        ],
      },
      {
        title: "Operational",
        people: [
          {
            name: "Ivy Batino",
            role: "Front of house",
            photo: "/images/team/ivy-batino.jpg",
            expertise: [
              "Guest relations & loyalty",
              "Service staffing & training",
              "Hospitality administration",
            ],
            bio: "Ivy brings experience in project coordination, staffing, administration and front-of-house operations.",
          },
          {
            name: "Amando Lazaro",
            role: "Back of house",
            photo: "/images/team/amando-lazaro.jpg",
            expertise: [
              "Culinary execution",
              "Kitchen staff & training",
              "Menu engineering & costing",
              "Supply sourcing & management",
            ],
            bio: "Amando specialises in culinary execution, recipe development, food costing and back-of-house training.",
          },
          {
            name: "John Carlo Sta. Ana",
            role: "Beverages",
            photo: "/images/team/john-carlo-sta-ana.jpg",
            expertise: ["Beverage execution", "Bar training", "Supply sourcing & management"],
            bio: "John supports beverage execution, bar menu development and practical bar training.",
          },
        ],
      },
    ] satisfies { title: string; people: Specialist[] }[],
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
