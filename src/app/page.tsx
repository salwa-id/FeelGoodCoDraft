import { ContactSection } from "@/components/contact/contact-section";
import { Hero } from "@/components/home/hero";
import { Philosophy } from "@/components/home/philosophy";
import { Portfolio } from "@/components/home/portfolio";
import { Projects } from "@/components/home/projects";
import { WhatWeDo } from "@/components/home/what-we-do";
import { WhoWeAre } from "@/components/home/who-we-are";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ path: "/" });

/*
 * Running order since the client meeting of 22 Dec 2026. The lifecycle and areas of focus moved
 * to /services; brand development (portfolio and projects) is on both pages. Our vision and the
 * Feelgood philosophy (Sourcebook, not in the brochure) were removed.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <WhoWeAre />
      <Philosophy />
      <WhatWeDo />
      <Portfolio />
      <Projects />
      <ContactSection />
    </>
  );
}
