import type { MetadataRoute } from "next";
import { SITE } from "@/constants/site";

/**
 * Sitemap entries. The home page is the canonical entry, and each in-page
 * section anchor is also surfaced so search engines can discover and rank
 * the major product surfaces independently.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const sectionEntries: MetadataRoute.Sitemap = [
    "/#websites",
    "/#whatsapp",
    "/#voice",
    "/#automation",
    "/#marketing",
    "/#images",
    "/#contact",
  ].map((p) => ({
    url: new URL(p, SITE.url).toString(),
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    {
      url: SITE.url,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...sectionEntries,
  ];
}
