import Link from "next/link";
import { getService } from "@/content/services";
import { posts } from "@/content/posts";
import { ButtonLink } from "./ButtonLink";

/** End-of-page next step + related service links (internal linking for SEO). */
export function CtaBlock({
  title,
  related = [],
  self,
}: {
  title?: string;
  related?: string[];
  /** Path of the current page, so it never links to itself. */
  self?: string;
}) {
  const rel = related.map(getService).filter((s) => !!s);
  // Guides on the same topics as the related services (internal links into the blog).
  const guides = posts
    .filter((p) => p.related.some((r) => related.includes(r)))
    .slice(0, 3);
  // The two pages that matter most for each kind of work (one clear page per search).
  const main = [
    ...(related.some((r) => r.includes("seo") || r.includes("search")) ? [{ href: "/seo-expert-nepal", label: "SEO expert in Nepal" }] : []),
    ...(related.some((r) => r.includes("development")) ? [{ href: "/full-stack-developer-nepal", label: "Full-stack developer in Nepal" }] : []),
  ].filter((l) => l.href !== self);
  return (
    <section className="px-4 py-24 sm:px-8">
      <div className="glass mx-auto grid max-w-7xl gap-10 rounded-lg p-8 sm:p-14 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 className="text-h2 font-light tracking-[-0.03em] text-balance">
            {title ??
              "Tell me about your project. I reply within one business day."}
          </h2>
          <div className="mt-8">
            <ButtonLink href="/contact">Start a project</ButtonLink>
          </div>
        </div>
        {(rel.length > 0 || guides.length > 0) && (
          <div className="grid gap-10">
            {rel.length > 0 && (
              <nav aria-label="Related services">
                <p className="text-sm text-fg-faint">Related services</p>
                <ul className="mt-4">
                  {rel.map((s) => (
                    <li key={s.slug} className="border-t border-line">
                      <Link
                        href={`/services/${s.slug}`}
                        className="block py-4 text-lg transition-colors hover:text-terra"
                      >
                        {s.title}
                      </Link>
                    </li>
                  ))}
                  {main.map((l) => (
                    <li key={l.href} className="border-t border-line">
                      <Link href={l.href} className="block py-4 text-lg transition-colors hover:text-terra">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
            {guides.length > 0 && (
              <nav aria-label="Related guides">
                <p className="text-sm text-fg-faint">Related guides</p>
                <ul className="mt-4">
                  {guides.map((g) => (
                    <li key={g.slug} className="border-t border-line">
                      <Link
                        href={`/blog/${g.slug}`}
                        className="block py-4 text-lg transition-colors hover:text-terra"
                        lang={g.lang === "ne" ? "ne" : undefined}
                      >
                        {g.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
