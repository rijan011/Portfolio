import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

/** Inner-page header: breadcrumbs, H1, intro paragraphs. */
export function PageHeader({
  crumbs,
  title,
  intro = [],
  children,
}: {
  crumbs: Crumb[];
  title: string;
  intro?: string[];
  children?: React.ReactNode;
}) {
  return (
    <header className="px-4 pt-36 pb-16 sm:px-8 sm:pt-44 sm:pb-24">
      <div className="mx-auto max-w-7xl">
        <Breadcrumbs items={crumbs} />
        <h1 className="mt-8 max-w-5xl text-h1 font-light tracking-[-0.03em] text-balance">{title}</h1>
        {intro.length > 0 && (
          <div className="mt-8 max-w-[65ch] space-y-5 text-lead text-fg-dim">
            {intro.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>
        )}
        {children && <div className="mt-10">{children}</div>}
      </div>
    </header>
  );
}
