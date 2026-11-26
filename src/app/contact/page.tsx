import type { Metadata } from "next";
import { Suspense } from "react";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";
import { PageTransition } from "@/components/layout/PageTransition";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactForm, ContactFormFromParams } from "./ContactForm";

export const metadata: Metadata = buildMetadata({
  title: "Contact | Hire a Web Developer & SEO Expert in Nepal",
  description:
    "Contact Rijan Bhattarai in Kathmandu for website development, technical SEO, local SEO or AI search optimization. Replies within one business day.",
  path: "/contact",
  absolute: true,
});

export default function ContactPage() {
  return (
    <PageTransition>
      <PageHeader
        crumbs={[{ name: "Contact", path: "/contact" }]}
        title="Let's talk about your website"
        intro={["Tell me what you're building or what isn't working. I'll reply within one business day with questions and, if it's a fit, a short proposal."]}
      />

      <section className="px-4 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.6fr_1fr]">
          <Suspense fallback={<ContactForm />}>
            <ContactFormFromParams />
          </Suspense>

          <aside aria-label="Other ways to reach me" className="space-y-10">
            <div>
              <h2 className="text-sm text-fg-faint">Call</h2>
              <a href={site.contact.phoneHref} className="mt-2 block text-h3 font-normal hover:text-terra">
                {site.contact.phone}
              </a>
            </div>
            {site.contact.whatsapp && (
              <div>
                <h2 className="text-sm text-fg-faint">WhatsApp</h2>
                <a href={site.contact.whatsapp} className="mt-2 block text-h3 font-normal hover:text-terra">
                  Message on WhatsApp
                </a>
              </div>
            )}
            {site.contact.email && (
              <div>
                <h2 className="text-sm text-fg-faint">Email</h2>
                <a href={`mailto:${site.contact.email}`} className="mt-2 block text-h3 font-normal break-all hover:text-terra">
                  {site.contact.email}
                </a>
              </div>
            )}
            {site.contact.booking && (
              <div>
                <h2 className="text-sm text-fg-faint">Prefer a call?</h2>
                <a href={site.contact.booking} className="mt-2 block text-h3 font-normal hover:text-terra">
                  Book a 30-minute call
                </a>
              </div>
            )}
            <div>
              <h2 className="text-sm text-fg-faint">Based in</h2>
              <p className="mt-2 text-h3 font-normal">
                {site.location.city}, {site.location.country}
              </p>
              <p className="mt-1 text-fg-dim">Working with clients across Nepal and worldwide.</p>
            </div>
          </aside>
        </div>
      </section>
    </PageTransition>
  );
}
