import { FocusAreas } from "@/components/home/focus-areas";
import { Lifecycle } from "@/components/home/lifecycle";
import { Portfolio } from "@/components/home/portfolio";
import { Projects } from "@/components/home/projects";
import { WhatWeDo } from "@/components/home/what-we-do";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Brand development & partnerships, bespoke hospitality solutions and outsourced management services from The Feelgood Company in Bahrain.",
  path: "/services",
});

/*
 * Services (client meeting, 22 Dec 2026): the three business verticals open the page, each
 * linking to its own part below: brand development & partnerships (portfolio and projects, also
 * on Home), bespoke hospitality solutions (the lifecycle) and outsourced management services
 * (areas of focus). Wording from the brochure, pages 9 to 13.
 */
export default function ServicesPage() {
  return (
    <>
      <WhatWeDo as="h1" onServicesPage />
      <Portfolio />
      <Projects />
      <Lifecycle />
      <FocusAreas />
    </>
  );
}
