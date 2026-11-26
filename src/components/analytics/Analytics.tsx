"use client";

import Script from "next/script";
import { useEffect } from "react";

/**
 * Google Analytics 4, loaded only when NEXT_PUBLIC_GA_ID is set (e.g. G-XXXXXXX).
 * Page views on client navigation are recorded by GA4's "page changes based on browser
 * history events" setting (on by default).
 *
 * Key events (Admin -> Events -> mark as key event in GA4):
 *   click_whatsapp, click_call, click_email  -> any wa.me / tel: / mailto: link
 *   click_start_project                       -> any link to /contact
 *   generate_lead                             -> contact form sent (see ContactForm)
 * AI assistant referrals (chatgpt.com, perplexity.ai, gemini.google.com, copilot.microsoft.com)
 * show up in GA4 under Acquisition -> Traffic acquisition -> Session source.
 */
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

type Gtag = (...args: unknown[]) => void;

/** Send a GA4 event if analytics is loaded; a no-op otherwise. */
export function track(name: string, params: Record<string, unknown> = {}) {
  const g = (window as unknown as { gtag?: Gtag }).gtag;
  if (g) g("event", name, params);
}

export function Analytics() {
  useEffect(() => {
    if (!GA_ID) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      const href = a?.getAttribute("href") ?? "";
      if (!href) return;
      const from = { page_path: location.pathname, link_text: a?.textContent?.trim().slice(0, 60) };
      if (href.includes("wa.me/")) track("click_whatsapp", from);
      else if (href.startsWith("tel:")) track("click_call", from);
      else if (href.startsWith("mailto:")) track("click_email", from);
      else if (href === "/contact" || href.startsWith("/contact?")) track("click_start_project", from);
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  if (!GA_ID) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}
