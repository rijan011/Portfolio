import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { landings } from "@/content/landings";
import { projects } from "@/content/projects";
import { posts } from "@/content/posts";

// Bump when content changes meaningfully.
const UPDATED = "2026-11-26";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (path: string, priority: number, lastModified = UPDATED) => ({ url: `${site.url}${path}`, lastModified, priority });
  return [
    u("", 1),
    ...landings.filter((l) => l.group === "main").map((l) => u(l.path, 0.9)),
    u("/services", 0.8),
    ...services.map((s) => u(`/services/${s.slug}`, 0.8)),
    u("/pricing", 0.8),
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
