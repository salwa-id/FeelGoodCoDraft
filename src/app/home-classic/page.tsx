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

/*
 * The earlier home page hero (three scrolling scenes), kept for comparison now that the home page
 * opens with the brand photo slider (Salwa, 20 Dec 2026). Not linked, not in the sitemap, not
 * indexed. Delete this folder once the client has signed off on the slider.
 */
export const metadata = pageMetadata({ path: "/home-classic", title: "Home (earlier hero)", noIndex: true });

export default function HomeClassicPage() {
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
