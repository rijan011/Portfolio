import { sameAs, site } from "@/content/site";
import type { QA, Service } from "@/content/services";
import { absoluteUrl } from "./seo";

const ids = {
  person: `${site.url}/#person`,
  website: `${site.url}/#website`,
  business: `${site.url}/#business`,
};

type Thing = Record<string, unknown>;

/** Renders JSON-LD safely (escapes `<` per Next.js guidance). */
export function JsonLd({ data }: { data: Thing | Thing[] }) {
  const payload = Array.isArray(data) ? { "@context": "https://schema.org", "@graph": data } : { "@context": "https://schema.org", ...data };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload).replace(/</g, "\\u003c") }}
    />
  );
}

export const personSchema = (): Thing => ({
  "@type": "Person",
  "@id": ids.person,
  name: site.name,
  url: site.url,
  image: absoluteUrl("/opengraph-image"),
  jobTitle: site.role,
  description: site.bio,
  worksFor: [
    { "@id": ids.business },
    { "@id": site.company.id },
    ...site.experience.roles
      .filter((r) => r.current)
      .map((r) => ({ "@type": "Organization", name: r.company, url: r.url })),
  ],
  address: { "@type": "PostalAddress", addressLocality: site.location.city, addressCountry: site.location.countryCode },
  // Current student (not alumniOf, which means a past institution).
  affiliation: site.education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.institution, alternateName: e.alsoKnownAs, url: e.url })),
  hasCredential: site.credentials.map((c) => ({ "@type": "EducationalOccupationalCredential", name: c })),
  knowsAbout: [
    "Search Engine Optimization",
    "Answer Engine Optimization",
    "Generative Engine Optimization",
    "AI search optimization",
    "Technical SEO",
    "Local SEO",
    "Website design in Nepal",
    "eSewa and Khalti payment integration",
    "Next.js",
    "React",
    "Node.js",
    "Full-stack web development",
    "Web performance",
  ],
  sameAs,
});

export const websiteSchema = (): Thing => ({
  "@type": "WebSite",
  "@id": ids.website,
  url: site.url,
  name: site.name,
  description: site.description,
  inLanguage: "en",
  publisher: { "@id": ids.person },
});

export const businessSchema = (): Thing => ({
  "@type": "ProfessionalService",
  "@id": ids.business,
  name: `${site.name}: Web Development & SEO`,
  url: site.url,
  image: absoluteUrl("/opengraph-image"),
  description: site.description,
  telephone: site.contact.phone.replace(/\s/g, ""),
  ...(site.contact.email ? { email: site.contact.email } : {}),
  priceRange: "NPR 15,500+",
  address: {
    "@type": "PostalAddress",
    addressLocality: site.location.city,
    addressRegion: site.location.region,
    addressCountry: site.location.countryCode,
  },
  geo: { "@type": "GeoCoordinates", latitude: site.location.geo.lat, longitude: site.location.geo.lng },
  areaServed: [
    { "@type": "Country", name: "Nepal" },
    ...site.location.served.map((name) => ({ "@type": "City", name, containedInPlace: { "@type": "Country", name: "Nepal" } })),
    "Worldwide",
  ],
  currenciesAccepted: "NPR, USD",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    telephone: site.contact.phone.replace(/\s/g, ""),
    ...(site.contact.whatsapp ? { url: site.contact.whatsapp } : {}),
    availableLanguage: ["English", "Nepali"],
    areaServed: "NP",
  },
  knowsAbout: ["Website design", "Web development", "E-commerce development", "eSewa and Khalti payment integration", "SEO", "Answer Engine Optimization", "Generative Engine Optimization"],
  founder: { "@id": ids.person },
  sameAs,
});

/** Amar Tech, linked to Rijan as founder. The same @id is used on the company's own site. */
export const companySchema = (): Thing => ({
  "@type": "Organization",
  "@id": site.company.id,
  name: site.company.name,
  url: site.company.url,
  logo: site.company.logo,
  description: site.company.description,
  founder: { "@id": ids.person },
});

/** Offer catalog for a set of packages (used on landing pages that sell a service). */
export const offersSchema = (s: Service, pagePath: string): Thing => ({
  "@type": "Service",
  "@id": absoluteUrl(`${pagePath}#service`),
  name: s.title,
  serviceType: s.title,
  url: absoluteUrl(pagePath),
  provider: { "@id": ids.business },
  areaServed: { "@type": "Country", name: "Nepal" },
  offers: s.tiers.map((t) => ({
    "@type": "Offer",
    name: `${s.title}: ${t.name}`,
    description: t.features.join(", "),
    priceCurrency: "NPR",
    price: (t.npr.match(/[\d,]+/)?.[0] ?? "").replace(/,/g, ""),
  })),
});

export const breadcrumbSchema = (items: { name: string; path: string }[]): Thing => ({
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: absoluteUrl(it.path),
  })),
});

export const faqSchema = (faqs: QA[]): Thing => ({
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const serviceSchema = (s: Service): Thing => ({
  "@type": "Service",
  "@id": absoluteUrl(`/services/${s.slug}#service`),
  name: s.title,
  serviceType: s.title,
  description: s.metaDescription,
  url: absoluteUrl(`/services/${s.slug}`),
  provider: { "@id": ids.business },
  areaServed: [{ "@type": "Country", name: "Nepal" }, "Worldwide"],
  ...(s.tiers.length
    ? {
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${s.title} packages`,
          itemListElement: s.tiers.map((t) => ({
            "@type": "Offer",
            name: `${s.title}: ${t.name}`,
            description: t.features.join(", "),
            priceCurrency: "NPR",
            price: (t.npr.match(/[\d,]+/)?.[0] ?? "").replace(/,/g, ""),
          })),
        },
      }
    : {}),
});

export const articleSchema = (a: { title: string; description: string; path: string; published: string; modified?: string; lang?: string }): Thing => ({
  "@type": "BlogPosting",
  headline: a.title,
  description: a.description,
  url: absoluteUrl(a.path),
  mainEntityOfPage: absoluteUrl(a.path),
  datePublished: a.published,
  dateModified: a.modified ?? a.published,
  author: { "@id": ids.person },
  publisher: { "@id": ids.person },
  image: absoluteUrl(`${a.path}/opengraph-image`),
  inLanguage: a.lang ?? "en",
});

/** Site-wide graph rendered once in the root layout. */
export const siteGraph = () => [personSchema(), websiteSchema(), businessSchema(), companySchema()];
