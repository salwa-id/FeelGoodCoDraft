import { ContactSection } from "@/components/contact/contact-section";
import { FocusAreas } from "@/components/home/focus-areas";
import { HeroSlider } from "@/components/home/hero-slider";
import { Lifecycle } from "@/components/home/lifecycle";
import { Philosophy } from "@/components/home/philosophy";
import { Portfolio } from "@/components/home/portfolio";
import { Projects } from "@/components/home/projects";
import { WhatWeDo } from "@/components/home/what-we-do";
import { FeelgoodPhilosophy, Vision } from "@/components/home/vision";
import { WhoWeAre } from "@/components/home/who-we-are";
import { pageMetadata } from "@/lib/seo";

/*
 * Trial copy of the home page with the photo slider hero, so it can be compared with the current
 * hero (client team suggestion, 15 Dec 2026). Not linked, not in the sitemap, not indexed.
 * When one is chosen: keep it in src/app/page.tsx and delete this folder.
 */
export const metadata = pageMetadata({ path: "/home-slider", title: "Home (slider trial)", noIndex: true });

export default function HomeSliderPage() {
  return (
    <>
      <HeroSlider nextId="who" />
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
