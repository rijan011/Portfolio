"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { nav, site } from "@/content/site";
import { BadgeDollarSign, BriefcaseBusiness, CodeXml, IdCard, PenLine, type LucideIcon } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";

/**
 * Casa Momo header: serif wordmark on the left (hidden over the home hero,
 * where the giant name already sits), compact dark pill of links on the right
 * with a dark call-to-action.
 */
/** Icon each nav word turns into on hover / keyboard focus. */
const navIcons: Record<string, LucideIcon> = {
  "/work": BriefcaseBusiness, // portfolio of client projects
  "/services": CodeXml, // development + SEO work
  "/about-rijan-bhattarai": IdCard, // who Rijan is
  "/pricing": BadgeDollarSign, // packages and prices
  "/blog": PenLine, // written articles
};

export function Header() {
  const pathname = usePathname();
  const lenis = useLenis();
  const [open, setOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    menuButton.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, lenis, close]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const showMark = !isHome || pastHero || open;

  return (
    <>
      {/* Soft paper fade behind the header so scrolling content never collides with it */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-x-0 top-0 z-40 h-24 bg-gradient-to-b from-bg via-bg/85 to-transparent transition-opacity duration-500 sm:h-32 ${
          showMark && !open ? "opacity-100" : "opacity-0"
        }`}
      />
      {/* Hidden wordmark is also invisible to keyboard/AT (visibility). Wordmark lives in its own fixed layer; it only shows once the hero photo has scrolled away */}
      <div className="pointer-events-none fixed top-5 left-4 z-50 sm:top-8 sm:left-8">
        <Link
          href="/"
          aria-label={`${site.name}, home`}
          className={`font-serif text-[1.35rem] leading-none tracking-[0.02em] text-fg uppercase transition-opacity duration-500 sm:text-[1.6rem] ${
            showMark ? "pointer-events-auto visible opacity-100" : "invisible opacity-0"
          }`}
        >
          {site.name}
        </Link>
      </div>
      <header className="pointer-events-none fixed top-0 right-0 z-50 flex justify-end px-4 pt-5 sm:px-8 sm:pt-8">
        <nav aria-label="Primary" className="glass pointer-events-auto flex items-center gap-1 rounded-[6px] p-1">
          <ul className="hidden items-center md:flex">
            {nav.map((item) => {
              const Icon = navIcons[item.href];
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="icon-swap block rounded-[4px] px-3 py-2 text-[0.9375rem] text-fg/80 transition-colors hover:text-fg aria-[current=page]:text-fg"
                  >
                    <span className="icon-swap-text">{item.label}</span>
                    {Icon && <Icon aria-hidden="true" className="icon-swap-icon" size={19} strokeWidth={1.6} />}
                  </Link>
                </li>
              );
            })}
          </ul>
          <span className="hidden sm:contents">
            <ButtonLink href="/contact" className="min-h-9 py-1.5">
              Hire me
            </ButtonLink>
          </span>
          <button
            ref={menuButton}
            type="button"
            className="inline-flex min-h-10 items-center rounded-[4px] px-3 text-[0.9375rem] text-fg hover:bg-fg/10 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </nav>
      </header>

      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        hidden={!open}
        className="glass glass-strong fixed inset-0 z-40 flex flex-col justify-between px-6 pt-28 pb-10 md:hidden"
      >
        <ul className="space-y-1">
          {[...nav, { label: "Contact", href: "/contact" }].map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={close}
                aria-current={isActive(item.href) ? "page" : undefined}
                className="block py-1 text-h1 text-fg-dim aria-[current=page]:text-fg"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="space-y-1 text-fg-dim">
          <p>
            {site.location.city}, {site.location.country}
          </p>
          <a href={site.contact.phoneHref} className="block text-fg">
            {site.contact.phone}
          </a>
        </div>
      </div>
    </>
  );
}
