import { brands } from "./brands";
import { projects } from "./home";

/*
 * Enquiry form options. The values travel in the link (?enquiry=partnership&about=manos), so the
 * "Got one?" and brand page buttons open the form with the right choices already made.
 */
export const enquiryTypes = [
  { value: "partnership", label: "Partnership" },
  { value: "collaboration", label: "Collaboration" },
  { value: "careers", label: "Careers" },
  { value: "location", label: "A location for a project" },
  { value: "other", label: "Something else" },
] as const;

export type EnquiryType = (typeof enquiryTypes)[number]["value"];

export const enquiryTopics = [
  { value: "group", label: "The Feelgood Company" },
  ...brands.map((brand) => ({ value: brand.slug, label: brand.name })),
  ...projects.items.map((project) => ({ value: project.id, label: project.name })),
];

export const contact = {
  /* Brochure 2026 p23, Contact (only brochure wording, client meeting 22 Dec 2026) */
  title: "Contact",
  lead: "For business enquiries, partnerships, collaborations and media enquiries, please contact:",
  description:
    "Contact The Feelgood Company about partnerships, collaborations, careers or a location for one of our projects in development.",
  maxFileMb: 5,
  fileTypes: ".pdf,.doc,.docx",
};
