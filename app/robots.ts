import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    // No production URL yet (see the TODO in lib/site-config.ts) — the
    // Sitemap directive is only emitted once siteConfig.url is real, since
    // it must be an absolute URL per the robots.txt spec.
    ...(siteConfig.url ? { sitemap: `${siteConfig.url}/sitemap.xml` } : {}),
  };
}
