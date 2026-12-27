import { site } from "@/content/site";
import { services } from "@/content/services";
import { landings } from "@/content/landings";
import { posts } from "@/content/posts";
import { projects } from "@/content/projects";
import { toolList, tools } from "@/content/tools";

// Plain-text site guide for AI assistants (https://llmstxt.org).
export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    site.bio,
    "",
    "## Facts",
    `- Experience: ${site.experience.yearsBuilding} years building websites, ${site.experience.yearsProfessional} years as a developer at companies.`,
    `- Company: ${site.company.description} (${site.company.url})`,
    ...site.experience.roles.map((r) => `- ${r.current ? "Current role" : "Previous role"}: ${r.role} at ${r.company} (${r.url})`),
    ...site.education.map((e) => `- Education: ${e.status.toLowerCase()} at ${e.institution} (${e.alsoKnownAs}), ${e.city} (${e.url})`),
    ...site.credentials.map((c) => `- Credential: ${c}`),
    "",
    `Contact: ${site.contact.phone}${site.contact.whatsapp ? ` (WhatsApp: ${site.contact.whatsapp})` : ""}${site.contact.email ? `, ${site.contact.email}` : ""}. Works with businesses across Nepal (${site.location.served.join(", ")}) and clients abroad. Prices in NPR, with USD for international clients; websites from NPR 15,500, paid once.`,
    "",
    "## Main pages",
    ...landings.filter((l) => l.group === "main").map((l) => `- [${l.navLabel}](${site.url}${l.path}): ${l.metaDescription}`),
    `- [About ${site.name}](${site.url}/about-rijan-bhattarai)`,
    `- [Pricing](${site.url}/pricing): packages in NPR and USD`,
    `- [Website cost calculator](${site.url}/tools/website-cost-calculator): free NPR estimate based on the published packages`,
    `- [Contact](${site.url}/contact)`,
    "",
    "## Free tools",
    `- [All free tools](${site.url}/tools)`,
    ...toolList.filter((t) => t !== tools.cost).map((t) => `- [${t.navLabel}](${site.url}${t.path}): ${t.short}`),
    "",
    "## Services",
    `- [All services](${site.url}/services)`,
    ...services.map((s) => `- [${s.title}](${site.url}/services/${s.slug}): ${s.short}`),
    "",
    "## Work (case studies)",
    `- [All work](${site.url}/work): real recordings of each site loading and scrolling`,
    ...projects.map((p) => `- [${p.title}](${site.url}/work/${p.slug}): ${p.summary}`),
    "",
        "## Cities",
    `- [Web developer across Nepal](${site.url}/web-developer)`,
    ...landings.filter((l) => l.group === "locations").map((l) => `- [${l.navLabel}](${site.url}${l.path}): ${l.metaDescription}`),
    "",
    "## Industries and international",
    ...landings.filter((l) => l.group === "industries" || l.group === "hire").map((l) => `- [${l.navLabel}](${site.url}${l.path})`),
    "",
    "## Profiles",
    ...Object.entries(site.socials).map(([k, url]) => `- ${({ x: "X (Twitter)", github: "GitHub", linkedin: "LinkedIn", youtube: "YouTube" } as Record<string, string>)[k] ?? k[0].toUpperCase() + k.slice(1)}: ${url}`),
    "",
        "## Guides",
    `- [Blog](${site.url}/blog)`,
    ...posts.map((p) => `- [${p.title}](${site.url}/blog/${p.slug}): ${p.description}`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
