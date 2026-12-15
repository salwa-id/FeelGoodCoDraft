/*
 * Home page copy. Since the client meeting (13 Dec 2026) the running order and wording follow
 * the Group Brochure (December 2026), with the Sourcebook v1.0 filling gaps the brochure leaves.
 */

export const hero = {
  /* Scene 2. Salwa's wording (13 Dec 2026), from Sourcebook 01. Who We Are */
  intro:
    "The Feelgood Company is a Bahrain-based hospitality and management consulting group. We create, operate and grow distinctive food, beverage and lifestyle concepts.",
  /* Scene 3. Salwa's wording (13 Dec 2026), from brochure p4 */
  philosophy: {
    title: "Our philosophy",
    body: [
      "The creativity of hospitality, with the discipline of business.",
      "Experiences that feel good for customers and make commercial sense for the business behind them.",
    ],
  },
} as const;

/* Brochure p3, Who we are: Company snapshot. Figures supplied by the client. */
export type Stat = { value: number; suffix?: string; from?: number; label: string };

export const whoWeAre = {
  title: "Who we are",
  /* Brochure p3 statement, then Sourcebook 01. Who We Are, as in the mockup */
  body: [
    "An integrated hospitality group: owner and developer of brands, provider of bespoke hospitality solutions and outsourced management services.",
    "We bring together creative thinking, commercial understanding and hands-on operational expertise to help hospitality businesses move from an initial idea to a successful, sustainable operation.",
    "Whether we are developing a new concept, improving an existing business or bringing a temporary activation to life, our approach remains practical, collaborative and focused on execution.",
  ],
  more: { label: "More about us", href: "/about" },
  stats: [
    { value: 2024, from: 2000, label: "Year of re-organisation" },
    { value: 20, suffix: "+", label: "Years of founders’ market experience" },
    { value: 4, label: "Hospitality brands in our portfolio" },
    { value: 3, label: "New F&B concepts under development" },
    { value: 15, suffix: "+", label: "Awards received for our brands" },
  ] satisfies Stat[],
  recognition: {
    title: "Frequent recognition by industry and media publications",
    logos: [
      { name: "Bahrain Confidential", src: "/images/press/bahrain-confidential.png", width: 310, height: 89 },
      { name: "50 Best", src: "/images/press/50-best.png", width: 98, height: 95 },
      { name: "fact", src: "/images/press/fact.png", width: 242, height: 94 },
      { name: "Condé Nast Traveler", src: "/images/press/conde-nast-traveler.png", width: 283, height: 93 },
    ],
  },
};

/* Brochure p4, Our philosophy. Venn descriptions from Sourcebook, How we work (four principles). */
export const philosophy = {
  kicker: "Our philosophy",
  title: "Built to be felt",
  ethos: {
    title: "Our ethos",
    body: [
      "We believe that great hospitality is about more than good food or attractive spaces.",
      "It is about creating experiences that feel good for customers and make commercial sense for the businesses behind them.",
    ],
  },
  approach: {
    title: "Our approach",
    body: [
      "We combine the creativity of hospitality with the discipline of business.",
      "Whether we are developing a new concept, improving an existing business or bringing a temporary activation to life.",
    ],
  },
  /* Order matters: three circles, then the overlap in the middle. */
  venn: [
    {
      id: "creative",
      title: "Creative thinkers",
      body: "We believe strong concepts need originality, personality and a clear understanding of the customer.",
    },
    {
      id: "execution",
      title: "Hands-on execution",
      body: "We believe good ideas are only valuable when they can be implemented effectively.",
    },
    {
      id: "commercial",
      title: "Commercial understanding",
      body: "Every recommendation must consider operational feasibility, cost, profitability and long-term sustainability.",
    },
    {
      id: "holistic",
      title: "Holistic approach",
      body: "We bring together creative thinking, commercial understanding and hands-on operational expertise to help hospitality businesses move from an initial idea to a successful, sustainable operation.",
    },
  ],
};

/* Brochure p8, What we do: Three business verticals */
export const whatWeDo = {
  kicker: "What we do",
  title: "Three business verticals",
  verticals: [
    {
      title: "Brand ownership & development",
      body: "We create, own, license and develop hospitality brands, shaping their identity, guest experience and commercial model.",
      bar: "bg-terracotta",
    },
    {
      title: "Bespoke hospitality solutions",
      body: "We provide tailored advisory and implementation support to F&B owners, investors and operators, adapting our approach to each client’s needs.",
      bar: "bg-sunny",
    },
    {
      title: "Outsourced management services",
      body: "We manage selected business functions and operational activities on behalf of clients under tailored management agreements.",
      bar: "bg-green",
    },
  ],
};

