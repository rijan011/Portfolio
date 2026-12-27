import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/content/posts";
import { buildMetadata } from "@/lib/seo";
import { PageTransition } from "@/components/layout/PageTransition";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = buildMetadata({
  title: "Blog: SEO & Web Development Guides for Nepal",
  description:
    "Guides for businesses in Nepal: website and SEO costs in NPR, ranking on Google, and AEO and GEO for ChatGPT and AI Overviews, written by Rijan Bhattarai.",
  path: "/blog",
});

const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

const newestFirst = [...posts].sort((a, b) => b.published.localeCompare(a.published));

export default function BlogIndex() {
  return (
    <PageTransition>
      <PageHeader
        crumbs={[{ name: "Blog", path: "/blog" }]}
        title="Guides on SEO, websites and AI search"
        intro={[
          "Plain-language guides with real numbers: what things cost in Nepal, how to get found on Google and in AI answers, and how to build sites that rank.",
          "Every guide is written for business owners in Nepal, with prices in rupees, sources you can check, and a clear next step at the end. Some are in Nepali too.",
        ]}
      />
      <section aria-label="Articles" className="px-4 sm:px-8">
        <ul className="mx-auto max-w-7xl border-t border-line">
          {newestFirst.map((p) => (
            <li key={p.slug} className="border-b border-line" lang={p.lang === "ne" ? "ne" : undefined}>
              <Link href={`/blog/${p.slug}`} className="group grid gap-3 py-10 md:grid-cols-[1fr_2fr] md:gap-10">
                <p className="text-sm text-fg-faint">
                  <time dateTime={p.published}>{fmt(p.published)}</time> · {p.readingMinutes} min read
                </p>
                <div>
                  <h2 className="text-h3 font-normal transition-colors group-hover:text-terra">{p.title}</h2>
                  <p className="mt-3 max-w-[65ch] text-fg-dim">{p.description}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </PageTransition>
  );
}
