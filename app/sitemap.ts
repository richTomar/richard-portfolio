import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  // No production URL yet (see the TODO in lib/site-config.ts). Sitemap
  // entries must be absolute URLs per spec, so this stays empty — a valid,
  // honest empty sitemap — rather than inventing a domain.
  if (!siteConfig.url) return [];

  return [
    {
      url: siteConfig.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
