import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/* Preview deployments set NEXT_PUBLIC_ALLOW_INDEXING=false so they never appear in search. */
export default function robots(): MetadataRoute.Robots {
  const allow = process.env.NEXT_PUBLIC_ALLOW_INDEXING !== "false";
  return {
    rules: allow ? { userAgent: "*", allow: "/", disallow: ["/offline"] } : { userAgent: "*", disallow: "/" },
    sitemap: new URL("/sitemap.xml", site.url).toString(),
  };
}
