import type { MetadataRoute } from "next";
import { hasPlaceholderAwards } from "@/content/awards";
import { brands } from "@/content/brands";
import { legalNav, mainNav, site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...mainNav
      .filter((item) => !item.children)
      .map((item) => item.href)
      .filter((href) => href !== "/awards" || !hasPlaceholderAwards),
    ...brands.map((brand) => `/brands/${brand.slug}`),
    ...legalNav.map((item) => item.href),
  ];
  return paths.map((path) => ({
    url: new URL(path, site.url).toString(),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : path === "/privacy" ? 0.3 : 0.8,
  }));
}
