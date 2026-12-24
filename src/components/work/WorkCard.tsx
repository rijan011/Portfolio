import Link from "next/link";
import type { Project } from "@/content/projects";
import { SitePreview } from "./SitePreview";

/** A project with its live scroll-through recording, title, stack and links. */
export function WorkCard({ p, headingLevel = "h3", priority = false }: { p: Project; headingLevel?: "h2" | "h3"; priority?: boolean }) {
  const H = headingLevel;
  return (
    <article className="group min-w-0">
      {p.preview && (
        <SitePreview title={p.title} src={p.preview.desktop} poster={p.preview.poster} url={p.url} label={p.preview.label} href={`/work/${p.slug}`} priority={priority} />
      )}
      <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
        <H className="text-xl">
          <Link href={`/work/${p.slug}`} className="transition-colors hover:text-terra">
            {p.title}
          </Link>
        </H>
        <span className="text-sm text-fg-faint">
          {p.kind}, {p.year}
        </span>
      </div>
      <p className="mt-2 max-w-[60ch] text-fg-dim">{p.summary}</p>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
        <ul className="flex flex-wrap gap-1.5" aria-label="Built with">
          {p.stack.slice(0, 4).map((s) => (
            <li key={s} className="chip">
              {s}
            </li>
          ))}
        </ul>
        <span className="flex gap-4 text-sm">
          <Link href={`/work/${p.slug}`} className="underline decoration-line underline-offset-4 transition-colors hover:text-terra">
            Case study
          </Link>
          {p.url ? (
            <a
              href={p.url}
              target="_blank"
              rel="noopener"
              className="underline decoration-line underline-offset-4 transition-colors hover:text-terra"
            >
              Visit live site ↗<span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : (
            <span className="text-fg-faint">{p.handedOver ? "Run by its own team" : p.status === "live" ? "Live" : p.practice ? "Practice build" : "Not public yet"}</span>
          )}
        </span>
      </div>
    </article>
  );
}
