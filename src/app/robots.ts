import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// Search and AI crawlers are welcome: visibility in AI answers needs crawl access.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
