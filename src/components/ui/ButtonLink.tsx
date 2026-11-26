import Link from "next/link";
import { RollText } from "./RollText";

type Variant = "solid" | "glass" | "light";

// Casa Momo button: small radius, compact, with a ↗ mark.
const base =
  "roll-host inline-flex min-h-11 items-center justify-center gap-2 rounded-[5px] px-4 text-[0.9375rem] " +
  "transition-[background-color,color,box-shadow,transform] duration-200 ease-out-expo active:scale-[0.97] " +
  "aria-disabled:pointer-events-none aria-disabled:opacity-40";

const variants: Record<Variant, string> = {
  /** Primary: dark ink on the light theme */
  solid: "bg-fg text-bg hover:bg-terra",
  /** Secondary: quiet outline */
  glass: "bg-transparent text-fg ring-1 ring-fg/20 hover:bg-fg/[0.06] hover:ring-fg/35",
  /** For use over the hero photo */
  light: "bg-ivory text-night hover:bg-white",
};

type Props = {
  href: string;
  children: string;
  variant?: Variant;
  className?: string;
  external?: boolean;
  arrow?: boolean;
};

export function ButtonLink({ href, children, variant = "solid", className = "", external, arrow = true }: Props) {
  const cls = `${base} ${variants[variant]} ${className}`;
  const inner = (
    <>
      <RollText text={children} />
      {arrow && (
        <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3" fill="none" stroke="currentColor" strokeWidth="1.4">
          <path d="M3 9 9 3M4 3h5v5" />
        </svg>
      )}
    </>
  );
  if (external || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
