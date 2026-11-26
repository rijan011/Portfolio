"use client";

import { useActionState, useEffect } from "react";
import { track } from "@/components/analytics/Analytics";
import { useSearchParams } from "next/navigation";
import { services } from "@/content/services";
import { sendEnquiry, type ContactState } from "./actions";

const budgets = [
  "Under NPR 50,000",
  "NPR 50,000 to 1,50,000",
  "NPR 1,50,000 to 5,00,000",
  "NPR 5,00,000+",
  "USD, international project",
  "Not sure yet",
];

const field =
  "mt-2 block w-full rounded-2xl border border-line bg-surface/60 px-4 py-3 text-fg placeholder:text-fg-faint " +
  "transition-colors hover:border-fg/30 focus:border-terra focus:outline-none focus-visible:ring-2 focus-visible:ring-terra/50 aria-[invalid=true]:border-[#b4532a]";
const label = "block text-[0.9375rem] font-medium";
const errorCls = "mt-2 text-sm text-[#9a3412]";

const initial: ContactState = { ok: false, message: "" };

export function ContactForm({ defaultService = "", defaultPackage = "" }: { defaultService?: string; defaultPackage?: string }) {
  const [state, action, pending] = useActionState(sendEnquiry, initial);
  const v = state.values ?? {};
  const e = state.errors ?? {};
  // Analytics: a sent enquiry is the site's main conversion.
  useEffect(() => {
    if (state.ok) track("generate_lead", { form: "contact" });
  }, [state.ok]);

  if (state.ok) {
    return (
      <div role="status" className="glass rounded-lg p-8 sm:p-10">
        <p className="text-h3 font-normal">{state.message}</p>
        <p className="mt-3 text-fg-dim">Meanwhile, you might like the pricing page or recent work.</p>
      </div>
    );
  }

  const serviceDefault = v.service ?? defaultService;
  const msgDefault = v.message ?? (defaultPackage ? `I'm interested in the ${defaultPackage} package.\n\n` : "");

  return (
    // key: React resets the form after the action; remounting with the returned values
    // re-applies every field's defaultValue (including the two selects).
    <form key={JSON.stringify(v)} action={action} noValidate className="glass grid gap-6 rounded-lg p-6 sm:grid-cols-2 sm:p-10">
      {/* Honeypot */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Company website
          <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <label htmlFor="name" className={label}>
          Your name
        </label>
        <input id="name" name="name" autoComplete="name" required defaultValue={v.name} aria-invalid={!!e.name} aria-describedby={e.name ? "name-err" : undefined} className={field} />
        {e.name && <p id="name-err" className={errorCls}>{e.name}</p>}
      </div>

      <div>
        <label htmlFor="email" className={label}>
          Email
        </label>
        <input id="email" name="email" type="email" autoComplete="email" required defaultValue={v.email} aria-invalid={!!e.email} aria-describedby={e.email ? "email-err" : undefined} className={field} />
        {e.email && <p id="email-err" className={errorCls}>{e.email}</p>}
      </div>

      <div>
        <label htmlFor="phone" className={label}>
          Phone or WhatsApp <span className="font-normal text-fg-faint">(optional)</span>
        </label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" defaultValue={v.phone} className={field} />
      </div>

      <div>
        <label htmlFor="service" className={label}>
          What do you need?
        </label>
        <select id="service" name="service" defaultValue={serviceDefault} className={field}>
          <option value="">Choose a service</option>
          {services.map((s) => (
            <option key={s.slug} value={s.title}>
              {s.title}
            </option>
          ))}
          <option value="Something else">Something else</option>
        </select>
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="budget" className={label}>
          Budget
        </label>
        <select id="budget" name="budget" defaultValue={v.budget ?? ""} className={field}>
          <option value="">Choose a range</option>
          {budgets.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="message" className={label}>
          About the project
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          defaultValue={msgDefault}
          placeholder="What does your business do, and what should the website or SEO achieve?"
          aria-invalid={!!e.message}
          aria-describedby={e.message ? "message-err" : undefined}
          className={`${field} resize-y`}
        />
        {e.message && <p id="message-err" className={errorCls}>{e.message}</p>}
      </div>

      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex min-h-12 items-center rounded-full bg-terra px-7 font-medium text-bg transition-[background-color,transform] duration-200 hover:bg-terra-hover active:scale-[0.97] disabled:cursor-wait disabled:opacity-60"
        >
          {pending ? "Sending…" : "Send enquiry"}
        </button>
        <p className="text-sm text-fg-faint">I reply within one business day.</p>
      </div>

      {state.message && !state.ok && (
        <p role="alert" className="rounded-2xl border border-[#b4532a]/40 bg-[#b4532a]/10 px-4 py-3 text-[0.9375rem] sm:col-span-2">
          {state.message}
        </p>
      )}
    </form>
  );
}

/** Reads ?service= and ?package= from pricing / service links. */
export function ContactFormFromParams() {
  const params = useSearchParams();
  return <ContactForm defaultService={params.get("service") ?? ""} defaultPackage={params.get("package") ?? ""} />;
}
