// Projects from Rijan's "All Projects" folder.
// Everything here is taken from each project's code, README or live site: no invented numbers.
// Previews are real scroll-through recordings made with scripts/work-previews (npm run record).

export type Preview = {
  /** Scroll-through recording of the desktop site (1280x800). */
  desktop: string;
  /** Same on a phone (390x844 at 2x). */
  mobile?: string;
  /** First screen, shown before the video plays (and used for social cards). */
  poster: string;
  posterMobile?: string;
  /** Address-bar text when there is no public URL (e.g. "Demo data"). */
  label?: string;
};

export type Project = {
  slug: string;
  title: string;
  /** Who it was for. */
  client: string;
  year: string;
  kind: string;
  summary: string;
  challenge: string;
  approach: string[];
  stack: string[];
  /** Concrete, checkable facts about what was built (no metrics we can't back up). */
  highlights: string[];
  /** "live" = public URL below; "built" = finished, not public yet. */
  status: "live" | "built";
  url?: string;
  preview?: Preview;
  relatedServices: string[];
};

const preview = (slug: string): Preview => ({
  desktop: `/videos/work/${slug}-desktop.mp4`,
  mobile: `/videos/work/${slug}-mobile.mp4`,
  poster: `/images/work/${slug}/cover.jpg`,
  posterMobile: `/images/work/${slug}/cover-mobile.jpg`,
});

