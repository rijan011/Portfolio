import type { Tier } from "@/content/services";
import { ButtonLink } from "./ButtonLink";

/** Package cards. Prices shown in NPR with USD alongside for international clients. */
export function PricingTiers({ tiers, service }: { tiers: Tier[]; service: string }) {
  if (!tiers.length) return null;
  return (
    <ul className={`grid gap-4 ${tiers.length >= 4 ? "md:grid-cols-2 xl:grid-cols-4" : tiers.length === 3 ? "lg:grid-cols-3" : "md:grid-cols-2"}`}>
      {tiers.map((t) => (
        <li
          key={t.name}
          className={`flex flex-col rounded-lg border p-8 ${
            t.featured ? "border-terra/60 bg-terra/[0.07]" : "border-line"
          }`}
        >
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="text-h3 font-normal">{t.name}</h3>
            {t.featured && <span className="text-sm text-terra">Recommended</span>}
          </div>
          <p className="mt-6 font-numeral text-4xl leading-none">{t.npr}</p>
          <p className="mt-2 text-sm text-fg-faint">
            {t.usd} for international clients · {t.period === "month" ? "billed monthly" : "per project"}
          </p>
          <ul className="mt-8 space-y-3 text-[0.9375rem]">
            {t.features.map((f) => (
              <li key={f} className="border-t border-line pt-3 text-fg-dim">
                {f}
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-8">
            <ButtonLink
              href={`/contact?service=${encodeURIComponent(service)}&package=${encodeURIComponent(t.name)}`}
              variant={t.featured ? "solid" : "glass"}
              className="w-full"
            >
              {`Choose ${t.name}`}
            </ButtonLink>
          </div>
        </li>
      ))}
    </ul>
  );
}
