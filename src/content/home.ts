/*
 * Home page copy. Since the client meeting (13 Dec 2026) the running order and wording follow
 * the Group Brochure (December 2026), with the Sourcebook v1.0 filling gaps the brochure leaves.
 */

export const hero = {
  /* Scene 1: the restaurant photos crossfade behind the logo (Salwa, 22 Dec 2026).
     TODO(client): full-resolution originals; Manos and Zimari are two photos side by side. */
  slides: [
    "/images/brands/ramenara-hero-hd.jpg",
    "/images/brands/manos-hero-hd.jpg",
    "/images/brands/zimari-hero-hd.jpg",
    "/images/brands/florencia-hero-hd.jpg",
  ],
  /* Under the logo (client meeting, 22 Dec 2026). Brochure 2026 p3, Who we are: Company snapshot */
  intro:
    "An integrated hospitality group: owner & developer of brands, provider of bespoke hospitality solutions and outsourced management services.",
  /* Scene 2, exactly as the client designed it (29 Dec 2026). The body is the brochure's
     ethos (15 Dec edition p4) in the client's line breaks. The label is spelled correctly here;
     the client's picture read "Our philospHy". The title's last word is set in italic. */
  philosophy: {
    label: "Our philosophy",
    title: { start: "It’s how you make people", emphasis: "feel" },
    body: [
      "We believe great hospitality goes beyond good food & beautifully designed spaces.",
      "It is about how an experience makes people feel,",
      "what they remember & why they return.",
    ],
    cta: { label: "Explore our brands", href: "#brands" },
  },
} as const;

/* Brochure 2026 (Dec 15 edition) p3, Who we are: Company snapshot. Figures supplied by the client. */
export type Stat = { value: number; suffix?: string; from?: number; label: string };

export const whoWeAre = {
  kicker: "Company snapshot",
  title: "Who we are",
  /* The brochure's snapshot statement now sits in the hero, under the logo (22 Dec 2026). The
     Sourcebook paragraphs that were here are gone: only brochure wording (client, 22 Dec 2026). */
  more: { label: "More about us", href: "/about" },
  stats: [
    { value: 2024, from: 2000, label: "Year of re-organisation" },
    { value: 20, suffix: "+", label: "Years of founders’ market experience" },
    { value: 4, suffix: "+", label: "Portfolio F&B brands" },
    { value: 15, suffix: "+", label: "Awards across our brands" },
    { value: 3, suffix: "+", label: "New F&B concepts in development" },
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

/* Brochure p4, Our philosophy */
export const philosophy = {
  kicker: "Our philosophy",
  title: "Built to be felt",
  ethos: {
    title: "Our ethos",
    body: [
      "We believe great hospitality goes beyond good food and beautifully designed spaces. It is about how an experience makes people feel, what they remember and why they return.",
      "We believe that creating meaningful customer experiences and building commercially successful businesses should go hand in hand.",
    ],
  },
  approach: {
    title: "Our approach",
    body: [
      "We bring together creative thinking, commercial understanding and hands-on execution, drawing on our experience as both hospitality operators and business advisors.",
      "Whether we are creating a new concept, enhancing an existing business or bringing a temporary activation to life, we approach every project with the same balance of creativity, commercial discipline and operational practicality.",
    ],
  },
  /* Order matters: three circles, then the overlap in the middle. Labels from the brochure;
     the explanations are from the Sourcebook, brought back at Salwa's request (27 Dec 2026). */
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

/* Brochure p9, What we do: Three business verticals. Dash colours follow the brochure, with no
   Sunny or green on the green section (client meeting, 22 Dec 2026). */
export const whatWeDo = {
  kicker: "What we do",
  title: "Three business verticals",
  /* A call to action for the verticals (client meeting, 22 Dec 2026) */
  cta: { label: "Explore our services", href: "/services" },
  verticals: [
    {
      title: "Brand development & partnerships",
      body: "We create, own, license and develop hospitality brands, shaping their identity, guest experience and commercial model.",
      bar: "bg-terracotta",
      anchor: "brands",
    },
    {
      title: "Bespoke hospitality solutions",
      body: "We provide tailored advisory and implementation support to F&B owners, investors and operators, adapting our approach to each client’s needs.",
      bar: "bg-butter",
      anchor: "lifecycle",
    },
    {
      title: "Outsourced management services",
      body: "We manage selected business functions and operational activities on behalf of clients under tailored management agreements.",
      bar: "bg-sage",
      anchor: "focus",
    },
  ],
};

/* Brochure p11, Projects in development. The layout handles one to five projects. */
export type Project = { id: string; name: string; body: string; image: string; imageAlt: string };

export const projects = {
  kicker: "Brand development & partnerships",
  title: "Projects in development",
  /* One invitation under the projects (Salwa's wording, client meeting 22 Dec 2026) */
  cta: { question: "Interested in partnering?", label: "Contact us", href: "/contact?enquiry=partnership" },
  items: [
    {
      id: "umbrella",
      name: "Project Umbrella",
      body: "A Mediterranean upper casual dining concept inspired by fresh ingredients, generous hospitality and a shared table.",
      image: "/images/projects/umbrella-hd.jpg",
      imageAlt: "A table of Mediterranean sharing plates seen from above",
    },
    {
      id: "wisdom",
      name: "Project Wisdom",
      body: "A casual, guilt-free food concept combining balanced nutrition, convenience and enjoyable everyday meals.",
      image: "/images/projects/wisdom-hd.jpg",
      imageAlt: "A colourful grain bowl topped with sliced steak and fresh greens",
    },
    {
      id: "speed",
      name: "Project Speed",
      body: "A Chinese-American takeaway concept focused on familiar dishes, convenience and much-loved efficient service.",
      image: "/images/projects/speed-hd.jpg",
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
      title: "Team & experience",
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
  title: "Areas of focus",
  areas: [
    {
      title: "People",
      body: "Recruitment coordination, onboarding, training and people administration, according to the agreed mandate.",
    },
    {
      title: "Finance & accounting",
      body: "Accounting support, budgeting, management reporting and financial controls, with responsibilities agreed with the client.",
    },
    {
      title: "Marketing & communications",
      body: "Brand planning, campaign coordination, content and communications support aligned with the concept.",
    },
    {
      title: "Operations",
      body: "Operating procedures, service standards, supplier coordination and performance reviews within the contracted scope.",
    },
  ],
};
