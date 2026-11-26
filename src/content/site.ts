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
  /** One-line bio, copied word for word onto every profile so AI engines see one consistent entity. */
  bio: "Rijan Bhattarai is a full-stack web developer and AEO/GEO strategist based in Kathmandu, Nepal. He builds fast, affordable websites and gets Nepali businesses found on Google, Google Maps, ChatGPT and AI Overviews.",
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
  education: [
    {
      degree: "BSc Computer Science", // TODO: confirm (live site conflicts: completed 2018 to 2022 vs current student)
      institution: "Tribhuvan University",
      period: "2018 to 2022",
    },
  ],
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
