import type { Metadata } from "next";
import Link from "next/link";
import { getService } from "@/content/services";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/lib/jsonld";
import { PageTransition } from "@/components/layout/PageTransition";
import { PageHeader } from "@/components/ui/PageHeader";
import { Faq } from "@/components/ui/Faq";
import { CtaBlock } from "@/components/ui/CtaBlock";
import { CostCalculator, type CalcPackage } from "@/components/tools/CostCalculator";

const path = "/tools/website-cost-calculator";

export const metadata: Metadata = buildMetadata({
  title: "Website Cost Calculator Nepal (2026) | Free NPR Estimate",
  description:
    "Free website cost calculator for Nepal. Answer four questions and see a fixed NPR price for your site, the typical 2026 market price and yearly running costs.",
  path,
  absolute: true,
});

// Market bands from the sourced table in content/posts/website-cost-in-nepal.md (checked November 2026).
const MARKET = {
  brochure: "NPR 15,000 to 40,000 for a basic 1 to 5 page site",
  business: "NPR 55,000 to 1,20,000 for a professional business site",
  store: "NPR 40,000 to 1,50,000 for a small online store",
  custom: "NPR 2,00,000 to 8,00,000+ for a custom store or web app",
};

/** Map each calculator result to a published package, so prices always match /pricing. */
function packages(): CalcPackage[] {
  const tier = (serviceSlug: string, name: string, key: string, market: string, rename?: string): CalcPackage => {
    const s = getService(serviceSlug)!;
    const t = s.tiers.find((x) => x.name === name)!;
    return { key, name: rename ?? t.name, service: s.title, serviceSlug, npr: t.npr, usd: t.usd, features: t.features, market };
  };
  return [
    tier("web-development", "Starter", "starter", MARKET.brochure),
    tier("web-development", "Business", "business", MARKET.brochure),
    tier("web-development", "Professional", "professional", MARKET.business),
    tier("nextjs-development", "Growth", "growth", MARKET.business),
    tier("nextjs-development", "Product", "product", MARKET.custom),
    tier("ecommerce-development", "Commerce", "commerce", MARKET.store),
    tier("ecommerce-development", "Custom store", "custom-store", MARKET.custom),
  ];
}

const faqs = [
  {
    q: "How accurate is this website cost calculator?",
    a: "The price it shows is my real published package price, so it is the starting point of a fixed quote. The final price is agreed after a short call, once the pages and features are clear. It only grows if you add something new.",
  },
  {
    q: "How much does a website cost in Nepal in 2026?",
    a: "A basic 1 to 5 page website in Nepal usually costs NPR 15,000 to 40,000 in 2026. Professional business sites cost NPR 55,000 to 1,20,000, and online stores start near NPR 40,000. My packages start at NPR 15,500 for a one-page site.",
  },
  {
    q: "What yearly costs come after the website is built?",
    a: "You pay for the domain and hosting each year. A .com domain costs about NPR 1,500 to 2,200 a year, and a .com.np domain is free for Nepali citizens and registered businesses. Shared hosting costs about NPR 2,000 to 5,000 a year.",
  },
  {
    q: "Is an online store more expensive than a normal website?",
    a: "Yes. A store needs products, a cart, payments such as eSewa and Khalti, and order handling, which adds development and testing time. My online stores start at NPR 96,500, and custom stores start at NPR 2,51,500.",
  },
];

export default function CostCalculatorPage() {
  return (
    <PageTransition>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Website cost calculator for Nepal",
          url: `${site.url}${path}`,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Any",
          isAccessibleForFree: true,
          offers: { "@type": "Offer", price: "0", priceCurrency: "NPR" },
          author: { "@type": "Person", name: site.name, url: `${site.url}/about-rijan-bhattarai` },
        }}
      />
      <PageHeader
        crumbs={[{ name: "Website cost calculator", path }]}
        title="Website cost calculator for Nepal"
        intro={[
          "Answer four quick questions to see what your website would cost, in Nepali rupees and US dollars. The price shown is a real package price, not a vague range.",
          "You also see the typical 2026 price for the same kind of site across Nepal, and the yearly costs you pay after launch.",
        ]}
      />

      <section aria-label="Calculator" className="px-4 pb-16 sm:px-8">
        <div className="mx-auto max-w-7xl border-t border-line pt-12">
          <CostCalculator packages={packages()} />
        </div>
      </section>

      <section aria-labelledby="how-h" className="px-4 py-16 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 border-t border-line pt-12 lg:grid-cols-[1fr_1.6fr]">
          <h2 id="how-h" className="text-h2 font-light tracking-[-0.03em]">
            Where the numbers come from
          </h2>
          <div className="max-w-[65ch] space-y-5 text-lg text-fg-dim">
            <p className="text-xl leading-relaxed text-fg">
              The recommended price is one of my published packages, the same one listed on the pricing page. The Nepal
              market ranges come from public 2026 price guides that I checked in November 2026.
            </p>
            <p>
              The number of pages, custom features and online payments decide most of the price. The{" "}
              <Link href="/blog/website-cost-in-nepal" className="text-fg underline decoration-terra underline-offset-4 hover:text-terra">
                website cost guide for Nepal
              </Link>{" "}
              explains each one, and the{" "}
              <Link href="/pricing" className="text-fg underline decoration-terra underline-offset-4 hover:text-terra">
                pricing page
              </Link>{" "}
              lists every package side by side.
            </p>
          </div>
        </div>
      </section>

      <Faq items={faqs} />
      <CtaBlock related={["web-development", "ecommerce-development", "nextjs-development"]} />
    </PageTransition>
  );
}
