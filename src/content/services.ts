// Services: copy, keyword targets and pricing packages (NPR + USD).
// PRICES ARE DRAFTS based on 2026 Nepal market research
// (local SEO ~NPR 25k–80k/mo, audits 15k–50k, websites 40k–2 lakh+).
// TODO: Rijan to confirm every number before launch.

export type Tier = {
  name: string;
  npr: string;
  usd: string;
  period: "month" | "project";
  features: string[];
  featured?: boolean;
};

export type QA = { q: string; a: string };

export type Service = {
  slug: string;
  title: string;
  short: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  intro: string[];
  forWho: string[];
  deliverables: { title: string; text: string }[];
  process: { title: string; text: string }[];
  faqs: QA[];
  tiers: Tier[];
};

export const services: Service[] = [
  {
    slug: "nextjs-development",
    title: "Next.js & Full-Stack Development",
    short: "Fast, search-ready websites and web apps on Next.js, React and Node.js.",
    h1: "Next.js developer in Nepal for websites that load fast and rank",
    metaTitle: "Next.js Developer in Nepal | React & Full-Stack Development",
    metaDescription:
      "Hire a Next.js and React developer in Nepal. Fast, SEO-ready websites and web apps with Node.js, databases and Core Web Vitals built in from day one.",
    primaryKeyword: "Next.js developer Nepal",
    secondaryKeywords: ["React developer Nepal", "full stack developer Kathmandu", "hire Next.js developer"],
    intro: [
      "Most websites are built first and \"SEO'd\" later. That order is expensive. Server rendering, clean URLs, structured data and page speed are decisions you make in the codebase, not plugins you bolt on after launch.",
      "I build on Next.js because it lets one developer ship a site that is fast for visitors, readable for Google and AI search engines, and easy to grow. Front end, back end, database and deployment, handled in one place.",
    ],
    forWho: [
      "Businesses replacing a slow WordPress or page-builder site",
      "Startups that need a marketing site and a product dashboard in one codebase",
      "Agencies abroad that need a reliable Next.js developer in a friendly time zone",
    ],
    deliverables: [
      { title: "Server-rendered pages", text: "Every page ships real HTML, so search engines and AI crawlers read your content without running JavaScript." },
      { title: "Core Web Vitals budget", text: "Images, fonts and scripts are planned against LCP, CLS and INP targets before the first component is written." },
      { title: "Content you can edit", text: "A headless CMS or simple content files, so you can publish pages without calling a developer." },
      { title: "APIs and data", text: "Node.js APIs, PostgreSQL or MongoDB, authentication and payments when the project needs them." },
    ],
    process: [
      { title: "Plan", text: "Pages, keywords and data model mapped together, so the site structure matches how people search." },
      { title: "Build", text: "Weekly preview links. You see progress on a real URL, not in screenshots." },
      { title: "Launch", text: "Redirects from the old site, Search Console, analytics and a speed report on day one." },
    ],
    faqs: [
      { q: "Why Next.js instead of WordPress?", a: "Next.js gives you full control over speed and HTML output, with no plugin bloat and fewer security updates. WordPress is still a good fit for some content-heavy teams. I'll tell you honestly which one suits your project." },
      { q: "Can you work with clients outside Nepal?", a: "Yes. I work remotely with clients worldwide, invoice in USD and overlap with European mornings and US evenings." },
      { q: "Do you also handle hosting?", a: "Yes. I usually deploy to Vercel or Cloudflare, set up the domain and SSL, and hand over full access to you." },
    ],
    tiers: [
      { name: "Launch", npr: "NPR 36,500", usd: "$359", period: "project", features: ["Up to 5 pages", "Next.js + editable content", "Technical SEO setup", "Core Web Vitals 90+ target"] },
      { name: "Growth", npr: "NPR 81,500", usd: "$799", period: "project", featured: true, features: ["Up to 15 pages", "Blog and case studies", "Schema, sitemap, redirects", "Analytics and Search Console"] },
      { name: "Product", npr: "From NPR 2,51,500", usd: "From $2,499", period: "project", features: ["Custom web app", "Auth, dashboard, APIs", "Database design", "CI/CD and hosting"] },
    ],
  },
  {
    slug: "web-development",
    title: "Website Design & Development",
    short: "Premium business websites for Nepali brands that load fast and turn visitors into enquiries.",
    h1: "Website design and development in Nepal, built in Kathmandu",
    metaTitle: "Website Design & Development in Kathmandu, Nepal",
    metaDescription:
      "Custom website design and development in Kathmandu for Nepali businesses. Mobile-first, fast on local networks, SEO-ready and built to bring enquiries.",
    primaryKeyword: "website design and development Nepal",
    secondaryKeywords: ["website design Kathmandu", "freelance web developer Nepal", "website cost in Nepal"],
    intro: [
      "Most visitors in Nepal arrive on a phone, often on mobile data. A website that looks beautiful on a designer's monitor but takes eight seconds to load on Ncell 4G loses those customers before they read a word.",
      "I design and build business websites that are light, clear and written around what your customers search for. Hotels, trekking companies, clinics, schools, consultancies and shops all get the same standard: fast, easy to update, and set up to rank.",
    ],
    forWho: [
      "Businesses in Kathmandu, Lalitpur, Pokhara and across Nepal that need their first proper website",
      "Owners whose current site looks dated, loads slowly or brings no enquiries",
      "Tourism businesses that want direct bookings instead of paying OTA commission",
    ],
    deliverables: [
      { title: "Design that fits your brand", text: "A custom design, not a reused theme, with your photos, your voice and a clear path to contact you." },
      { title: "Mobile-first build", text: "Tested on mid-range Android phones and slow connections, where most of your visitors actually are." },
      { title: "Contact that works", text: "Phone, WhatsApp, Viber and form enquiries wired up and tested before launch." },
      { title: "SEO foundations", text: "Page titles, descriptions, schema, sitemap and Google Business Profile linking included as standard." },
    ],
    process: [
      { title: "Discover", text: "A short call about your customers, competitors and what a good enquiry looks like." },
      { title: "Design and build", text: "Homepage design first, then the rest of the site, with feedback rounds at each step." },
      { title: "Launch and train", text: "Go live, submit to Google, and a short session showing you how to update content." },
    ],
    faqs: [
      { q: "How much does a website cost in Nepal?", a: "A one-page starter website costs NPR 15,500 with me. In Nepal, a simple 3 to 5 page website usually costs NPR 15,000 to 35,000, and NPR 30,000 to 80,000 with an editor or blog. Sites with a blog, booking or ecommerce range from about NPR 1,00,000 to 3,00,000+. See the pricing page for my current packages." },
      { q: "How long does it take?", a: "A 5-page site usually takes 2 to 3 weeks. Larger sites take 4 to 8 weeks, depending mostly on how quickly content and feedback arrive." },
      { q: "Will I be able to edit the website myself?", a: "Yes. You get a simple editor for text, images and blog posts, plus a short training session." },
    ],
    tiers: [
      { name: "Starter", npr: "NPR 15,500", usd: "$149", period: "project", features: ["One-page website", "Mobile-first, fast on 4G", "WhatsApp + call buttons", "Google Business Profile link + basic SEO"] },
      { name: "Business", npr: "NPR 26,500", usd: "$259", period: "project", features: ["Up to 5 pages", "Custom design", "Contact + WhatsApp", "Basic SEO setup"] },
      { name: "Professional", npr: "NPR 56,500", usd: "$559", period: "project", featured: true, features: ["Up to 12 pages", "Blog + editor", "Full technical SEO", "Google Business Profile setup"] },
      { name: "Commerce", npr: "From NPR 96,500", usd: "From $949", period: "project", features: ["Online store", "eSewa / Khalti / card payments", "Product SEO", "Order notifications"] },
    ],
  },
  {
    slug: "technical-seo",
    title: "Technical SEO",
    short: "Audits and fixes for crawling, indexing, speed and structured data, done by a developer.",
    h1: "Technical SEO in Nepal, audited and fixed by a developer",
    metaTitle: "Technical SEO Services in Nepal | SEO Audit & Fixes",
    metaDescription:
      "Technical SEO audits in Nepal by a full-stack developer. Crawling, indexing, Core Web Vitals, schema and site migrations, fixed in code, not just reported.",
    primaryKeyword: "technical SEO Nepal",
    secondaryKeywords: ["SEO audit Nepal", "Next.js SEO", "Core Web Vitals optimization"],
    intro: [
      "A typical SEO audit is a 60-page PDF your developer never reads. The problems it lists, like slow pages, broken canonicals, JavaScript content Google can't see and redirect chains, are code problems. They need someone who can open the codebase and fix them.",
      "That's the gap I work in. I audit like an SEO and fix like an engineer, so the report turns into merged changes and measurable movement in Search Console.",
    ],
    forWho: [
      "Sites whose traffic dropped after a redesign or migration",
      "JavaScript-heavy sites (React, Vue, Angular) with pages missing from Google",
      "Agencies that need a technical partner to implement their audit findings",
    ],
    deliverables: [
      { title: "Crawl and index audit", text: "What Google can reach, what it actually indexes, and why the gap exists." },
      { title: "Core Web Vitals", text: "Field and lab data for LCP, CLS and INP, traced back to the exact scripts, images and fonts causing them." },
      { title: "Structured data", text: "Schema for your business, services, articles, FAQs and products, validated and deployed." },
      { title: "Migration safety", text: "Redirect maps, staging checks and post-launch monitoring for redesigns and domain moves." },
    ],
    process: [
      { title: "Crawl", text: "Full crawl plus Search Console and server data, so findings are based on what Google really sees." },
      { title: "Prioritise", text: "Every issue ranked by traffic impact and effort, with no padding." },
      { title: "Fix and verify", text: "I implement the fixes (or pair with your developer) and confirm the changes in Search Console." },
    ],
    faqs: [
      { q: "What's the difference between an SEO audit and technical SEO?", a: "An audit finds problems. Technical SEO is the ongoing work of fixing how your site is crawled, rendered, indexed and loaded. I do both, and I can implement the fixes myself." },
      { q: "Can you work on my existing codebase?", a: "Yes. Next.js, React, Node, WordPress and most static-site setups. Access to a staging environment is ideal." },
      { q: "How soon will I see results?", a: "Fixes that unblock indexing can show up within days to weeks. Speed and structure improvements usually show in rankings over 1 to 3 months." },
    ],
    tiers: [
      { name: "Audit", npr: "NPR 25,000", usd: "$250", period: "project", features: ["Full crawl and indexing audit", "Core Web Vitals report", "Schema review", "Prioritised fix list"] },
      { name: "Audit + Fix", npr: "NPR 60,000", usd: "$600", period: "project", featured: true, features: ["Everything in Audit", "I implement the fixes", "Redirect and migration plan", "Before / after report"] },
      { name: "Retainer", npr: "NPR 40,000/mo", usd: "$400/mo", period: "month", features: ["Monthly crawl + monitoring", "Ongoing fixes (up to 10 hrs)", "Release reviews", "Search Console reporting"] },
    ],
  },
  {
    slug: "local-seo",
    title: "Local SEO & Google Business Profile",
    short: "Rank in Google Maps and \"near me\" searches across Kathmandu and Nepal.",
    h1: "Local SEO in Nepal: get found on Google Maps",
    metaTitle: "Local SEO Services in Nepal | Google Business Profile Optimization",
    metaDescription:
      "Local SEO in Kathmandu, Lalitpur, Pokhara and across Nepal: Google Business Profile optimisation, reviews, citations and local pages that bring more calls.",
    primaryKeyword: "local SEO Nepal",
    secondaryKeywords: ["SEO expert Kathmandu", "Google Business Profile optimization Nepal", "SEO services in Nepal"],
    intro: [
      "When someone in Kathmandu searches \"dentist near me\" or \"trekking agency Thamel\", Google shows a map with three businesses before any website. Those three get most of the calls.",
      "Local SEO is how you earn a place in that map pack: a complete and active Google Business Profile, consistent name, address and phone across the web, real reviews, and a website that confirms all of it.",
    ],
    forWho: [
      "Clinics, restaurants, hotels, schools and shops that serve a local area",
      "Trekking and travel agencies competing in Thamel and Pokhara",
      "Multi-branch businesses that need each location to rank",
    ],
    deliverables: [
      { title: "Google Business Profile", text: "Categories, services, photos, posts and Q&A set up properly, then kept active." },
      { title: "Citations", text: "Consistent listings across Nepali and international directories, so Google trusts your details." },
      { title: "Review system", text: "A simple, policy-safe way to ask happy customers for reviews, and templates for replying." },
      { title: "Local pages", text: "Location and service pages with real local content, not copy-paste doorway pages." },
    ],
    process: [
      { title: "Benchmark", text: "Where you rank today across a grid of locations, compared with your top three competitors." },
      { title: "Fix the foundations", text: "Profile, citations, website NAP and schema cleaned up in the first month." },
      { title: "Grow", text: "Reviews, posts, content and links every month, with a clear report on calls and rankings." },
    ],
    faqs: [
      { q: "How much does SEO cost in Nepal?", a: "Local SEO in Nepal typically costs NPR 24,000 to 64,000 per month depending on competition and the number of locations. My packages are listed on the pricing page." },
      { q: "How long until I show up on Google Maps?", a: "Profile fixes can move rankings within weeks. Competitive areas like Thamel usually take 3 to 6 months of steady work." },
      { q: "Do I need a website for local SEO?", a: "It's not strictly required, but a fast website that matches your Business Profile makes ranking much easier and converts more of the traffic." },
    ],
    tiers: [
      { name: "Starter", npr: "NPR 24,000/mo", usd: "$239/mo", period: "month", features: ["Google Business Profile optimisation", "10 local citations", "On-page SEO (5 pages)", "Monthly report"] },
      { name: "Growth", npr: "NPR 39,000/mo", usd: "$389/mo", period: "month", featured: true, features: ["Everything in Starter", "2 SEO articles / month", "Review strategy", "Local rank tracking"] },
      { name: "Dominate", npr: "NPR 64,000/mo", usd: "$639/mo", period: "month", features: ["Everything in Growth", "Link building", "Multi-location pages", "Quarterly strategy call"] },
    ],
  },
  {
    slug: "ai-search-optimization",
    title: "AI Search Optimization (GEO / AEO)",
    short: "Get cited by ChatGPT, Perplexity and Google AI Overviews.",
    h1: "AI search optimization in Nepal: get cited by ChatGPT and AI Overviews",
    metaTitle: "AI Search Optimization (GEO & AEO) in Nepal | Rank in ChatGPT",
    metaDescription:
      "AI search optimization in Nepal (GEO and AEO): become the source ChatGPT, Perplexity, Gemini and Google AI Overviews cite. Audits from NPR 20,000.",
    primaryKeyword: "AI search optimization Nepal",
    secondaryKeywords: ["GEO Nepal", "AEO", "generative engine optimization", "how to rank in ChatGPT"],
    intro: [
      "More people now ask ChatGPT, Perplexity or Google's AI Overview before they click a single link. Those answers are assembled from a small set of sources. If you're not one of them, you're invisible in the conversation, even if you rank on page one.",
      "AI search optimization (GEO and AEO) makes your site easy for these systems to read, trust and quote. That means clear entity information, direct answers, structured data, and being mentioned in the places AI models learn from.",
    ],
    forWho: [
      "Businesses that rank on Google but never appear in AI answers",
      "Brands whose name AI tools get wrong or confuse with someone else",
      "Service businesses in Nepal getting ahead of a channel competitors haven't noticed yet",
    ],
    deliverables: [
      { title: "AI visibility audit", text: "How ChatGPT, Perplexity, Gemini and Google AI Overviews describe you and your competitors today." },
      { title: "Entity clean-up", text: "Consistent facts about your business across your site, schema, profiles and directories." },
      { title: "Answer-ready content", text: "Pages rewritten so the key answer is quotable in the first lines, backed by sources and data." },
      { title: "Crawler access", text: "robots.txt, llms.txt and rendering checked so AI crawlers can actually read your pages." },
    ],
    process: [
      { title: "Measure", text: "A fixed set of real customer questions, tested across AI tools every month." },
      { title: "Restructure", text: "Entity data, schema and key pages updated for clarity and citation." },
      { title: "Earn mentions", text: "PR, directory and community work that puts your name where AI models look." },
    ],
    faqs: [
      { q: "What's the difference between SEO, GEO and AEO?", a: "SEO earns rankings in search results. AEO (answer engine optimization) targets direct answers like featured snippets. GEO (generative engine optimization) targets citations inside AI-generated answers. They share the same foundations: clear, trustworthy, well-structured content." },
      { q: "Can you guarantee ChatGPT will recommend my business?", a: "No one can guarantee that, and you should be wary of anyone who does. What I can do is measure where you appear today and systematically improve the signals these systems use." },
      { q: "Is this replacing normal SEO?", a: "No. AI tools draw heavily on pages that already rank well. GEO is a layer on top of solid SEO, not a replacement." },
    ],
    tiers: [
      { name: "Visibility audit", npr: "NPR 20,000", usd: "$200", period: "project", features: ["30 real questions tested", "4 AI platforms", "Competitor comparison", "Action plan"] },
      { name: "GEO program", npr: "NPR 50,000/mo", usd: "$500/mo", period: "month", featured: true, features: ["Monthly AI visibility tracking", "Entity + schema work", "2 answer-ready pages / month", "Mention building"] },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
