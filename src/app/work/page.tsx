import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/content/projects";
import { buildMetadata } from "@/lib/seo";
import { PageTransition } from "@/components/layout/PageTransition";
import { PageHeader } from "@/components/ui/PageHeader";
import { CtaBlock } from "@/components/ui/CtaBlock";
import { WorkCard } from "@/components/work/WorkCard";

export const metadata: Metadata = buildMetadata({
  title: "Work & Case Studies",
  description:
    "Websites and web apps by Rijan Bhattarai, recorded live: hotel and yoga sites, Nepali poetry, story and quotes platforms, a 3D college site and a hotel POS.",
  path: "/work",
});

export default function WorkPage() {
  const recorded = projects.filter((p) => p.preview);
  const others = projects.filter((p) => !p.preview);

  return (
    <PageTransition>
      <PageHeader
        crumbs={[{ name: "Work", path: "/work" }]}
        title="Work"
        intro={[
          "Every site below is a real recording: it loads, then scrolls from the first screen to the footer, so you can see the whole thing in motion. Pause any of them, open the case study, or visit the live site.",
        ]}
      />

      <section aria-label="Recorded projects" className="px-4 sm:px-8">
        <ul className="mx-auto grid max-w-7xl gap-x-10 gap-y-20 md:grid-cols-2">
          {recorded.map((p, i) => (
            <li key={p.slug} className="min-w-0">
              <WorkCard p={p} headingLevel="h2" priority={i < 2} />
            </li>
          ))}
        </ul>
      </section>

      {others.length > 0 && (
        <section aria-labelledby="more-h" className="px-4 pt-28 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
              <h2 id="more-h" className="text-h2 font-light tracking-[-0.03em]">
                Also built
              </h2>
              <p className="max-w-md text-sm text-fg-dim">
                Platforms and internal systems that run behind a login or a private database, so there is no public page to record.
              </p>
            </div>
            <ul>
              {others.map((p) => (
                <li key={p.slug} className="border-b border-line">
                  <Link
                    href={`/work/${p.slug}`}
                    className="group grid gap-3 py-8 md:grid-cols-[1.1fr_1.6fr_auto] md:items-baseline md:gap-10"
                  >
                    <span>
                      <span className="block text-h3 font-light transition-colors group-hover:text-terra">{p.title}</span>
                      <span className="mt-1 block text-sm text-fg-faint">
                        {p.kind}, {p.year}
                      </span>
                    </span>
                    <span className="text-fg-dim">{p.summary}</span>
                    <span className="font-mono text-xs text-fg-faint">{p.stack.slice(0, 3).join(" / ")}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBlock title="Have a project like these? Let's talk about it." />
    </PageTransition>
  );
}
