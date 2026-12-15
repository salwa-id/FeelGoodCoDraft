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
  kicker: "Get in touch",
  title: "Work with us",
  lead: "Tell us a little about yourself and what you have in mind.",
  description:
    "Contact The Feelgood Company about partnerships, collaborations, careers or a location for one of our projects in development.",
  maxFileMb: 5,
  fileTypes: ".pdf,.doc,.docx",
};
