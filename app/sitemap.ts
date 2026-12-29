import type { MetadataRoute } from "next";
import { SITE } from "@/constants/site";

// All services live on the same canonical page. Fragments aren't separate URLs for indexing.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE.url, changeFrequency: "monthly", priority: 1 }];
}
