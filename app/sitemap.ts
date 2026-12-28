import type { MetadataRoute } from "next";
import { SITE } from "@/constants/site";

/**
 * Sitemap.
 *
 * One entry per real, indexable route — the homepage plus the four V2 pages.
 *
 * The old `/#websites`, `/#whatsapp`, `/#voice`, … anchor entries are gone.
 * They existed because the pre-V2 site was a single page and its product
 * sections had nowhere else to live; each of those surfaces is now a route of
 * its own, and listing a fragment alongside the page it lives on only invites
 * a crawler to treat one URL as several. `/legacy-home` is deliberately absent:
 * it is noindexed and temporary.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const routeEntries: MetadataRoute.Sitemap = [
    "/websites",
    "/applications",
    "/ai-automation",
    "/contact",
  ].map((path) => ({
    url: new URL(path, SITE.url).toString(),
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    {
      // `new URL` rather than `SITE.url` so this is `https://…/` with the
      // trailing slash, matching the canonical `buildMetadata` emits for "/".
      // The two forms are equivalent per spec, but a sitemap and a canonical
      // that disagree on the character are an avoidable question for a crawler.
      url: new URL("/", SITE.url).toString(),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...routeEntries,
  ];
}
