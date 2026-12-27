import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { landings } from "@/content/landings";
import { projects } from "@/content/projects";
import { posts } from "@/content/posts";
import { toolList } from "@/content/tools";

// lastmod must be the date a page's content really changed, or Google learns to ignore it.
// Default: the site launch. Add a path here whenever its content changes.
const LAUNCHED = "2026-11-26";
const CHANGED: Record<string, string> = {
  "": "2026-12-25",
  "/seo-expert-nepal": "2026-12-25",
  "/full-stack-developer-nepal": "2026-12-25",
  "/seo-aeo-geo-services-nepal": "2026-12-25",
  "/web-developer/kathmandu": "2026-12-25",
  "/about-rijan-bhattarai": "2026-12-25",
  "/work/storyteller-nepal": "2026-12-25",
  "/work/unspoken-poetry": "2026-12-25",
  "/work/quotes-nepal": "2026-12-25",
  "/work/arko-studio": "2026-12-25",
  "/best-web-developer-nepal": "2026-12-25",
  "/services": "2026-11-28",
  "/services/nextjs-development": "2026-11-28",
  "/services/web-development": "2026-11-28",
  "/services/ecommerce-development": "2026-11-28",
  "/services/technical-seo": "2026-11-28",
  "/services/local-seo": "2026-12-25",
  "/services/ai-search-optimization": "2026-11-28",
  "/pricing": "2026-11-28",
  "/tools": "2026-12-27",
  "/work": "2026-12-25",
  "/work/real-estate-portal": "2026-11-28",
  "/work/hotel-pashupati-pos": "2026-11-28",
  "/blog": "2026-12-27",
  "/work/ujjwal-rupakheti": "2026-11-27",
  "/work/apple-ball-college": "2026-12-03",
  "/work/thuprai-replica": "2026-12-03",
  "/work/restaurant-cms": "2026-12-03",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (path: string, priority: number, lastModified = CHANGED[path] ?? LAUNCHED) => ({ url: `${site.url}${path}`, lastModified, priority });
  return [
    u("", 1),
    ...landings.filter((l) => l.group === "main").map((l) => u(l.path, 0.9)),
    u("/services", 0.8),
    ...services.map((s) => u(`/services/${s.slug}`, 0.8)),
    u("/pricing", 0.8),
    u("/tools", 0.6),
    ...toolList.map((t) => u(t.path, 0.7, t.updated)),
    u("/web-developer", 0.8),
    ...landings.filter((l) => l.group === "locations").map((l) => u(l.path, 0.8)),
    ...landings.filter((l) => l.group === "industries" || l.group === "hire").map((l) => u(l.path, 0.7)),
    u("/about-rijan-bhattarai", 0.8),
    u("/work", 0.6),
    ...projects.map((p) => u(`/work/${p.slug}`, 0.5)),
    u("/blog", 0.6),
    ...posts.map((p) => u(`/blog/${p.slug}`, 0.6, p.updated ?? p.published)),
    u("/contact", 0.6),
  ];
}
