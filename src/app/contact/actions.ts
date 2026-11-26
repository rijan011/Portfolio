"use server";

import { site } from "@/content/site";

export type ContactState = {
  ok: boolean;
  message: string;
  errors?: Partial<Record<"name" | "email" | "message", string>>;
  values?: Record<string, string>;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Sends an enquiry to Rijan's inbox.
 *   1. Formspree (https://formspree.io): endpoint in site.contact.formspree, or FORMSPREE_ENDPOINT
 *      to override it. Submissions appear in the Formspree dashboard and arrive by email.
 *   2. Resend, only if no Formspree endpoint is set (RESEND_API_KEY, CONTACT_TO, CONTACT_FROM).
 * Sent from the server, so it works without JavaScript and the visitor never leaves the page.
 */
export async function sendEnquiry(_prev: ContactState, form: FormData): Promise<ContactState> {
  const get = (k: string) => String(form.get(k) ?? "").trim();
  const values = {
    name: get("name"),
    email: get("email"),
    phone: get("phone"),
    service: get("service"),
    budget: get("budget"),
    message: get("message"),
  };

  // Honeypot: real people never fill this hidden field.
  if (get("company_website")) return { ok: true, message: "Thanks, your message is on its way." };

  const errors: ContactState["errors"] = {};
  if (values.name.length < 2) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(values.email)) errors.email = "Please enter a valid email so I can reply.";
  if (values.message.length < 20) errors.message = "A couple of sentences about the project helps (20+ characters).";
  if (Object.keys(errors).length) return { ok: false, message: "Please fix the highlighted fields.", errors, values };

  const subject = `New enquiry: ${values.service || "Website"} from ${values.name}`;
  const failed: ContactState = {
    ok: false,
    message: `Something went wrong sending your message. Please try again, or call or WhatsApp ${site.contact.phone}.`,
    values,
  };

  const formspree = process.env.FORMSPREE_ENDPOINT || site.contact.formspree;
  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;

  if (formspree) {
    try {
      const res = await fetch(formspree, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name,
          email: values.email, // Formspree uses this as the reply-to address
          phone: values.phone || "-",
          service: values.service || "-",
          budget: values.budget || "-",
          message: values.message,
          _subject: subject,
          page: "rijanbhattarai.com.np/contact",
        }),
        signal: AbortSignal.timeout(10_000),
      });
      if (!res.ok) {
        const detail = await res.text().catch(() => "");
        console.error(`Formspree ${res.status}: ${detail.slice(0, 300)}`);
        return failed;
      }
    } catch (e) {
      console.error("Formspree request failed", e);
      return failed;
    }
  } else if (RESEND_API_KEY && CONTACT_TO && CONTACT_FROM) {
    const text = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      `Phone: ${values.phone || "-"}`,
      `Service: ${values.service || "-"}`,
      `Budget: ${values.budget || "-"}`,
      "",
      values.message,
    ].join("\n");
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from: CONTACT_FROM, to: [CONTACT_TO], reply_to: values.email, subject, text }),
      });
      if (!res.ok) throw new Error(`Resend ${res.status}`);
    } catch {
      return failed;
    }
  } else {
    return {
      ok: false,
      message: `The form isn't connected yet. Please call or WhatsApp ${site.contact.phone} and I'll reply the same day.`,
      values,
    };
  }

  return { ok: true, message: "Thanks! Your message is in. I'll reply within one business day." };
}
