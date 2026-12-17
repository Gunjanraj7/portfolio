import type { MetadataRoute } from "next";
import { publishedCases } from "@/content/cases";
import { site } from "@/site.config";

// BUILD_DATE comes from next.config.ts. Using it instead of new Date() keeps
// the sitemap prerendered at build time under Cache Components.
const lastModified = process.env.BUILD_DATE;

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, lastModified },
    ...publishedCases.map((file) => ({ url: `${site.url}/cases/${file.slug}`, lastModified })),
  ];
}
