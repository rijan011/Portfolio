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
  /** A project partner's own site, shown on the Work page but not built by Rijan. */
  partner?: boolean;
  /** A practice build (e.g. a replica of an existing site): on the Work page, not featured on the homepage. */
  practice?: boolean;
  /** Built by Rijan, run by its own team: Work page only, no live link, never featured elsewhere. */
  handedOver?: boolean;
  /** Shown as work from the founder of Amar Tech, with a link to the company site. */
  amarTech?: boolean;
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
    slug: "ujjwal-rupakheti",
    title: "Ujjwal Rupakheti",
    client: "Ujjwal Rupakheti, my project partner",
    year: "2026",
    kind: "Project partner's site",
    partner: true,
    summary:
      "The website of Ujjwal Rupakheti, a web developer and SEO in Itahari and my project partner. We team up on client projects; this is his own site, made and run by him.",
    challenge:
      "Ujjwal works with businesses that compete with agencies, so his site has to show up for many specific searches (city, service, industry) and load fast without a heavy CMS.",
    approach: [
      "A lightweight static site with a clean, editorial layout and subtle motion.",
      "Around a hundred focused pages: services, industries, locations, comparisons and blog guides, all internally linked.",
      "A strict Content Security Policy, sitemap, robots file and an llms.txt file so AI assistants can read and cite the site.",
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
    // Renamed from "Green Peace Lincoln College" on 2026-12-03 (old URL redirects).
    slug: "apple-ball-college",
    title: "Apple Ball College",
    client: "Apple Ball College",
    year: "2026",
    kind: "College website",
    summary:
      "A college website with an interactive 3D campus building, programme showcase, scholarship calculator, admissions form and admin portal.",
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
    preview: preview("apple-ball-college"),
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
    amarTech: true,
  },
  {
    slug: "real-estate-portal",
    title: "Real Estate Buyer Portal",
    client: "Own project",
    year: "2026",
    kind: "Full-stack property portal",
    summary:
      "A property portal where buyers browse and save listings, and agents manage those listings from their own admin panel. React on the front, an Express API and SQLite behind it.",
    challenge:
      "Buyers need one place to look through homes, search them and keep a shortlist, while agents need to add, edit and take down listings themselves, without anyone touching the database by hand.",
    approach: [
      "Built the buyer side in React with React Router and Tailwind CSS: listing cards, search by title, place or description, a saved-favourites tab and dark mode.",
      "Wrote a REST API in Express on SQLite, with accounts secured by bcrypt-hashed passwords and JWT sign-in, and every request checked with Zod.",
      "Gave agents a role at sign-up and an admin panel to add, edit, publish or hide and bulk-delete listings, with the API refusing those actions for buyers.",
    ],
    stack: ["React", "Express", "SQLite", "JWT", "Zod", "Tailwind CSS"],
    highlights: ["Buyer and agent roles", "Saved favourites per account", "Agent admin panel", "JWT + bcrypt auth"],
    status: "built",
    // Recorded on a demo copy (fresh database with the project's sample listings).
    preview: {
      desktop: "/videos/work/real-estate-portal-desktop.mp4",
      poster: "/images/work/real-estate-portal/cover.jpg",
      label: "Real Estate Buyer Portal · demo data",
    },
    relatedServices: ["web-development"],
  },
  {
    slug: "unspoken-poetry",
    title: "Unspoken Poetry",
    client: "Unspoken Poetry, Nepal",
    year: "2026",
    kind: "Poetry platform",
    summary:
      "A home for Nepali poetry: poems on video, poet profiles, voice poems recorded by readers, events, and an admin where the team reviews and publishes everything.",
    challenge:
      "The old WordPress site was hard to extend, but its pages were already known to readers and to Google. The new platform had to keep the same look and web addresses, then add member accounts, voice recording and a proper review process.",
    approach: [
      "Moved the content across with a script: 46 poets, 62 poems, plus blogs, events and FAQs with their images and videos.",
      "Rebuilt every page in Next.js on the same URLs, backed by an Express API and a MySQL database.",
      "Added voice poems: a reader records in the browser, gives consent, and the poem goes live only after an editor approves it.",
      "Built an admin with drafts, reviews, scheduling and staff roles, and connected YouTube so new uploads arrive as poem drafts.",
    ],
    stack: ["Next.js", "React", "Node.js", "Express", "MySQL"],
    highlights: ["46 poets and 62 poems moved", "Same URLs as the old site", "Voice poems with review", "Search by topic and mood"],
    status: "live",
    handedOver: true,
    preview: { ...preview("unspoken-poetry"), label: "Unspoken Poetry" },
    relatedServices: ["nextjs-development", "technical-seo"],
    amarTech: true,
  },
  {
    slug: "storyteller-nepal",
    title: "Storyteller Nepal",
    client: "Storyteller Nepal",
    year: "2026",
    kind: "Storytelling platform",
    summary:
      "True stories told by people from every corner of Nepal: video stories, storyteller profiles, voice recordings, member accounts and a full admin.",
    challenge:
      "Stories arrive as videos, voice recordings and applications from people all over Nepal. The team needed one place to collect them, check them and publish them without calling a developer.",
    approach: [
      "Built the public site in Next.js with story pages, storyteller profiles, topics, playlists and search.",
      "Let visitors record a story in the browser or apply to be a storyteller, with every recording kept private until it is approved.",
      "Added a donation page with Fonepay and eSewa QR codes.",
      "Moved the content from the earlier site, with redirects from old addresses, and gave staff an admin with roles, reviews and an SEO report.",
    ],
    stack: ["Next.js", "React", "Node.js", "Express", "MySQL"],
    highlights: ["Record a story in the browser", "Member accounts", "Fonepay and eSewa QR donations", "Staff review before publishing"],
    status: "live",
    handedOver: true,
    preview: { ...preview("storyteller-nepal"), label: "Storyteller Nepal" },
    relatedServices: ["nextjs-development", "web-development"],
    amarTech: true,
  },
  {
    slug: "quotes-nepal",
    title: "Quotes Nepal",
    client: "Quotes Nepal",
    year: "2026",
    kind: "Nepali quotes platform",
    summary:
      "Nepali quotes by writer and topic, with a quote of the day, read-aloud audio, collections and search that works in Nepali and English.",
    challenge:
      "A quotes site needs thousands of pages that load fast and rank, in a script many tools handle badly. It also has to keep wrong attributions out, because misquoted writers are the common fault of sites like this.",
    approach: [
      "Built the site in Next.js on MySQL, with pages for every quote, writer, topic and collection.",
      "Added a quote of the day that changes at midnight in Nepal, quotes read aloud, and image cards that draw Devanagari letters correctly.",
      "Set up an editorial process where each quote has a status and a source check before it goes public.",
      "Added structured data, a sitemap and an RSS feed, and an admin for quotes, reader submissions and adverts.",
    ],
    stack: ["Next.js", "React", "Node.js", "MySQL", "GSAP"],
    highlights: ["Nepali and English", "Quotes read aloud", "Source checks before publishing", "Quote of the day archive"],
    status: "live",
    handedOver: true,
    preview: { ...preview("quotes-nepal"), label: "Quotes Nepal" },
    relatedServices: ["nextjs-development", "technical-seo"],
    amarTech: true,
  },
  {
    slug: "arko-studio",
    title: "Arko Studio",
    client: "Rebuild, not the live arko.com.np site",
    year: "2026",
    kind: "Studio booking website",
    summary:
      "A rebuild of a self-shoot photo studio's website with a working booking system: pick a package, a date and a free time, and see the price as you choose.",
    challenge:
      "A studio with one room can't take two bookings at the same hour. The site had to show only the times that are really free and never trust a price sent by the browser.",
    approach: [
      "Built a three-step booking flow with a live summary, and dates in both the Nepali (BS) and English calendars.",
      "Wrote the booking rules on the server: no overlaps, no past dates, and the total calculated again before saving.",
      "Added camera and lens rental, an inquiry form and a newsletter sign-up, with prices kept in one file so pages and bookings always agree.",
    ],
    stack: ["Next.js", "React", "TypeScript", "SQLite", "Tailwind CSS"],
    highlights: ["Three-step booking", "No double bookings", "BS and AD calendar", "Prices checked on the server"],
    status: "built",
    preview: { ...preview("arko-studio"), label: "Arko Studio rebuild" },
    relatedServices: ["web-development", "nextjs-development"],
    amarTech: true,
  },
  {
    slug: "thuprai-replica",
    title: "Thuprai Replica",
    client: "Practice project, not affiliated with Thuprai",
    year: "2026",
    kind: "Online bookstore replica",
    summary:
      "A working replica of Nepal's Thuprai bookstore, built to practise a full online shop: bilingual catalogue, e-book reader, audiobook player, cart, checkout and a publisher admin.",
    challenge:
      "A real Nepali bookstore mixes physical books, e-books and audiobooks, two languages and local payment options. The aim was to rebuild that whole flow end to end, from browsing to a saved order.",
    approach: [
      "Built the shop in React with a Nepali and English switch, dark mode, a ⌘K search across books and authors, a catalogue with categories, and author and book pages.",
      "Made an e-book sample reader with pages, font sizes and light, sepia and dark themes, and an audiobook player with 15-second skips and playback speed.",
      "Added a cart drawer with a free-delivery bar and a coupon, and a checkout with delivery areas and eSewa, Khalti, Fonepay or cash on delivery (payments are simulated).",
      "Wrote an Express API that serves books, authors, events and orders, saves new orders, and lets the publisher admin add books and see totals.",
    ],
    stack: ["React", "Vite", "Express", "Node.js"],
    highlights: ["Nepali + English", "E-book reader + audiobook player", "Cart and checkout flow", "Publisher admin + API"],
    status: "built",
    practice: true,
    // Recorded on a demo copy of the project (its server writes orders to disk).
    preview: {
      desktop: "/videos/work/thuprai-replica-desktop.mp4",
      poster: "/images/work/thuprai-replica/cover.jpg",
      label: "Thuprai replica · practice build",
    },
    relatedServices: ["ecommerce-development", "web-development"],
  },
  {
    slug: "restaurant-cms",
    title: "Restaurant Website CMS",
    client: "Own project",
    year: "2023",
    kind: "Laravel website + admin",
    summary:
      "A restaurant website on Laravel where the owner edits the homepage hero and About section from a password-protected admin, instead of asking a developer.",
    challenge:
      "A restaurant's homepage goes out of date fast: new dishes, new photos, a new phone number. The owner needed to change those parts alone, safely, without touching code.",
    approach: [
      "Used Laravel 10 with Laravel UI for sign-in, and BootstrapMade's free Yummy restaurant template for the public pages.",
      "Built admin screens to add, edit and remove the hero (title, text and image) and the About section (text, image and booking phone number), each with an active or inactive switch.",
      "Validated every form, stored uploaded images under unique names, deleted replaced images, and kept removed entries as soft deletes so they can be recovered.",
    ],
    stack: ["Laravel", "PHP", "Blade", "Bootstrap", "PostgreSQL"],
    highlights: ["Owner-editable homepage", "Image uploads", "Login-protected admin", "Soft deletes"],
    status: "built",
    relatedServices: ["web-development"],
  },
];

/** Projects Rijan built himself (partner sites left out of counts and claims). */
export const ownProjects = projects.filter((p) => !p.partner);
/** Homepage picks: Rijan's own projects only, not handed-over work or rebuilds. */
const HOME = ["hotel-pashupati", "hotel-pashupati-pos", "subina-aacharya", "apple-ball-college", "real-estate-portal"];
export const featuredProjects = HOME.map((slug) => projects.find((p) => p.slug === slug)!);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