/* Brochure p10, Projects in development. The layout handles one to five projects. */
export type Project = { id: string; name: string; body: string; image: string; imageAlt: string };

export const projects = {
  kicker: "Brand ownership & development",
  title: "Projects in development",
  status: "Currently seeking location in Bahrain",
  /* Built from the brochure's status line; no new facts */
  lead: "New concepts from the group, each looking for the right home in Bahrain. If you have a site in mind, we would like to hear about it.",
  cta: "Got one?",
  items: [
    {
      id: "umbrella",
      name: "Project Umbrella",
      body: "A Mediterranean upper casual dining concept inspired by fresh ingredients, generous hospitality and a shared table.",
      image: "/images/projects/umbrella.jpg",
      imageAlt: "A table of Mediterranean sharing plates seen from above",
    },
    {
      id: "wisdom",
      name: "Project Wisdom",
      body: "A casual, guilt-free food concept combining balanced nutrition, convenience and enjoyable everyday meals.",
      image: "/images/projects/wisdom.jpg",
      imageAlt: "A colourful grain bowl topped with sliced steak and fresh greens",
    },
    {
      id: "speed",
      name: "Project Speed",
      body: "A Chinese-American takeaway concept focused on familiar dishes, convenience and much-loved efficient service.",
      image: "/images/projects/speed.jpg",
      imageAlt: "Open takeaway boxes of noodles and stir-fry with chopsticks",
    },
  ] satisfies Project[],
};

/* Brochure p11, Bespoke hospitality solutions: Competency across the lifecycle */
export const lifecycle = {
  kicker: "Bespoke hospitality solutions",
  title: "Competency across the lifecycle",
  stages: [
    { title: "Concept & brand ideation", items: ["Concept ideation & development", "Branding"] },
    {
      title: "Fit-out & operational setup",
      items: ["Fit-out design & support", "Operations mapping, development & implementation"],
    },
    {
      title: "Team & customer experience",
      items: ["Human resources sourcing & development", "Culture & customer experience"],
    },
    {
      title: "Operations & growth",
      items: [
        "Pre-launch operational support",
        "Day to day concept management",
        "Post-launch support & development",
      ],
    },
  ],
};

/* Brochure p12, Outsourced management services: Areas of focus */
export const focus = {
  kicker: "Outsourced management services",
  title: "Support tailored for each business",
  label: "Areas of focus",
  areas: [
    {
      title: "People",
      body: "Recruitment coordination, onboarding, training and people administration, according to the agreed mandate.",
    },
    {
      title: "Finance and accounting",
      body: "Accounting support, budgeting, management reporting and financial controls, with responsibilities agreed with the client.",
    },
    {
      title: "Marketing and communications",
      body: "Brand planning, campaign coordination, content and communications support aligned with the concept.",
    },
    {
      title: "Operations",
      body: "Operating procedures, service standards, supplier coordination and performance reviews within the contracted scope.",
    },
  ],
};

/* Sourcebook, 09. Our Vision and 10. The Feelgood Philosophy (end of Home, as in the mockup) */
export const vision = {
  title: "Our vision",
  body: [
    "Our ambition is to develop, support and grow hospitality businesses that combine memorable experiences with strong operational and commercial foundations.",
    "We want to be recognised as a trusted partner for hospitality entrepreneurs, operators and investors who value both creative thinking and practical execution.",
    "By combining our experience across brands, operations, food and beverage, marketing and corporate development, we aim to create businesses that customers enjoy and teams are proud to operate.",
  ],
};

export const feelgoodPhilosophy = {
  title: "The Feelgood philosophy",
  intro: "We believe the best hospitality businesses bring together three things:",
  points: [
    {
      term: "A compelling idea.",
      body: "A concept that has a reason to exist and gives people a reason to visit.",
    },
    {
      term: "Great execution.",
      body: "The people, products, systems and service standards that make the experience work.",
    },
    {
      term: "A sustainable business.",
      body: "The commercial discipline required to operate, adapt and grow.",
    },
  ],
  outro: [
    "When these elements work together, good concepts become great businesses.",
    "That is what The Feelgood Company is here to help create.",
  ],
};
