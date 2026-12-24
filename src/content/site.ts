// Single source of truth for personal + brand facts.
// Only facts published on the current rijanbhattarai.com.np are filled in.
// Anything marked TODO must be confirmed by Rijan before launch.

export const site = {
  url: "https://rijanbhattarai.com.np",
  name: "Rijan Bhattarai",
  shortName: "Rijan",
  // Entity headline (SEO/AEO/GEO strategy, 2026-11-26). Use this exact wording everywhere:
  // the website, Google Business Profile, GitHub, LinkedIn, YouTube, directories.
  role: "Full-Stack Web Developer & AEO/GEO Strategist",
  headline: "Full-Stack Web Developer & AEO/GEO Strategist based in Nepal",
  /** The homepage <h1>: leads with the search term ("web developer in Nepal"), then the entity role. */
  homeH1: "Rijan Bhattarai: Web Developer in Nepal and AEO/GEO Strategist",
  /** One-line bio, copied word for word onto every profile so AI engines see one consistent entity. */
  bio: "Rijan Bhattarai is a full-stack web developer and AEO/GEO strategist based in Kathmandu, Nepal. He is the founder of Amar Tech, a technology company opening in 2027. He has built websites for 4 years, works as a Senior Developer at Ektukra and studies at MIT College. He builds fast, affordable websites and gets Nepali businesses found on Google, Google Maps, ChatGPT and AI Overviews.",
  promise: "I build websites that rank.",
  // From the live site's hero
  tagline: "Crafting digital experiences that inspire, engage and get found.",
  description:
    "Rijan Bhattarai, web developer in Nepal: fast, affordable websites from NPR 15,500, eSewa and Khalti stores, and SEO, AEO and GEO to rank on Google and ChatGPT.",
  locale: "en_US",
  copyrightYear: 2026,
  location: {
    city: "Kathmandu",
    region: "Bagmati",
    country: "Nepal",
    countryCode: "NP",
    // Approximate city-centre coordinates (area-level only, not a home address)
    geo: { lat: 27.7172, lng: 85.324 },
    /** Cities with their own landing page (/web-developer/<slug>). */
    served: ["Kathmandu", "Lalitpur", "Bhaktapur", "Pokhara", "Chitwan"],
  },
  contact: {
    email: "", // TODO: public email (live site hides it behind Cloudflare)
    phone: "+977 9842621833",
    phoneHref: "tel:+9779842621833",
    whatsapp: "https://wa.me/9779842621833", // confirmed 2026-11-26: same number as phone
    booking: "", // TODO: Calendly / Cal.com link
    /** Contact form delivery (Formspree). Not a secret: Formspree endpoints are public by design. */
    formspree: "https://formspree.io/f/xwvnavnk",
  },
  socials: {
    github: "https://github.com/rijan011",
    linkedin: "https://www.linkedin.com/in/rijan-bhattarai-24143330a/",
    x: "https://twitter.com/rijanbhattarai",
    instagram: "https://www.instagram.com/r_i_j_a_n_01/",
    dribbble: "https://dribbble.com/rijanbhattarai",
    youtube: "https://www.youtube.com/@rijan-0",
  },
  /** Rijan's own company. `id` must match the Organization @id in the Amar Tech site's schema. */
  company: {
    name: "Amar Tech",
    url: "https://amartech.rijanbhattarai.com.np",
    id: "https://amartech.rijanbhattarai.com.np/#organization",
    logo: "https://amartech.rijanbhattarai.com.np/logo.png",
    opens: "14 April 2027",
    description: "Amar Tech is a Nepali technology company founded by Rijan Bhattarai. It builds websites, apps and Amar POS, and opens on 14 April 2027.",
  },
  // Confirmed by Rijan on 2026-11-27. The old static site contradicted itself (a finished
  // 2018-2022 BSc at Tribhuvan University and "5 years" vs "current student"); AI answers
  // flagged it. These are the only facts to publish, here and on every profile.
  experience: {
    /** Years building websites, including the time before working at companies. */
    yearsBuilding: 4,
    /** Years working as a developer at companies. */
    yearsProfessional: 3,
    roles: [
      { company: "Ektukra", url: "https://ektukra.com", role: "Senior Developer", current: true },
      { company: "Edusanjal", url: "https://edusanjal.com", role: "Web Developer", current: false },
      { company: "Orka Socials", url: "https://orkasocials.com", role: "Web Developer", current: false },
    ],
  },
  education: [
    {
      institution: "MIT College",
      alsoKnownAs: "MIT Nepal",
      url: "https://mitnepal.edu.np",
      city: "Kathmandu",
      status: "Current student",
    },
  ],
  /** Only verifiable credentials (confirmed 2026-11-27). */
  credentials: ["React & Node.js certified"],
  // TODO: replace with verified numbers; the live counters render as 0.
  stats: [] as { value: string; label: string }[],
} as const;

export const nav = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about-rijan-bhattarai" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
] as const;

export const sameAs = Object.values(site.socials);
