import type { QA } from "@/content/services";
import { JsonLd, faqSchema } from "@/lib/jsonld";

/** Accessible FAQ (native <details>, works without JS) + FAQPage schema. */
export function Faq({ items, heading = "Questions people ask", id = "faq" }: { items: QA[]; heading?: string; id?: string }) {
  if (!items.length) return null;
  return (
    <section aria-labelledby={`${id}-h`} className="px-4 py-24 sm:px-8">
      <JsonLd data={faqSchema(items)} />
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1.6fr]">
        <h2 id={`${id}-h`} className="text-h2 font-light tracking-[-0.03em] text-balance">
          {heading}
        </h2>
        <div className="border-t border-line">
          {items.map((f) => (
            <details key={f.q} className="group border-b border-line">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium marker:hidden [&::-webkit-details-marker]:hidden">
                {f.q}
                <span
                  aria-hidden="true"
                  className="relative size-4 shrink-0 before:absolute before:top-1/2 before:left-0 before:h-px before:w-4 before:bg-terra after:absolute after:top-0 after:left-1/2 after:h-4 after:w-px after:bg-terra after:transition-transform after:duration-300 group-open:after:scale-y-0"
                />
              </summary>
              <p className="max-w-[65ch] pb-6 text-fg-dim">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
