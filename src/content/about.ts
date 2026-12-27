/*
 * About page copy. Wording from The Feelgood Company Sourcebook v1.0 (06–08).
 * Senior team details follow the Group Brochure (December 2026), p6, as the client asked on 13 Dec 2026.
 */

export type Specialist = {
  name: string;
  role: string;
  photo: string;
  expertise: string[];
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
  /* Brochure pages 5 to 7 are headed "Team"; the page title is "The Feelgood Team" (Salwa,
     27 Dec 2026).
     The description is for search engines and link previews only. */
  kicker: "The Feelgood Company",
  title: "The Feelgood Team",
  description:
    "The founders and specialists of The Feelgood Company, a Bahrain hospitality group: owner & developer of brands, provider of bespoke hospitality solutions and outsourced management services.",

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
       portraits. The Sourcebook bios were removed (only brochure wording, 22 Dec 2026). */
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
          },
          {
            name: "Farrah Alsayed",
            role: "Brand development",
            photo: "/images/team/farrah-alsayed.jpg",
            expertise: ["Brand communications", "Content creation", "Marketing coordination"],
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
          },
          {
            name: "John Carlo Sta. Ana",
            role: "Beverages",
            photo: "/images/team/john-carlo-sta-ana.jpg",
            expertise: ["Beverage execution", "Bar training", "Supply sourcing & management"],
          },
        ],
      },
    ] satisfies { title: string; people: Specialist[] }[],
  },
};

/* Brochure p5 team photograph in its original colours (no grading, Salwa 13 Dec 2026). */
export const aboutPhoto = {
  src: "/images/about/team.jpg",
  alt: "The Feelgood Company team together in one of the group’s restaurants",
  width: 1024,
  height: 768,
};
