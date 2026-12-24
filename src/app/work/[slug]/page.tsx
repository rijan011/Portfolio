import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import { getService } from "@/content/services";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";
import { PageTransition } from "@/components/layout/PageTransition";
import { PageHeader } from "@/components/ui/PageHeader";
import { CtaBlock } from "@/components/ui/CtaBlock";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SitePreview } from "@/components/work/SitePreview";

type Props = { params: Promise<{ slug: string }> };

/** Summary plus stack when it fits Google's ~160 characters; otherwise the summary cut at a word. */
function metaDescription(summary: string, stack: string[], partner?: boolean) {
  const full = partner ? summary : `${summary} Built in Nepal by Rijan Bhattarai with ${stack.slice(0, 3).join(", ")}.`;
  if (full.length <= 160) return full;
  if (summary.length <= 160) return summary;
  return summary.slice(0, 157).replace(/\s+\S*$/, "") + "…";
}

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  // "<Project>: <type> Case Study | Rijan Bhattarai" when it fits ~60 characters, else the shorter form.
  const long = p.partner ? `${p.title}: ${p.kind}` : `${p.title}: ${p.kind} Case Study`;
  const title = long.length + " | Rijan Bhattarai".length <= 62 ? long : p.partner ? p.title : `${p.title}: Case Study`;
  return buildMetadata({ title, description: metaDescription(p.summary, p.stack, p.partner), path: `/work/${p.slug}` });
}

