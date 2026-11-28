import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getService, services } from "@/content/services";
import { buildMetadata } from "@/lib/seo";
import { JsonLd, serviceSchema } from "@/lib/jsonld";
import { PageTransition } from "@/components/layout/PageTransition";
import { PageHeader } from "@/components/ui/PageHeader";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PricingTiers } from "@/components/ui/PricingTiers";
import { Faq } from "@/components/ui/Faq";
import { CtaBlock } from "@/components/ui/CtaBlock";
import { Block } from "@/components/LandingTemplate";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return buildMetadata({ title: s.metaTitle, description: s.metaDescription, path: `/services/${s.slug}`, absolute: true });
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();

  return (
    <PageTransition>
      <JsonLd data={serviceSchema(s)} />
      <PageHeader
        crumbs={[
          { name: "Services", path: "/services" },
          { name: s.title, path: `/services/${s.slug}` },
        ]}
        title={s.h1}
        intro={s.intro}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={`/contact?service=${encodeURIComponent(s.title)}`}>Get a quote</ButtonLink>
          {s.tiers.length > 0 && (
            <ButtonLink href="#packages" variant="glass">
              See packages
            </ButtonLink>
          )}
        </div>
      </PageHeader>

      <section aria-labelledby="who-h" className="px-4 py-16 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 border-t border-line pt-12 lg:grid-cols-[1fr_1.6fr]">
          <h2 id="who-h" className="text-h2 font-light tracking-[-0.03em]">
            Who it&apos;s for
          </h2>
          <ul className="max-w-[65ch] space-y-3 text-lg">
            {s.forWho.map((w) => (
              <li key={w} className="border-t border-line pt-3 first:border-0 first:pt-0">
                {w}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="get-h" className="px-4 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl border-t border-line pt-12">
          <h2 id="get-h" className="text-h2 font-light tracking-[-0.03em]">
            What you get
          </h2>
          <dl className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2">
            {s.deliverables.map((d) => (
              <div key={d.title}>
                <dt className="text-h3 font-normal">{d.title}</dt>
                <dd className="mt-3 max-w-[55ch] text-fg-dim">{d.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="how-h" className="px-4 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl border-t border-line pt-12">
          <h2 id="how-h" className="text-h2 font-light tracking-[-0.03em]">
            How it works
          </h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3">
            {s.process.map((p, i) => (
              <li key={p.title}>
                <span className="font-numeral text-5xl leading-none text-terra">{i + 1}</span>
                <h3 className="mt-5 text-h3 font-normal">{p.title}</h3>
                <p className="mt-3 text-fg-dim">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {s.sections?.map((sec) => (
        <Block key={sec.heading} s={sec} />
      ))}

      {s.tiers.length > 0 && (
        <section id="packages" aria-labelledby="pkg-h" className="scroll-mt-28 px-4 py-16 sm:px-8">
          <div className="mx-auto max-w-7xl border-t border-line pt-12">
            <h2 id="pkg-h" className="text-h2 font-light tracking-[-0.03em]">
              {s.title} packages
            </h2>
            <p className="mt-4 max-w-[60ch] text-fg-dim">
              Fixed prices so you know the cost up front. Every project starts with a short call to confirm the scope fits.
            </p>
            <div className="mt-12">
              <PricingTiers tiers={s.tiers} service={s.title} />
            </div>
          </div>
        </section>
      )}

      <Faq items={s.faqs} heading={`${s.title}: common questions`} />
      <CtaBlock related={services.filter((o) => o.slug !== s.slug).slice(0, 3).map((o) => o.slug)} />
    </PageTransition>
  );
}
