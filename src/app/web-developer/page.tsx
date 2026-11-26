import type { Metadata } from "next";
import Link from "next/link";
import { landingsIn } from "@/content/landings";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";
import { PageTransition } from "@/components/layout/PageTransition";
import { PageHeader } from "@/components/ui/PageHeader";
import { CtaBlock } from "@/components/ui/CtaBlock";
import { Faq } from "@/components/ui/Faq";

const cityFaq = [
  { q: "Do you charge more outside Kathmandu?", a: "No. Prices are the same everywhere in Nepal: NPR 15,500 for a one-page site and NPR 26,500 for a 5-page business site, paid once. Work outside the valley happens over phone, WhatsApp and video calls." },
  { q: "Can you help my business show up on Google Maps in my city?", a: "Yes. I set up or improve your Google Business Profile, link it to your website and help you collect reviews. A complete profile with real photos and steady reviews is often the biggest local win." },
  { q: "Which cities in Nepal do you work in?", a: "I am based in Kathmandu and work with businesses across Nepal, including Lalitpur, Bhaktapur, Pokhara, Chitwan, Itahari and Chandrapur. If your city is not listed, the price and process are exactly the same." },
];

export const metadata: Metadata = buildMetadata({
  title: "Affordable Website Developer in Nepal | By City",
  description:
    "Affordable website developer working with businesses across Nepal: Kathmandu, Lalitpur, Bhaktapur, Pokhara and Chitwan. Websites from NPR 15,500, paid once.",
  path: "/web-developer",
  absolute: true,
});

export default function WebDeveloperIndex() {
  const cities = landingsIn("locations");
  return (
    <PageTransition>
      <PageHeader
        crumbs={[{ name: "Web developer in Nepal", path: "/web-developer" }]}
        title="Affordable website developer across Nepal"
        intro={[
          `I'm ${site.name}, a web developer based in ${site.location.city}. I work with businesses all over Nepal, in person around the valley and remotely everywhere else, at the same price.`,
          "Each city has its own kind of customers, so each page below covers what local businesses there need from a website.",
        ]}
      />
      <section aria-label="Cities" className="px-4 sm:px-8">
        <ul className="mx-auto max-w-7xl border-t border-line">
          {cities.map((c) => (
            <li key={c.path} className="border-b border-line">
              <Link href={c.path} className="group grid gap-3 py-8 md:grid-cols-[1fr_1.6fr] md:items-baseline md:gap-10">
                <span className="text-h3 font-light transition-colors group-hover:text-terra">{c.navLabel}</span>
                <span className="text-fg-dim">{c.metaDescription}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <Faq items={cityFaq} />
      <CtaBlock related={["web-development", "local-seo"]} />
    </PageTransition>
  );
}
