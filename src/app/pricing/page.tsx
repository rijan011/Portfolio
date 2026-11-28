import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/content/services";
import { buildMetadata } from "@/lib/seo";
import { PageTransition } from "@/components/layout/PageTransition";
import { PageHeader } from "@/components/ui/PageHeader";
import { PricingTiers } from "@/components/ui/PricingTiers";
import { Faq } from "@/components/ui/Faq";
import { CtaBlock } from "@/components/ui/CtaBlock";

export const metadata: Metadata = buildMetadata({
  title: "SEO & Website Cost in Nepal | Pricing (NPR & USD)",
  description:
    "SEO and website pricing in Nepal: websites from NPR 15,500, monthly SEO from NPR 24,000, audits from NPR 20,000. USD rates for international clients.",
  path: "/pricing",
  absolute: true,
});

const pricingFaq = [
  {
    q: "How much does SEO cost in Nepal?",
    a: "Most SEO work in Nepal costs between NPR 15,500 and 75,000 per month, depending on competition, number of locations and how much content is needed. One-off technical audits start from NPR 25,000.",
  },
  {
    q: "How much does a website cost in Nepal?",
    a: "A one-page starter website is NPR 15,500 and a professional 5-page business website starts at NPR 26,500. Sites with a blog and full SEO setup cost NPR 56,500 to 81,500. Online stores start from NPR 96,500 and custom web apps from NPR 2,51,500.",
  },
  {
    q: "Do you charge international clients in USD?",
    a: "Yes. International clients are invoiced in USD at the prices shown next to each package.",
  },
  {
    q: "Is there a minimum contract for monthly SEO?",
    a: "I recommend at least three months, because SEO takes time to show results. After that, it's month to month.",
  },
  {
    q: "What's not included?",
    a: "Domain, hosting and paid tools are billed at cost (usually small). Photography, copywriting at scale and paid ads are quoted separately.",
  },
];

export default function PricingPage() {
  const priced = services.filter((s) => s.tiers.length);
  return (
    <PageTransition>
      <PageHeader
        crumbs={[{ name: "Pricing", path: "/pricing" }]}
        title="Pricing for websites and SEO in Nepal"
        intro={[
          "Clear packages so you can budget before we talk. Prices are in Nepali rupees, with USD for international clients. Every project starts with a short call to make sure the package fits.",
          "Websites start at NPR 15,500 for a one-page Starter site, paid once. Comparing with Wix, Hostinger or an agency? The comparison link is below.",
        ]}
      >
        <nav aria-label="Jump to service" className="flex flex-wrap gap-2">
          {priced.map((s) => (
            <Link
              key={s.slug}
              href={`#${s.slug}`}
              className="rounded-full border border-line px-4 py-2 text-sm text-fg-dim transition-colors hover:border-fg/40 hover:text-fg"
            >
              {s.title}
            </Link>
          ))}
          <Link
            href="/cheap-website-builder-nepal"
            className="rounded-full bg-fg px-4 py-2 text-sm text-bg transition-colors hover:bg-fg/85"
          >
            Compare with Wix, Hostinger &amp; agencies
          </Link>
          <Link
            href="/tools/website-cost-calculator"
            className="rounded-full border border-line px-4 py-2 text-sm text-fg-dim transition-colors hover:border-fg/40 hover:text-fg"
          >
            Website cost calculator
          </Link>
        </nav>
      </PageHeader>

      {priced.map((s) => (
        <section key={s.slug} id={s.slug} aria-labelledby={`${s.slug}-h`} className="scroll-mt-28 px-4 py-16 sm:px-8">
          <div className="mx-auto max-w-7xl border-t border-line pt-12">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h2 id={`${s.slug}-h`} className="text-h2 font-light tracking-[-0.03em]">
                {s.title}
              </h2>
              <Link href={`/services/${s.slug}`} className="text-fg-dim underline decoration-terra underline-offset-4 hover:text-fg">
                What&apos;s included in {s.title.split(" (")[0].toLowerCase()}
              </Link>
            </div>
            <div className="mt-10">
              <PricingTiers tiers={s.tiers} service={s.title} />
            </div>
          </div>
        </section>
      ))}

      <Faq items={pricingFaq} heading="Pricing questions" id="pricing-faq" />
      <CtaBlock title="Not sure which package fits? Tell me the goal and I'll recommend one." />
    </PageTransition>
  );
}
