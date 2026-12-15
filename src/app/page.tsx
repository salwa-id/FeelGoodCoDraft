import { ContactSection } from "@/components/contact/contact-section";
import { FocusAreas } from "@/components/home/focus-areas";
import { Hero } from "@/components/home/hero";
import { Lifecycle } from "@/components/home/lifecycle";
import { Philosophy } from "@/components/home/philosophy";
import { Portfolio } from "@/components/home/portfolio";
import { Projects } from "@/components/home/projects";
import { WhatWeDo } from "@/components/home/what-we-do";
import { FeelgoodPhilosophy, Vision } from "@/components/home/vision";
import { WhoWeAre } from "@/components/home/who-we-are";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ path: "/" });

/* Running order agreed with the client on 13 Dec 2026. Each section fills one screen under the header. */
export default function HomePage() {
  return (
    <>
      <Hero nextId="who" />
      <WhoWeAre />
      <Philosophy />
      <WhatWeDo />
      <Portfolio />
      <Projects />
      <Lifecycle />
      <FocusAreas />
      <ContactSection />
      <Vision />
      <FeelgoodPhilosophy />
    </>
  );
}
