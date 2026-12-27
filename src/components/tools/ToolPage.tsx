import type { QA } from "@/content/services";
import type { Tool } from "@/content/tools";
import { site } from "@/content/site";
import { JsonLd } from "@/lib/jsonld";
import { PageTransition } from "@/components/layout/PageTransition";
import { PageHeader } from "@/components/ui/PageHeader";
import { Faq } from "@/components/ui/Faq";
import { CtaBlock } from "@/components/ui/CtaBlock";

/** Shared layout for a free tool: header, the tool itself, explanation, FAQ, next step. */
export function ToolPage({
  tool,
  intro,
  children,
  sections,
  faqs,
  related,
  cta,
}: {
  tool: Tool;
  intro: string[];
  children: React.ReactNode;
  sections: { heading: string; body: React.ReactNode }[];
  faqs: QA[];
  related: string[];
  cta?: string;
}) {
  return (
    <PageTransition>
      <JsonLd
        data={{
          "@type": "WebApplication",
          name: tool.title,
          description: tool.description,
          url: `${site.url}${tool.path}`,
          applicationCategory: tool.category,
          operatingSystem: "Any",
          isAccessibleForFree: true,
          offers: { "@type": "Offer", price: "0", priceCurrency: "NPR" },
          author: { "@id": `${site.url}/#person` },
        }}
      />
      <PageHeader crumbs={[{ name: "Free tools", path: "/tools" }, { name: tool.navLabel, path: tool.path }]} title={tool.title} intro={intro} />
      <div className="px-4 pb-16 sm:px-8">
        <div className="mx-auto max-w-7xl border-t border-line pt-12">{children}</div>
      </div>
      {sections.map((s) => (
        <section key={s.heading} className="px-4 py-16 sm:px-8">
          <div className="mx-auto grid max-w-7xl gap-8 border-t border-line pt-12 lg:grid-cols-[1fr_1.6fr]">
            <h2 className="text-h2 font-light tracking-[-0.03em] text-balance">{s.heading}</h2>
            <div className="prose max-w-[65ch] min-w-0">{s.body}</div>
          </div>
        </section>
      ))}
      <Faq items={faqs} />
      <CtaBlock related={related} title={cta} />
    </PageTransition>
  );
}
