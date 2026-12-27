import Link from "next/link";
import { nav, site } from "@/content/site";
import { services } from "@/content/services";
import { landingsIn } from "@/content/landings";
import { posts } from "@/content/posts";
import { ButtonLink } from "@/components/ui/ButtonLink";

const socialLabels: Record<keyof typeof site.socials, string> = {
  github: "GitHub",
  linkedin: "LinkedIn",
  x: "X",
  instagram: "Instagram",
  dribbble: "Dribbble",
  youtube: "YouTube",
};

const linkCls = "text-fg-dim transition-colors duration-200 hover:text-fg";

export function Footer() {
  return (
    <footer className="relative z-10 bg-bg border-t border-line px-4 pt-24 pb-8 sm:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Closing statement */}
        <div className="max-w-4xl">
          <h2 className="text-h1 font-light tracking-[-0.03em] text-balance">
            Your website should be your best salesperson. Let&apos;s make it one.
          </h2>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/contact">Start a project</ButtonLink>
            <ButtonLink href={site.contact.phoneHref} variant="glass">
              {`Call ${site.contact.phone}`}
            </ButtonLink>
          </div>
        </div>

        <div className="mt-24 grid gap-12 border-t border-line pt-12 sm:grid-cols-2 lg:grid-cols-[1.2fr_repeat(5,1fr)]">
          {/* NAP block: identical name/area/phone everywhere helps local SEO */}
          <address className="not-italic">
            <p className="font-normal">{site.name}</p>
            <p className="mt-1 text-fg-dim">{site.role}</p>
            <p className="mt-1 text-fg-dim">
              Founder of{" "}
              <a href={site.company.url} className="text-fg underline decoration-line underline-offset-4 hover:text-terra">
                {site.company.name}
              </a>
            </p>
            <p className="mt-4 text-fg-dim">
              {site.location.city}, {site.location.country}
            </p>
            <a href={site.contact.phoneHref} className={`mt-1 block ${linkCls}`}>
              {site.contact.phone}
            </a>
            {site.contact.whatsapp && (
              <a href={site.contact.whatsapp} target="_blank" rel="noopener" className={`mt-1 block ${linkCls}`}>
                WhatsApp
              </a>
            )}
            {site.contact.email && (
              <a href={`mailto:${site.contact.email}`} className={`mt-1 block ${linkCls}`}>
                {site.contact.email}
              </a>
            )}
          </address>

          <nav aria-label="Services">
            <p className="text-sm text-fg-faint">Services</p>
            <ul className="mt-4 space-y-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className={linkCls}>
                    {s.title}
                  </Link>
                </li>
              ))}
              {[...landingsIn("industries"), ...landingsIn("hire")].map((l) => (
                <li key={l.path}>
                  <Link href={l.path} className={linkCls}>
                    {l.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Across Nepal">
            <p className="text-sm text-fg-faint">Across Nepal</p>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/best-web-developer-nepal" className={linkCls}>
                  Best web developer in Nepal
                </Link>
              </li>
              <li>
                <Link href="/full-stack-developer-nepal" className={linkCls}>
                  Full-stack developer
                </Link>
              </li>
              <li>
                <Link href="/seo-expert-nepal" className={linkCls}>
                  SEO expert in Nepal
                </Link>
              </li>
              <li>
                <Link href="/tools/website-cost-calculator" className={linkCls}>
                  Website cost calculator
                </Link>
              </li>
              <li>
                <Link href="/tools" className={linkCls}>
                  Free tools
                </Link>
              </li>
              <li>
                <Link href="/cheap-website-builder-nepal" className={linkCls}>
                  Affordable websites
                </Link>
              </li>
              <li>
                <Link href="/seo-aeo-geo-services-nepal" className={linkCls}>
                  SEO, AEO &amp; GEO
                </Link>
              </li>
              {landingsIn("locations").map((l) => (
                <li key={l.path}>
                  <Link href={l.path} className={linkCls}>
                    {l.navLabel.replace("Website developer in ", "")}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Guides">
            <p className="text-sm text-fg-faint">Guides</p>
            <ul className="mt-4 space-y-2">
              {posts.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`} className={linkCls} lang={p.lang === "ne" ? "ne" : undefined}>
                    {p.title.split(/[:(]/)[0].trim()}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Site">
            <p className="text-sm text-fg-faint">Site</p>
            <ul className="mt-4 space-y-2">
              {[...nav, { label: "Contact", href: "/contact" }].map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className={linkCls}>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Social profiles">
            <p className="text-sm text-fg-faint">Elsewhere</p>
            <ul className="mt-4 space-y-2">
              {(Object.keys(site.socials) as (keyof typeof site.socials)[]).map((k) => (
                <li key={k}>
                  <a href={site.socials[k]} target="_blank" rel="noopener me" className={linkCls}>
                    {socialLabels[k]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Oversized wordmark, Casa Momo style */}
        {/* Decorative: drawn as SVG so it reads as a graphic, not low-contrast text */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 1000 300" preserveAspectRatio="xMinYMin meet"
          className="mt-24 w-full max-w-5xl select-none"
          fill="currentColor"
          style={{ color: "rgb(20 21 7 / 0.06)" }}
        >
          <text x="0" y="128" fontSize="150" fontFamily="var(--font-marcellus)">
            RIJAN
          </text>
          <text x="0" y="276" fontSize="150" fontFamily="var(--font-marcellus)">
            BHATTARAI
          </text>
        </svg>

        <div className="mt-8 flex flex-col justify-between gap-2 text-sm text-fg-faint sm:flex-row">
          <p>© {site.copyrightYear} {site.name}. Built in Kathmandu with Next.js.</p>
          <p>Websites engineered to be found.</p>
        </div>
      </div>
    </footer>
  );
}
