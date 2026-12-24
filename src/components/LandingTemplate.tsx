import Link from "next/link";
import type { Landing, Section, Table } from "@/content/landings";
import { getService } from "@/content/services";
import { site } from "@/content/site";
import { JsonLd, offersSchema } from "@/lib/jsonld";
import { PageTransition } from "@/components/layout/PageTransition";
import { PageHeader } from "@/components/ui/PageHeader";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Faq } from "@/components/ui/Faq";
import { CtaBlock } from "@/components/ui/CtaBlock";
import { PricingTiers } from "@/components/ui/PricingTiers";
import type { Crumb } from "@/components/ui/Breadcrumbs";

const dateFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" });

function DataTable({ t }: { t: Table }) {
  return (
    <figure className="pt-2">
      {/* Scrolls sideways inside its own box on small screens; the page itself never scrolls sideways. */}
      <div className="overflow-x-auto rounded-lg border border-line" tabIndex={0} role="region" aria-label={t.caption}>
        <table className="w-full min-w-[40rem] border-collapse text-left text-base">
          <caption className="sr-only">{t.caption}</caption>
          <thead>
            <tr className="bg-surface">
              {t.head.map((h, i) => (
                <th key={h} scope="col" className={`px-4 py-3 text-sm font-medium ${i === 1 ? "text-fg" : "text-fg-dim"}`}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {t.rows.map((r) => (
              <tr key={r[0]} className="border-t border-line align-top">
                {r.map((c, i) =>
                  i === 0 ? (
                    <th key={i} scope="row" className="px-4 py-3 text-sm font-medium text-fg">
                      {c}
                    </th>
                  ) : (
                    <td key={i} className={`px-4 py-3 text-sm ${i === 1 ? "bg-surface/50 text-fg" : "text-fg-dim"}`}>
                      {c}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {t.note && <figcaption className="mt-3 text-sm text-fg-faint">{t.note}</figcaption>}
    </figure>
  );
}

/** One answer-first content section (also used on service pages). */
export function Block({ s }: { s: Section }) {
  return (
    <section className="px-4 py-16 sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 border-t border-line pt-12 lg:grid-cols-[1fr_1.6fr]">
        <h2 className="text-h2 font-light tracking-[-0.03em] text-balance">{s.heading}</h2>
        <div className="max-w-[65ch] min-w-0 space-y-5 text-lg text-fg-dim">
          {/* Answer block: the direct answer comes first, so search and AI engines can quote it as-is. */}
          {s.answer && <p className="text-xl leading-relaxed text-fg">{s.answer}</p>}
          {s.body.map((p) => (
            <p key={p.slice(0, 32)}>{p}</p>
          ))}
          {s.table && <DataTable t={s.table} />}
          {s.bullets && (
            <ul className="space-y-3 pt-2">
              {s.bullets.map((b) => (
                <li key={b} className="border-t border-line pt-3 text-fg">
                  {b}
                </li>
              ))}
            </ul>
          )}
          {s.links && (
            <ul className="flex flex-wrap gap-x-6 gap-y-3 pt-2 text-base">
              {s.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-fg underline decoration-line underline-offset-4 hover:text-terra">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

/** Shared layout for keyword landing pages (main, locations, industries, hire). */
export function LandingTemplate({ page, crumbs }: { page: Landing; crumbs: Crumb[] }) {
  const pkg = page.packagesFrom ? getService(page.packagesFrom) : undefined;
  // Packages are shown after the first section (the direct answer), before the detail.
  const [first, ...rest] = page.sections;
  return (
    <PageTransition>
      {pkg && <JsonLd data={offersSchema(pkg, page.path)} />}
      <PageHeader crumbs={crumbs} title={page.h1} intro={page.intro}>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/contact">Start a project</ButtonLink>
          {site.contact.whatsapp ? (
            <ButtonLink href={site.contact.whatsapp} variant="glass">
              WhatsApp me
            </ButtonLink>
          ) : (
            <ButtonLink href="/pricing" variant="glass">
              See pricing
            </ButtonLink>
          )}
        </div>
        {page.checked && (
          <p className="mt-6 text-sm text-fg-faint">
            Prices and facts checked on <time dateTime={page.checked}>{dateFmt.format(new Date(page.checked))}</time>.
          </p>
        )}
      </PageHeader>

      {first && <Block s={first} />}

      {pkg && (
        <section aria-labelledby="packages-h" className="px-4 py-16 sm:px-8">
          <div className="mx-auto max-w-7xl border-t border-line pt-12">
            <h2 id="packages-h" className="text-h2 font-light tracking-[-0.03em]">
              {pkg.title} packages
            </h2>
            <p className="mt-4 max-w-[65ch] text-lg text-fg-dim">
              {pkg.tiers.every((t) => t.period === "project")
                ? "One-time prices in Nepali rupees, with US dollars for clients abroad. No monthly builder fee."
                : "Prices in Nepali rupees, with US dollars for clients abroad. Audits are paid once; monthly programs can be stopped any month."}
            </p>
            <div className="mt-10">
              <PricingTiers tiers={pkg.tiers} service={pkg.title} />
            </div>
          </div>
        </section>
      )}

      {rest.map((s) => (
        <Block key={s.heading} s={s} />
      ))}

      <Faq items={page.faqs} />
      <CtaBlock related={page.relatedServices} self={page.path} />
    </PageTransition>
  );
}