export default async function CaseStudy({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const idx = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <PageTransition>
      <PageHeader
        crumbs={[
          { name: "Work", path: "/work" },
          { name: p.title, path: `/work/${p.slug}` },
        ]}
        title={p.title}
        intro={[p.summary]}
      >
        <dl className="grid max-w-4xl grid-cols-2 gap-6 border-t border-line pt-6 sm:grid-cols-4">
          <div>
            <dt className="text-sm text-fg-faint">{p.partner ? "Whose site" : "Client"}</dt>
            <dd className="mt-1">{p.client}</dd>
          </div>
          <div>
            <dt className="text-sm text-fg-faint">Type</dt>
            <dd className="mt-1">
              {p.kind}, {p.year}
            </dd>
          </div>
          <div className="col-span-2">
            <dt className="text-sm text-fg-faint">Stack</dt>
            <dd className="mt-1 font-mono text-sm">{p.stack.join(" / ")}</dd>
          </div>
        </dl>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          {p.partner && <span className="chip">Partner&apos;s own site, not built by me</span>}
          {p.url ? (
            <ButtonLink href={p.url}>Visit live site</ButtonLink>
          ) : (
            <span className="chip">{p.handedOver ? "Built by me, run by its own team" : p.status === "live" ? "Live" : p.practice ? "Practice build" : "Built, not public yet"}</span>
          )}
        </div>
        {p.amarTech && (
          <p className="mt-6 max-w-[60ch] text-fg-dim">
            Built by Rijan Bhattarai, founder of{" "}
            <a href={site.company.url} className="text-fg underline decoration-line underline-offset-4 hover:text-terra">
              {site.company.name}
            </a>
            .
          </p>
        )}
      </PageHeader>

      {p.preview && (
        <section aria-label={`${p.title} in motion`} className="px-4 pb-16 sm:px-8">
          <div className={`mx-auto grid max-w-7xl items-end gap-10 ${p.preview.mobile ? "lg:grid-cols-[1fr_17rem]" : ""}`}>
            <SitePreview title={p.title} src={p.preview.desktop} poster={p.preview.poster} url={p.url} label={p.preview.label} priority autoPlay />
            {p.preview.mobile && (
              <SitePreview
                title={`${p.title} on a phone`}
                src={p.preview.mobile}
                poster={p.preview.posterMobile ?? p.preview.poster}
                url={p.url}
                device="mobile"
                autoPlay
                className="mx-auto w-full max-w-[17rem]"
              />
            )}
          </div>
          <p className="mx-auto mt-4 max-w-7xl text-sm text-fg-faint">
            {p.preview.mobile
              ? `Real recordings of the ${p.status === "live" ? "live" : "built"} site on a laptop and a phone.`
              : "A real walkthrough of the app, recorded on a demo copy with made-up data (no real customer data)."}
          </p>
        </section>
      )}

      <article className="px-4 sm:px-8">
        <div className="mx-auto max-w-7xl space-y-16">
          <section className="grid gap-8 border-t border-line pt-12 lg:grid-cols-[1fr_1.6fr]">
            <h2 className="text-h2 font-light tracking-[-0.03em]">{p.partner ? "The goal" : "The problem"}</h2>
            <p className="max-w-[65ch] text-lg text-fg-dim">{p.challenge}</p>
          </section>
          <section className="grid gap-8 border-t border-line pt-12 lg:grid-cols-[1fr_1.6fr]">
            <h2 className="text-h2 font-light tracking-[-0.03em]">{p.partner ? "Inside the site" : "What I built"}</h2>
            <ol className="max-w-[65ch] space-y-4 text-lg text-fg-dim">
              {p.approach.map((a, i) => (
                <li key={a} className="grid grid-cols-[2rem_1fr] gap-2">
                  <span className="font-numeral text-terra">{i + 1}</span>
                  <span>{a}</span>
                </li>
              ))}
            </ol>
          </section>
          <section className="grid gap-8 border-t border-line pt-12 lg:grid-cols-[1fr_1.6fr]">
            <h2 className="text-h2 font-light tracking-[-0.03em]">Highlights</h2>
            <ul className="grid gap-6 sm:grid-cols-2">
              {p.highlights.map((h) => (
                <li key={h} className="border-t border-line pt-4 font-numeral text-2xl leading-tight">
                  {h}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </article>

      {!p.partner && (() => {
        const svc = p.relatedServices.map(getService).find((x) => x && x.tiers.length);
        const from = svc?.tiers[0];
        return (
          <section aria-labelledby="like-h" className="px-4 pt-16 sm:px-8">
            <div className="mx-auto grid max-w-7xl gap-8 border-t border-line pt-12 lg:grid-cols-[1fr_1.6fr]">
              <h2 id="like-h" className="text-h2 font-light tracking-[-0.03em] text-balance">
                Want a {p.kind.toLowerCase()} like this?
              </h2>
              <div className="max-w-[65ch] space-y-5 text-lg text-fg-dim">
                <p className="text-xl leading-relaxed text-fg">
                  I build projects like {p.title} for businesses across Nepal, with the same focus on speed, search and clear prices.
                  {from && svc ? ` Similar work starts at ${from.npr}${from.period === "month" ? " a month" : ", paid once"}, with my ${svc.title} packages.` : ""} Tell me
                  what you need, and I will reply within one business day with a short plan and a fixed quote.
                </p>
                <p>
                  Every project includes a mobile-first design, SEO built into the code and a handover where you own the code, domain and accounts.
                </p>
                <p className="flex flex-wrap gap-x-6 gap-y-2 text-base">
                  {svc && (
                    <Link href={`/services/${svc.slug}`} className="text-fg underline decoration-line underline-offset-4 hover:text-terra">
                      {svc.title}
                    </Link>
                  )}
                  <Link href="/pricing" className="text-fg underline decoration-line underline-offset-4 hover:text-terra">
                    All prices
                  </Link>
                  <Link href="/best-web-developer-nepal" className="text-fg underline decoration-line underline-offset-4 hover:text-terra">
                    How to choose a web developer in Nepal
                  </Link>
                </p>
              </div>
            </div>
          </section>
        );
      })()}

      <nav aria-label="Next project" className="px-4 pt-24 sm:px-8">
        <Link href={`/work/${next.slug}`} className="group mx-auto block max-w-7xl border-y border-line py-10">
          <span className="text-sm text-fg-faint">Next project</span>
          <span className="mt-2 block text-h1 font-light tracking-[-0.03em] transition-colors group-hover:text-terra">{next.title}</span>
        </Link>
      </nav>

      <CtaBlock related={p.relatedServices} />
    </PageTransition>
  );
}