export const projects: Project[] = [
  {
    slug: "hotel-pashupati",
    title: "Hotel Pashupati",
    client: "Hotel Pashupati, Chandrapur, Rautahat",
    year: "2026",
    kind: "Hotel website",
    summary:
      "A full website for a family-run hotel on the Mahendra Highway: rooms, restaurant menu, events hall, gallery and direct booking requests.",
    challenge:
      "Guests could only find the hotel through listings and phone calls. It needed its own site that shows the rooms, food and hall properly, takes booking requests and ranks for hotels near Chandrapur.",
    approach: [
      "Designed a warm, dark-and-gold look with a branded loading screen, and built twelve pages: rooms, restaurant, menu, events, gallery, reviews, location, blog, owner profile and contact.",
      "Added a booking request form right in the hero (service, room category and date), and a restaurant menu with an order cart.",
      "Made it installable and fast on mobile networks: service worker, web app manifest, WebP images and a bottom navigation bar on phones. Hosted on GitHub Pages behind Cloudflare.",
      "Set up local SEO from the start: structured data, sitemap, robots file, a Google Maps section and a guide to hotels near Chandrapur.",
    ],
    stack: ["HTML", "CSS", "JavaScript", "PWA", "Schema.org"],
    highlights: ["12 pages", "Booking requests in the hero", "Installable PWA", "Local SEO + structured data"],
    status: "live",
    url: "https://hotelpashupati.com.np",
    preview: preview("hotel-pashupati"),
    relatedServices: ["web-development", "local-seo"],
  },
  {
    slug: "unspoken-poetry",
    title: "Unspoken Poetry",
    client: "Ektukra (unspoken.ektukra.com)",
    year: "2026",
    kind: "WordPress to Next.js rebuild",
    summary:
      "A rebuild of a Nepali poetry platform from WordPress and Elementor to Next.js with its own API and admin panel, keeping every URL and page.",
    challenge:
      "The WordPress site was slow and hard to extend. The rebuild had to keep the same look, flow and URLs so nothing was lost in search.",
    approach: [
      "Wrote a scraper that read every page of the live site and migrated the content: 46 poets, 62 poems, blogs, events and FAQs, with images and videos.",
      "Rebuilt every page in Next.js 15 with the same URLs, and an Express REST API on MySQL.",
      "Added an admin panel with login, so the team can publish poets, poems and events themselves.",
    ],
    stack: ["Next.js", "React", "Node.js", "Express", "MySQL"],
    highlights: ["46 poets and 62 poems migrated", "Same URLs as the old site", "Admin panel"],
    status: "built",
    preview: preview("unspoken-poetry"),
    relatedServices: ["nextjs-development", "technical-seo"],
  },
  {
    slug: "subina-aacharya",
    title: "Subina Aacharya Yoga",
    client: "Subina Aacharya, RYT-500 yoga instructor",
    year: "2026",
    kind: "Personal brand & membership site",
    summary:
      "A yoga instructor's site with a journal, guided breathing visualiser, pose guide and membership tiers, built around smooth, calm motion.",
    challenge:
      "Subina needed one place to teach, publish and sell memberships, with a feel that matches her practice: soft, slow and focused rather than busy.",
    approach: [
      "Built a single-page React app with smooth scrolling (Lenis) and GSAP scroll animations, including a 3D 'Design in Motion' gallery of poses.",
      "Wrote interactive tools: a guided breathing visualiser with several patterns and a filterable yoga pose and alignment guide.",
      "Added a searchable yoga journal, three membership tiers with monthly and yearly billing, and a contact and newsletter section.",
      "Deployed on Cloudflare's edge network for fast loading everywhere.",
    ],
    stack: ["React", "Vite", "GSAP", "Lenis", "Framer Motion", "Cloudflare"],
    highlights: ["Breathing visualiser", "3D motion gallery", "Membership tiers", "Cloudflare edge hosting"],
    status: "live",
    url: "https://subinaacharya.com.np",
    preview: preview("subina-aacharya"),
    relatedServices: ["web-development", "nextjs-development"],
  },
  {
    slug: "storyteller-nepal",
    title: "Storyteller Nepal",
    client: "Storyteller Nepal",
    year: "2026",
    kind: "Website + admin panel",
    summary:
      "A storytelling community site built from a Figma design: events, locations, blogs, donations, nominations and storyteller sign-ups, with its own admin panel.",
    challenge:
      "The organisation runs events and campaigns across Nepal and needed one site to publish them, collect nominations and donations, and manage it all without a developer.",
    approach: [
      "Built the public site and admin panel in Next.js 15 from the 'Ektukra Designs' Figma file.",
      "Wrote an Express API on MySQL with public, form and admin endpoints, documented in a data contract.",
      "Added forms for nominations, storyteller sign-ups, donations and contact, all manageable from the admin panel.",
    ],
    stack: ["Next.js", "React", "Node.js", "Express", "MySQL"],
    highlights: ["Figma to production", "Nominations + donations", "Admin panel"],
    status: "built",
    preview: preview("storyteller-nepal"),
    relatedServices: ["nextjs-development", "web-development"],
  },
  {
    slug: "ujjwal-rupakheti",
    title: "Ujjwal Rupakheti",
    client: "Ujjwal Rupakheti, web developer & SEO, Itahari",
    year: "2026",
    kind: "SEO-led portfolio site",
    summary:
      "A fast, static portfolio and service site for a developer in Itahari, built to rank: around a hundred pages of services, locations and guides.",
    challenge:
      "A freelancer competing with agencies needed to show up for many specific searches (city, service, industry) without a heavy CMS slowing every page down.",
    approach: [
      "Built a lightweight static site with a clean, editorial layout and subtle motion.",
      "Created around a hundred focused pages: services, industries, locations, comparisons and blog guides, all internally linked.",
      "Added a strict Content Security Policy, sitemap, robots file and an llms.txt file so AI assistants can read and cite the site.",
      "Served through Cloudflare on a custom .com.np domain.",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Cloudflare"],
    highlights: ["~100 indexable pages", "llms.txt for AI search", "Strict security headers", "No CMS, no server"],
    status: "live",
    url: "https://www.ujjwalrupakheti.com.np",
    preview: preview("ujjwal-rupakheti"),
    relatedServices: ["technical-seo", "ai-search-optimization", "web-development"],
  },
  {
    slug: "ektukra-quotes-nepal",
    title: "Ektukra Quotes Nepal",
    client: "Ektukra",
    year: "2026",
    kind: "Content platform",
    summary:
      "A Nepali quotes platform with topics, writers, collections, quote of the day, search, saved quotes, submissions and an admin panel.",
    challenge:
      "Quotes content needs hundreds of well-organised pages that load fast and rank, plus a simple way for writers and editors to add more.",
    approach: [
      "Built the site in Next.js on MySQL with pages for topics, tags, writers, collections, quote of the day and random quotes.",
      "Added accounts, saved quotes, user submissions and a newsletter, with a separate admin panel and secure login.",
      "Generated a sitemap, robots file and RSS feed, and Nepali date support.",
    ],
    stack: ["Next.js", "React", "MySQL", "GSAP"],
    highlights: ["Topics, writers + collections", "User submissions", "Sitemap + RSS"],
    status: "built",
    preview: preview("ektukra-quotes-nepal"),
    relatedServices: ["nextjs-development", "technical-seo"],
  },
  {
    slug: "green-peace-lincoln-college",
    title: "Green Peace Lincoln College",
    client: "Green Peace Lincoln College (redesign)",
    year: "2026",
    kind: "College website redesign",
    summary:
      "A redesign of a Kathmandu college website with an interactive 3D campus building, programme showcase, scholarship calculator and admin portal.",
    challenge:
      "The college wanted a site that feels modern and trustworthy to students and parents, explains programmes clearly and lets staff publish news without a developer.",
    approach: [
      "Designed a calm green-and-paper identity and built it in React with an interactive 3D model of the campus building (Three.js).",
      "Built a horizontal-scroll programme showcase, faculty profiles, news, and a merit scholarship eligibility calculator.",
      "Wrote a TypeScript REST API with Prisma and an admin portal so staff can manage content.",
    ],
    stack: ["React", "Vite", "Three.js", "GSAP", "TypeScript", "Prisma"],
    highlights: ["Interactive 3D building", "Scholarship calculator", "Admin portal + API"],
    status: "built",
    preview: preview("green-peace-lincoln-college"),
    relatedServices: ["web-development", "nextjs-development"],
  },
  {
    slug: "hotel-pashupati-pos",
    title: "Hotel Pashupati POS",
    client: "Hotel Pashupati, Chandrapur, Rautahat",
    year: "2026",
    kind: "Hotel & restaurant POS",
    summary:
      "The hotel's point-of-sale and operations suite: floor plan of tables and rooms, orders with kitchen tickets, billing, a kitchen display, guest check-in, reports and stock.",
    challenge:
      "Waiters, the kitchen, the front desk and the owner were working from paper and separate tools, so orders went missing between the floor and the kitchen and the day's totals took long to check.",
    approach: [
      "Built a Next.js and TypeScript app on PostgreSQL (Prisma) with staff logins by PIN and roles for owner, cashier, waiter and kitchen.",
      "Designed a live floor plan of tables, cabins, rooms and suites, and a touch-friendly register for dine-in, room service and takeaway with discounts and split payments.",
      "Sent orders to the kitchen as numbered tickets (KOTs) in rounds, shown on a kitchen display, and printed bills for thermal receipt printers.",
      "Gave the owner a business dashboard, sales reports with CSV and PDF export, inventory, purchases, suppliers and expenses, with Nepali (BS) dates.",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "NextAuth", "Tailwind CSS"],
    highlights: ["Floor plan to paid bill", "Kitchen tickets + display", "Role-based PIN logins", "Reports with CSV / PDF export"],
    status: "built",
    // Recorded on a demo copy (fresh database, made-up orders), never the hotel's real data.
    preview: {
      desktop: "/videos/work/hotel-pashupati-pos-desktop.mp4",
      poster: "/images/work/hotel-pashupati-pos/cover.jpg",
      label: "Hotel Pashupati POS · demo data",
    },
    relatedServices: ["nextjs-development", "web-development"],
  },
];

export const featuredProjects = projects.filter((p) => p.preview);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
