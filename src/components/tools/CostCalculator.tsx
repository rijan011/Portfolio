"use client";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { useId, useState } from "react";

/** One package the calculator can recommend (built on the server from content/services.ts). */
export type CalcPackage = {
  key: string;
  name: string;
  service: string;
  serviceSlug: string;
  npr: string;
  usd: string;
  features: string[];
  /** Typical 2026 price band in Nepal for this kind of site (from the website cost guide). */
  market: string;
};

type Kind = "site" | "store" | "app";
type Pages = "1" | "5" | "12" | "15" | "more";

const kinds: { v: Kind; label: string }[] = [
  { v: "site", label: "Business website" },
  { v: "store", label: "Online store" },
  { v: "app", label: "Web app or dashboard" },
];
const pageOpts: { v: Pages; label: string }[] = [
  { v: "1", label: "1 page" },
  { v: "5", label: "Up to 5" },
  { v: "12", label: "Up to 12" },
  { v: "15", label: "Up to 15" },
  { v: "more", label: "More than 15" },
];

function pick(kind: Kind, pages: Pages, blog: boolean, custom: boolean): { key: string; quote?: boolean } {
  if (kind === "app") return { key: "product" };
  if (kind === "store") return { key: custom ? "custom-store" : "commerce" };
  if (custom) return { key: "product" };
  if (pages === "more") return { key: "growth", quote: true };
  if (pages === "15") return { key: "growth" };
  if (pages === "12" || blog) return { key: "professional" };
  if (pages === "5") return { key: "business" };
  return { key: "starter" };
}

function Choice<T extends string>({
  legend,
  name,
  options,
  value,
  onChange,
}: {
  legend: string;
  name: string;
  options: { v: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <fieldset>
      <legend className="text-sm text-fg-faint">{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o.v}
            className="cursor-pointer rounded-full border border-line px-4 py-2 text-sm text-fg-dim transition-colors has-[:checked]:border-terra has-[:checked]:text-fg has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-terra hover:border-fg/40"
          >
            <input type="radio" name={name} value={o.v} checked={value === o.v} onChange={() => onChange(o.v)} className="sr-only" />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function YesNo({ legend, name, value, onChange }: { legend: string; name: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <Choice
      legend={legend}
      name={name}
      options={[
        { v: "no", label: "No" },
        { v: "yes", label: "Yes" },
      ]}
      value={value ? "yes" : "no"}
      onChange={(v) => onChange(v === "yes")}
    />
  );
}

/** Answers four questions, then recommends one of the published packages with its real price. */
export function CostCalculator({ packages }: { packages: CalcPackage[] }) {
  const id = useId();
  const [kind, setKind] = useState<Kind>("site");
  const [pages, setPages] = useState<Pages>("5");
  const [blog, setBlog] = useState(false);
  const [custom, setCustom] = useState(false);

  const { key, quote } = pick(kind, pages, blog, custom);
  const p = packages.find((x) => x.key === key)!;

  return (
    <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr]">
      <form className="space-y-8" onSubmit={(e) => e.preventDefault()} aria-describedby={`${id}-result`}>
        <Choice legend="What do you need?" name={`${id}-kind`} options={kinds} value={kind} onChange={setKind} />
        {kind === "site" && (
          <>
            <Choice legend="How many pages?" name={`${id}-pages`} options={pageOpts} value={pages} onChange={setPages} />
            <YesNo legend="Do you want a blog or news section you can update?" name={`${id}-blog`} value={blog} onChange={setBlog} />
          </>
        )}
        {kind !== "app" && (
          <YesNo
            legend={
              kind === "store"
                ? "Do you need custom features (customer accounts, bookings, wholesale prices)?"
                : "Do you need logins, a dashboard or bookings?"
            }
            name={`${id}-custom`}
            value={custom}
            onChange={setCustom}
          />
        )}
      </form>

      <div id={`${id}-result`} aria-live="polite" className="rounded-lg border border-line bg-surface/50 p-7">
        <p className="text-sm text-fg-faint">Best fit</p>
        <p className="mt-2 text-h3 font-normal">
          {p.service}: {p.name}
        </p>
        <p className="mt-4 flex flex-wrap items-baseline gap-x-3">
          <span className="text-4xl font-light tracking-[-0.03em] text-fg">{quote ? `From ${p.npr.replace(/^From /, "")}` : p.npr}</span>
          <span className="text-fg-dim">{p.usd}, paid once</span>
        </p>
        {quote && <p className="mt-3 text-sm text-fg-dim">More than 15 pages is quoted after a short call.</p>}
        <ul className="mt-6 space-y-2 text-fg-dim">
          {p.features.map((f) => (
            <li key={f} className="border-t border-line pt-2">
              {f}
            </li>
          ))}
        </ul>
        <dl className="mt-6 space-y-3 text-sm">
          <div>
            <dt className="text-fg-faint">Typical price for this in Nepal (2026)</dt>
            <dd className="text-fg">{p.market}</dd>
          </div>
          <div>
            <dt className="text-fg-faint">Yearly running costs</dt>
            <dd className="text-fg">
              Domain about NPR 1,500 to 2,200 for .com (.com.np is free), hosting about NPR 2,000 to 5,000 on shared plans
            </dd>
          </div>
        </dl>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={`/contact?service=${encodeURIComponent(`${p.service}: ${p.name}`)}`}>Get an exact quote</ButtonLink>
          <ButtonLink href={`/services/${p.serviceSlug}`} variant="glass">
            See what&apos;s included
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
