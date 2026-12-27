import type { Metadata } from "next";
import Link from "next/link";
import { toolList } from "@/content/tools";
import { buildMetadata } from "@/lib/seo";
import { PageTransition } from "@/components/layout/PageTransition";
import { PageHeader } from "@/components/ui/PageHeader";
import { CtaBlock } from "@/components/ui/CtaBlock";

export const metadata: Metadata = buildMetadata({
  title: "Free Website & Business Tools for Nepal",
  description:
    "Free tools for businesses and developers in Nepal: a Google review QR card maker, website cost calculator, .com.np letter maker and eSewa tester.",
  path: "/tools",
});

export default function ToolsIndex() {
  return (
    <PageTransition>
      <PageHeader
        crumbs={[{ name: "Free tools", path: "/tools" }]}
        title="Free tools for businesses in Nepal"
        intro={["Small tools for jobs that come up when you run a business or build websites in Nepal. They are free and need no account."]}
      />
      <section aria-label="Tools" className="px-4 sm:px-8">
        <ul className="mx-auto max-w-7xl border-t border-line">
          {toolList.map((t) => (
            <li key={t.path} className="border-b border-line">
              <Link href={t.path} className="group grid gap-3 py-10 md:grid-cols-2 md:gap-10">
                <h2 className="text-h3 font-normal transition-colors group-hover:text-terra">{t.navLabel}</h2>
                <p className="max-w-[55ch] text-fg-dim">{t.short}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CtaBlock related={["web-development", "local-seo"]} />
    </PageTransition>
  );
}
