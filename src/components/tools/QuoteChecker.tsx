"use client";

import { useState } from "react";
import { track } from "@/components/analytics/Analytics";
import { button, buttonQuiet } from "./fields";

type Item = { id: string; text: string; why: string; ask: string; must?: boolean };

const groups: { title: string; items: Item[] }[] = [
  {
    title: "Ownership",
    items: [
      { id: "domain", must: true, text: "The domain will be registered in my name", why: "Whoever holds the domain controls your address, even if you paid for it.", ask: "Will the domain be registered in my name, with my email and documents?" },
      { id: "hosting", must: true, text: "I get full access to the hosting account", why: "Without it you can't move the site if you change developer.", ask: "Will I get the main login for the hosting account?" },
      { id: "code", must: true, text: "The website files are mine after the final payment", why: "Some low prices only rent you the site.", ask: "Do I own the code, design and content once I've paid in full?" },
    ],
  },
  {
    title: "The work",
    items: [
      { id: "pages", must: true, text: "The number of pages is written down", why: "\"Complete website\" can mean three pages or thirty.", ask: "Which pages are included? Please list them." },
      { id: "features", must: true, text: "Special features are listed one by one", why: "Booking, payments and logins are the parts that change the price.", ask: "Which features are included, such as forms, booking or eSewa payments?" },
      { id: "content", text: "It says who writes the text and supplies photos", why: "Missing content is a common cause of delay.", ask: "Who writes the text and provides the photos?" },
      { id: "revisions", text: "The number of design changes is stated", why: "It stops arguments about what is free.", ask: "How many rounds of changes are included, and what does an extra round cost?" },
      { id: "seo", text: "Basic SEO setup is included", why: "Page titles, a sitemap and Search Console are far easier to do at launch.", ask: "Does the price include page titles, a sitemap and Google Search Console setup?" },
      { id: "date", must: true, text: "There is a delivery date", why: "\"Soon\" is not a date.", ask: "What is the delivery date, and what do you need from me to meet it?" },
    ],
  },
  {
    title: "Money",
    items: [
      { id: "total", must: true, text: "One total price, and whether VAT is included", why: "VAT is 13% in Nepal, so it changes the bill.", ask: "What is the total price, and does it include VAT?" },
      { id: "stages", must: true, text: "Payments are split into stages", why: "Paying everything first leaves you with no leverage.", ask: "Can we split the payment, with the last part after the site is live?" },
      { id: "yearly", must: true, text: "Yearly costs are listed", why: "Domain and hosting must be renewed every year.", ask: "What will I pay each year for domain, hosting and anything else?" },
    ],
  },
  {
    title: "After launch",
    items: [
      { id: "support", must: true, text: "Free support has a fixed length", why: "Small faults usually show up in the first weeks.", ask: "How long is free support after launch, and what does it cover?" },
      { id: "backup", text: "Someone is named for backups and updates", why: "Everyone assumes the other person does it.", ask: "Who makes backups and updates the site, and how often?" },
      { id: "training", text: "I'll be shown how to edit the site", why: "Otherwise you pay for every price or photo change.", ask: "Will you show me how to change text, prices and photos myself?" },
    ],
  },
];

const all = groups.flatMap((g) => g.items);

export function QuoteChecker() {
  const [ticked, setTicked] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const missing = all.filter((i) => !ticked.includes(i.id));
  const must = missing.filter((i) => i.must);
  const message = `Hello, before I accept the website quote I have a few questions:\n\n${missing.map((i, n) => `${n + 1}. ${i.ask}`).join("\n")}\n\nThank you.`;

  const toggle = (id: string) => {
    setCopied(false);
    setTicked((t) => (t.includes(id) ? t.filter((x) => x !== id) : [...t, id]));
  };

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      track("tool_quote_checker", { action: "copy", missing: missing.length });
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
      <form className="space-y-12" onSubmit={(e) => e.preventDefault()}>
        {groups.map((g) => (
          <fieldset key={g.title}>
            <legend className="text-h3 font-normal">{g.title}</legend>
            <ul className="mt-4 border-t border-line">
              {g.items.map((i) => (
                <li key={i.id} className="border-b border-line">
                  <label className="flex cursor-pointer gap-4 py-4">
                    <input type="checkbox" checked={ticked.includes(i.id)} onChange={() => toggle(i.id)} className="mt-1 size-5 shrink-0" />
                    <span>
                      <span className="block text-lg">{i.text}</span>
                      <span className="mt-1 block text-fg-dim">{i.why}</span>
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </fieldset>
        ))}
      </form>

      <div className="self-start rounded-lg border border-line bg-surface/50 p-7 lg:sticky lg:top-28">
        <div aria-live="polite">
          <p className="text-h3 font-normal" data-testid="verdict">
            {missing.length === 0
              ? "This quote covers everything"
              : must.length === 0
                ? "The essentials are covered"
                : `${must.length} essential ${must.length === 1 ? "point is" : "points are"} missing`}
          </p>
          <p className="mt-3 text-fg-dim">
            {missing.length === 0
              ? "Get it in writing, with both names and a date, before you pay."
              : must.length === 0
                ? "Ask about the rest, then get the answers in writing."
                : "Don't pay an advance until these are answered in writing."}
          </p>
        </div>
        {missing.length > 0 && (
          <>
            <h3 className="mt-8 font-medium">Questions to send your developer</h3>
            <ol data-lenis-prevent className="mt-3 max-h-80 list-decimal space-y-2 overflow-y-auto pl-5 text-fg-dim" tabIndex={0} aria-label="Questions to send your developer">
              {missing.map((i) => (
                <li key={i.id}>{i.ask}</li>
              ))}
            </ol>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" onClick={copy} className={button}>
                {copied ? "Copied" : "Copy questions"}
              </button>
              <a href={`https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener" className={buttonQuiet}>
                Share on WhatsApp
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
