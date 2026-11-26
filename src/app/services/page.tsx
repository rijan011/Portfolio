import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/content/services";
import { landingsIn } from "@/content/landings";
import { buildMetadata } from "@/lib/seo";
import { PageTransition } from "@/components/layout/PageTransition";
import { PageHeader } from "@/components/ui/PageHeader";
import { CtaBlock } from "@/components/ui/CtaBlock";
import { Faq } from "@/components/ui/Faq";

const servicesFaq = [
  { q: "Which service do I need first, a website or SEO?", a: "If you have no website, or your site is slow and old, start with the website, because SEO works best on a fast site built for search. If your site is already good but nobody finds it, start with local SEO or a technical SEO audit." },
  { q: "Can you do the website and the SEO together?", a: "Yes, and that is the main reason clients hire me. I build the site with SEO in the code, set up Google Business Profile and make your pages easy for ChatGPT and AI Overviews to quote, all as one project." },
  { q: "How much do your services cost?", a: "Websites start at NPR 15,500 for one page and NPR 26,500 for five pages, paid once. Local SEO starts at NPR 24,000 a month and an AI visibility audit costs NPR 20,000. Every package is on the pricing page." },
  { q: "Do you work with businesses outside Kathmandu?", a: "Yes. I work with businesses across Nepal, including Lalitpur, Bhaktapur, Pokhara and Chitwan, and with clients abroad. Most of the work happens over phone, WhatsApp and video calls." },
];

export const metadata: Metadata = buildMetadata({
  title: "Web Development & SEO Services in Nepal",
  description:
    "Next.js development, website design, technical SEO, local SEO and AI search optimization from Rijan Bhattarai in Kathmandu. Packages in NPR and USD.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <PageTransition>
      <PageHeader
        crumbs={[{ name: "Services", path: "/services" }]}
        title="Web development and SEO services"
        intro={[
          "Five services, one standard: websites that are fast, readable by search engines, and built to bring you enquiries. Pick one, or combine them. Most clients start with a website or an audit.",
        ]}
      />

      <section aria-label="All services" className="px-4 sm:px-8">
        <ul className="mx-auto max-w-7xl border-t border-line">
          {services.map((s) => (
            <li key={s.slug} className="border-b border-line">
              <Link
                href={`/services/${s.slug}`}
                className="group grid gap-4 py-10 transition-colors md:grid-cols-[1.2fr_1fr_auto] md:items-baseline md:gap-10"
              >
                <h2 className="text-h2 font-light tracking-[-0.03em] transition-colors group-hover:text-terra">{s.title}</h2>
                <p className="text-fg-dim">{s.short}</p>
                {s.tiers[0] && (
                  <p className="text-sm whitespace-nowrap text-fg-faint">
                    From <span className="font-mono text-fg">{s.tiers[0].npr}</span>
                  </p>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="specialist-h" className="px-4 pt-24 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2">
          <div>
            <h2 id="specialist-h" className="text-h3 font-normal">
              By industry
            </h2>
            <ul className="mt-4 border-t border-line">
              {landingsIn("industries").map((l) => (
                <li key={l.path} className="border-b border-line">
                  <Link href={l.path} className="block py-4 text-lg hover:text-terra">
                    {l.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-h3 font-normal">For international clients</h2>
            <ul className="mt-4 border-t border-line">
              {landingsIn("hire").map((l) => (
                <li key={l.path} className="border-b border-line">
                  <Link href={l.path} className="block py-4 text-lg hover:text-terra">
                    {l.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Faq items={servicesFaq} />
      <CtaBlock />
    </PageTransition>
  );
}
