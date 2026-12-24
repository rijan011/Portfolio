// Keyword landing pages, rendered by <LandingTemplate>.
// One primary keyword per page; copy avoids claims that aren't verified yet.
import type { QA } from "./services";

export type Table = {
  caption: string;
  head: string[];
  rows: string[][];
  /** Source / date line shown under the table. */
  note?: string;
};

export type Section = {
  heading: string;
  /** AEO answer block: 40-60 words that directly answer the heading, shown first. */
  answer?: string;
  body: string[];
  bullets?: string[];
  table?: Table;
  /** Links shown under the section. */
  links?: { label: string; href: string }[];
};

export type Landing = {
  path: string; // full URL path
  group: "main" | "industries" | "hire" | "locations";
  navLabel: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  intro: string[];
  sections: Section[];
  faqs: QA[];
  relatedServices: string[];
  /** Show this service's packages on the page (and its Offer schema). */
  packagesFrom?: string;
  /** Date the facts on the page were last checked (ISO). */
  checked?: string;
};

export const landings: Landing[] = [
  {
    path: "/full-stack-developer-nepal",
    group: "main",
    navLabel: "Full-stack developer in Nepal",
    h1: "Full-stack developer in Nepal who builds for search from the first commit",
    metaTitle: "Full-Stack Developer in Nepal | Next.js, React & Node.js",
    metaDescription:
      "Rijan Bhattarai, full-stack developer in Kathmandu, Nepal: Next.js, React, Node.js and databases, with technical SEO built in so your site ranks and converts.",
    primaryKeyword: "full stack developer Nepal",
    intro: [
      "I'm Rijan Bhattarai, a full-stack developer in Nepal, and I work from Kathmandu. I build websites and web apps from end to end, covering the interface, API, database and deployment.",
      "What sets my work apart is that I'm also an SEO, not just a developer. How pages are rendered, structured and linked gets decided while I write the code. So search visibility isn't an afterthought that someone else has to fix later.",
    ],
    sections: [
      {
        heading: "What have I built as a full-stack developer in Nepal?",
        answer:
          "I have built complete systems, from the database to the screen. The Hotel Pashupati POS runs orders, kitchen tickets, billing and stock for a hotel in Rautahat. The Real Estate Portal has buyer and agent accounts with an admin panel. Apple Ball College has a 3D campus, an admissions form and a staff admin.",
        body: ["Each project has a page with a real recording, the problem, what I built and the tools I used."],
        links: [
          { label: "Hotel Pashupati POS", href: "/work/hotel-pashupati-pos" },
          { label: "Real Estate Portal", href: "/work/real-estate-portal" },
          { label: "Apple Ball College", href: "/work/apple-ball-college" },
          { label: "All projects", href: "/work" },
        ],
      },
      {
        heading: "What I build",
        body: ["Most projects fall into one of three shapes, and they all share the same standard. Each one is fast, accessible and easy for search engines to read."],
        bullets: [
          "Marketing websites on Next.js with a CMS your team can edit",
          "Web apps and dashboards: authentication, roles, APIs, PostgreSQL or MongoDB",
          "Ecommerce and booking sites with Nepali payment gateways (eSewa, Khalti) or Stripe",
        ],
      },
      {
        heading: "My stack",
        body: [
          "On the front end, I use React, Next.js, TypeScript and Tailwind CSS. On the back end, I use Node.js, Express, Python and Django, with REST and GraphQL APIs. For data, I use PostgreSQL, MongoDB and Firebase, and for delivery I use Git, Docker, CI/CD, Vercel and cloud hosting.",
          "I pick the simplest tool that solves the problem in front of me. Not every site needs a database, and not every app needs microservices.",
        ],
      },
      {
        heading: "Why a developer who knows SEO saves you money",
        body: [
          "Rebuilding a site because it can't rank is the most expensive SEO problem there is. JavaScript-only rendering, missing redirects after a redesign and slow pages on mobile data are all decided in the code.",
          "When the same person designs the URL structure, writes the components and sets up Search Console, those mistakes don't happen in the first place.",
        ],
      },
    ],
    faqs: [
      { q: "Are you available for freelance projects?", a: "Yes, I take on freelance and contract projects for clients in Nepal and abroad. You can use the contact page to tell me about your project." },
      { q: "Do you work with international clients?", a: "Yes, I work remotely, communicate in English, invoice in USD and can overlap with European and US working hours." },
      { q: "What does a full-stack website cost in Nepal?", a: "A one-page starter site is NPR 15,500, and a business website starts at NPR 26,500. Custom web apps usually start from NPR 2,51,500, and the exact packages are on the pricing page." },
    ],
    relatedServices: ["nextjs-development", "web-development", "technical-seo"],
  },
  {
    path: "/seo-expert-nepal",
    group: "main",
    navLabel: "SEO expert in Nepal",
    h1: "SEO expert in Nepal who can also fix your website",
    metaTitle: "SEO Expert in Nepal | Local, Technical & AI SEO + Prices",
    metaDescription:
      "SEO expert in Nepal who is also a developer, so fixes get done. Local SEO from NPR 24,000 a month, audits from NPR 25,000, with clear monthly reports.",
    primaryKeyword: "SEO expert in Nepal",
    checked: "2026-12-25",
    packagesFrom: "local-seo",
    intro: [
      "Most SEO advice stops at a report, and then your developer has to make sense of it. They have to prioritise it and find time for it, and half of it never ships.",
      "As an SEO expert in Nepal who also writes code, I find what's holding your site back in Google and AI search. Then I fix it in the website myself, so you get one person, one plan and changes you can see in Search Console.",
    ],
    sections: [
      {
        heading: "What does an SEO expert in Nepal do?",
        answer:
          "An SEO expert in Nepal helps your business appear when people search on Google, Google Maps and AI tools like ChatGPT. The work covers your website's code and speed, the words on your pages, your Google Business Profile, and mentions on other sites. I do all four, and I make the website changes myself.",
        body: [
          "I'm Rijan Bhattarai, a developer and SEO in Kathmandu and the founder of Amar Tech. You talk to the person who does the work.",
        ],
        links: [
          { label: "About me", href: "/about-rijan-bhattarai" },
          { label: "Technical SEO", href: "/services/technical-seo" },
          { label: "Local SEO", href: "/services/local-seo" },
          { label: "AI search", href: "/seo-aeo-geo-services-nepal" },
        ],
      },
      {
        heading: "How can you check an SEO expert's work?",
        answer:
          "Check an SEO expert's own website first. Test its speed on a phone, read its page titles, and see whether it answers your question quickly. Then ask what they will change on your site in the first month, and who will make those changes.",
        body: [
          "You can test this site the same way, and open the projects I have built. For your own site, you keep full access to Search Console, so you can check every report yourself.",
        ],
        links: [
          { label: "See my projects", href: "/work" },
          { label: "What an SEO audit covers", href: "/services/technical-seo" },
        ],
      },
      {
        heading: "How I approach SEO",
        body: [
          "Rankings come from three things working together, and the first is a site Google can crawl and load quickly. The second is content that answers what your customers really search for. The third is enough trust signals, like links, reviews and mentions, to beat your rivals.",
          "I start with the one that's weakest for your site, rather than selling the same package to everyone.",
        ],
        bullets: [
          "Technical SEO: crawling, indexing, speed, schema and migrations",
          "Local SEO: Google Business Profile, reviews and map-pack rankings",
          "Content: keyword research and pages built around real search intent",
          "AI search (GEO/AEO): citations in ChatGPT, Perplexity and AI Overviews",
        ],
      },
      {
        heading: "SEO in Nepal is different",
        body: [
          "People here search in a mix of English, Romanized Nepali and Devanagari, and most use phones, often on slower connections. Tourism, education consultancies, healthcare and real estate are crowded, while many other niches are wide open.",
          "I plan for those facts with keywords in the words people really type and pages that stay fast on 4G. I also work on the local signals that matter in Kathmandu, Pokhara and beyond.",
        ],
      },
      {
        heading: "What you get every month",
        body: [
          "Each month you get a short report in plain language on what changed and what moved in rankings and enquiries. It also says what's next, so you'll always know what you're paying for.",
        ],
      },
      {
        heading: "Can you hire me remotely?",
        answer:
          "Yes, I work remotely with businesses and agencies in Nepal and abroad. A remote technical SEO audit covers how Google crawls and indexes your site, Core Web Vitals, structured data, redirects and internal links. Audits start at NPR 25,000, and I can make the fixes in your codebase myself or work beside your developers.",
        body: ["I also handle site moves and redesigns, and white-label work for agencies."],
        links: [
          { label: "SEO price in Nepal", href: "/blog/seo-cost-in-nepal" },
          { label: "All packages", href: "/pricing" },
        ],
      },
    ],
    faqs: [
      { q: "How much does SEO cost in Nepal?", a: "SEO in Nepal usually costs NPR 25,000 to 1,00,000 a month, depending on competition and scope. My local SEO starts at NPR 24,000 a month and a one-time technical audit is NPR 25,000." },
      { q: "How long does SEO take to work?", a: "Technical fixes can show results within weeks, but competitive keywords tend to take 3 to 6 months of steady work. Anyone who promises you guaranteed #1 rankings is guessing." },
      { q: "Can you guarantee first-page rankings?", a: "No, and no one can truly promise that, because Google controls the rankings. What I do guarantee is clear work, open reporting and fixes based on data." },
      { q: "Do you work with businesses outside Kathmandu?", a: "Yes, I work with businesses across Nepal and in other countries, and all the work can be done remotely." },
      { q: "Which platforms do you work on?", a: "Next.js and React are my specialty, plus Node.js back ends, WordPress and static sites." },
    ],
    relatedServices: ["technical-seo", "local-seo", "ai-search-optimization"],
  },
  {
    path: "/best-web-developer-nepal",
    group: "main",
    navLabel: "Best web developer in Nepal",
    h1: "Best web developer in Nepal: how to choose, and why clients pick Rijan",
    metaTitle: "Best Web Developer in Nepal (2026) | How to Choose + Proof",
    metaDescription:
      "Looking for the best web developer in Nepal? 7 checks to compare anyone, plus 11 real projects, public prices from NPR 15,500 and 95+ mobile speed scores.",
    primaryKeyword: "best web developer in Nepal",
    checked: "2026-11-26",
    packagesFrom: "web-development",
    intro: [
      "Search for the best web developer in Nepal and you get long directory lists, but very little proof. Most lists rank companies by reviews they collected, and some sites are paid for their placements.",
      "This page gives you a fair way to judge any developer in Nepal, me included. Use the seven checks below, then look at the real projects, prices and speed scores that back up my work.",
    ],
    sections: [
      {
        heading: "Who is the best web developer in Nepal?",
        answer:
          "The best web developer in Nepal can show you real websites that load fast on mobile data. They also give clear prices in rupees and build SEO into the code. I am Rijan Bhattarai, a Kathmandu developer who meets each of these checks. Every claim on this page links to proof you can open yourself.",
        body: [
          "No developer can honestly claim to be the best for every single project. A hospital portal, a hotel website and a quotes platform all need different skills. What you can compare is evidence, and this page is built around that evidence.",
        ],
      },
      {
        heading: "What should you check before hiring a web developer in Nepal?",
        answer:
          "Before you hire a web developer in Nepal, check seven things and ask for proof of each one. Look for live projects, mobile speed scores and a fixed price in rupees. Then check who owns the code and domain, eSewa and Khalti skills, SEO in the build and how fast they reply.",
        body: ["Here is how each check works, and where you can see the proof for my work."],
        table: {
          caption: "Seven checks for the best web developer in Nepal, with Rijan's proof",
          head: ["Check", "What to ask for", "My proof"],
          rows: [
            ["Real projects", "Links to live sites they built", "11 projects I built on the Work page, most recorded as they load and run"],
            ["Mobile speed", "A Google PageSpeed (Lighthouse) score on mobile", "This site scores 91 to 96 on mobile, and 100 for SEO and accessibility"],
            ["Clear price", "A fixed price in NPR before work starts", "Public packages from NPR 15,500, paid once"],
            ["Ownership", "Code, domain and hosting in your name", "Everything is set up in your name from day one"],
            ["Local payments", "eSewa, Khalti or Fonepay experience", "Built into the Commerce package"],
            ["SEO in the build", "Schema, sitemap, titles and speed included", "Included in every package, plus AEO and GEO for AI search"],
            ["Fast replies", "A phone or WhatsApp number that answers", "Direct phone and WhatsApp, in Nepali and English"],
          ],
          note: "Speed scores are Google Lighthouse mobile results for this website, measured on 26 November 2026.",
        },
      },
      {
        heading: "Freelancer, agency or website builder: which is best?",
        answer:
          "For most small businesses in Nepal, a skilled freelancer gives the best value. You talk to the person who writes the code, and changes happen fast. Agencies suit large projects that need a full team of specialists. Website builders look cheap, but they bill monthly in US dollars and keep your site locked in.",
        body: [
          "A good freelancer can also go much further than a ready-made template ever will. I build the site and set up your Google Business Profile myself. I also make your pages easy for ChatGPT and AI Overviews to quote.",
        ],
      },
      {
        heading: "What have I built for businesses in Nepal?",
        answer:
          "I have built websites and web apps for four clients and projects across Nepal: a hotel in Chandrapur, the same hotel's POS system, a yoga teacher and a college website. Two are live online today. Each one has a recorded walkthrough on my Work page, so you can see it working.",
        bullets: [
          "Hotel Pashupati: a 12-page hotel website with booking requests and local SEO",
          "Subina Aacharya Yoga: a membership site with a breathing visualiser and pose guide",
          "Apple Ball College: a college website with an interactive 3D campus building",
          "Hotel Pashupati POS: orders, kitchen tickets, billing and reports for the hotel's staff",
        ],
        body: [],
        links: [
          { label: "See all projects", href: "/work" },
          { label: "Hotel Pashupati", href: "/work/hotel-pashupati" },
          { label: "Hotel Pashupati POS", href: "/work/hotel-pashupati-pos" },
        ],
      },
      {
        heading: "How much does the best web developer in Nepal cost?",
        answer:
          "A good web developer in Nepal costs about NPR 15,000 to 35,000 for a small 3 to 5 page site. A site with an editor or blog costs NPR 30,000 to 80,000. My prices sit just above the market average, at NPR 15,500 for one page and NPR 26,500 for five pages.",
        body: [
          "Pricing a little above the cheapest quotes pays for custom design, speed work and SEO that a NPR 8,000 template leaves out. You pay once, and the full list of packages is shown below and on the pricing page.",
        ],
      },
    ],
    faqs: [
      { q: "Nepal ko best web developer ko ho?", a: "It depends on your project, so compare developers on real projects, mobile speed, clear prices and ownership. I am Rijan Bhattarai from Kathmandu, and my projects, prices and speed scores are all public on this website." },
      { q: "नेपालमा राम्रो वेब डेभलपर कसरी छान्ने?", a: "उसले बनाएका लाइभ वेबसाइटहरू, मोबाइलमा स्पिड स्कोर, रुपैयाँमा स्पष्ट मूल्य र कोड तथा डोमेन तपाईंकै नाममा हुने कुरा जाँच्नुहोस्। मेरो काम, मूल्य र स्कोर यही वेबसाइटमा छन्।" },
      { q: "Is a freelancer or an agency better in Nepal?", a: "For most small and medium businesses, a skilled freelancer gives better value and faster changes. Choose an agency when the project needs several specialists working at the same time, such as a large app with a design team." },
      { q: "How can I check if a web developer's site is fast?", a: "Open Google PageSpeed Insights, paste the address of a site they built and choose Mobile. A score of 90 or higher is very good, especially for visitors on mobile data in Nepal." },
      { q: "Do you work with businesses outside Kathmandu?", a: "Yes, I work with businesses all across Nepal, including Lalitpur, Bhaktapur, Pokhara and Chitwan. We talk over phone, WhatsApp and video calls, at the same price as in Kathmandu." },
    ],
    relatedServices: ["web-development", "nextjs-development", "local-seo"],
  },
  {
    path: "/cheap-website-builder-nepal",
    group: "main",
    navLabel: "Affordable website design in Nepal",
    h1: "Cheap, affordable website design in Nepal: 2026 prices compared",
    metaTitle: "Cheap Website Design in Nepal (2026 Prices) | From NPR 15,500",
    metaDescription:
      "Cheap website design in Nepal from NPR 15,500, paid once. Compare a local developer with Wix, Hostinger and Kathmandu agencies on price, eSewa and support.",
    primaryKeyword: "cheap website design Nepal",
    checked: "2026-11-26",
    packagesFrom: "web-development",
    intro: [
      "A website in Nepal can cost NPR 8,000 or NPR 4,00,000. Website builders advertise a few dollars a month, and agencies quote very different prices for the same five pages.",
      "This page puts the real numbers side by side, starting with my own packages. It also covers the two most popular AI website builders and a typical Kathmandu agency. Prices are in Nepali rupees, and the builder prices are their own published rates.",
    ],
    sections: [
      {
        heading: "How much does a cheap website cost in Nepal in 2026?",
        answer:
          "In 2026, a one-page website in Nepal costs about NPR 8,000 to 20,000. A 5-page business website costs NPR 15,000 to 35,000. My Starter site costs NPR 15,500, and you pay for it only once. Website builders like Wix start at $17 a month, which adds up to more than a local site within two years.",
        body: [
          "Published Nepali price guides put a basic brochure site at NPR 15,000 to 40,000. The same guides put a business site with a blog or editor at NPR 30,000 to 80,000. Online stores usually start around NPR 40,000 and go well past NPR 1,50,000.",
          "The cheapest quote is not always the cheapest website, so check what happens after launch. Ask who hosts it, who renews the domain and who fixes it when something breaks.",
        ],
      },
      {
        heading: "Local developer vs Wix, Hostinger and a Kathmandu agency",
        answer:
          "A local developer costs more on day one than a website builder but less over three years, with no US dollar card needed. Builders like Wix and Hostinger charge every month in dollars and keep the site on their platform. Agencies offer more people and more process, but they usually charge a higher price.",
        body: [
          "Here is how the four options compare on the questions Nepali business owners ask most.",
        ],
        table: {
          caption: "Website options in Nepal compared, 2026",
          head: ["", "Rijan Bhattarai", "Wix", "Hostinger website builder", "Typical Kathmandu agency"],
          rows: [
            ["Price", "NPR 15,500 one-page, NPR 26,500 for 5 pages, paid once", "$17 to $39 a month, billed yearly (Light to Business plans)", "$1.99 to $2.99 a month for the first 48 months, then $10.99 to $16.99 a month", "NPR 15,000 to 80,000+, depending on pages and design"],
            ["Currency", "Nepali rupees", "US dollars, by international card", "US dollars, by international card", "Nepali rupees"],
            ["eSewa, Khalti, Fonepay", "Built into Commerce sites", "No official eSewa or Khalti app found", "Not in its built-in payment list (manual payments only)", "Usually possible, often at extra cost"],
            [".com.np domain", "Help with the free .np registry application", "You connect it yourself", "You connect it yourself", "Often handled for you"],
            ["Support", "Direct phone and WhatsApp, in Nepali and English", "Help centre and chat (no Nepali)", "Live chat (no Nepali)", "Phone or office visit"],
            ["Who owns the site", "You: code, domain and accounts in your name", "Stays on Wix; the site cannot be moved elsewhere", "Stays on Hostinger's builder", "Varies; ask before you sign"],
          ],
          note:
            "Wix and Hostinger prices are their published US dollar rates in November 2026, before tax, and change often. The agency range comes from published Nepali website price guides. Check each provider before you buy.",
        },
      },
      {
        heading: "Why do website builders cost more than they look?",
        answer:
          "Website builders cost more than they look because the low price is monthly, in US dollars and often only for the first term. Wix's cheapest yearly plan is $17 a month, about $612 over three years. Hostinger's builder renews at $10.99 a month or more after its intro period.",
        body: [
          "Paying in dollars also needs an international card, and many small businesses in Nepal do not have one at all. Others pay with cards that have low dollar limits, so the site goes offline when a payment fails.",
          "Builders also lock the design to their platform, so if you leave Wix, you start again from nothing. A site I build is yours, because the code, the domain and the hosting account stay in your name.",
        ],
      },
      {
        heading: "What do you get in the NPR 15,500 Starter website?",
        answer:
          "The NPR 15,500 Starter website is a single, fast page with your services, photos, opening hours, map and contact buttons. Visitors can call or WhatsApp you in one tap, and the page includes basic SEO. It also links to your Google Business Profile, so people who search your name can find you.",
        body: [
          "It suits shops, restaurants, clinics, tutors and new businesses that need to look professional online without a big budget.",
          "When you need more pages, a blog or online payments, the site grows into the Business or Professional package. You only pay the difference in work, not for a new website.",
        ],
        bullets: [
          "One page, designed for your business, not a stock template",
          "Fast on 4G and cheaper Android phones",
          "Call and WhatsApp buttons, map and opening hours",
          "Page title, description and business schema for Google",
        ],
      },
      {
        heading: "Can my website take eSewa, Khalti or Fonepay payments?",
        answer:
          "Yes, my Commerce websites take eSewa, Khalti and card payments, and I can add Fonepay or ConnectIPS. First, you need a merchant account with each payment provider, so your business must be registered and verified. I connect the gateway, test real payments and set up order notifications.",
        body: [
          "Global builders do not offer these wallets as standard, and Wix has no official eSewa or Khalti app that I could find. Hostinger's builder lists only global gateways, plus the option to take manual payments.",
        ],
      },
      {
        heading: "Can I get a .com.np domain for my website?",
        answer:
          "Yes, Nepali citizens and businesses can register a .com.np domain through the official .np registry, which Mercantile runs. It is free to register right now, and you apply online with a document. The document can be a company registration certificate or your citizenship. I help prepare the application and connect the domain to your site.",
        body: [
          "A company domain must match the name of the company, product or brand it is for. The registry says approval can take 24 hours or more, so it is worth applying early.",
        ],
      },
    ],
    faqs: [
      { q: "Website banauna kati lagcha?", a: "With me, a one-page website costs NPR 15,500 and a 5-page business website costs NPR 26,500, paid once. Across Nepal, most developers charge NPR 15,000 to 80,000 depending on the number of pages and the design." },
      { q: "वेबसाइट बनाउन कति खर्च लाग्छ?", a: "मसँग एक पेजको स्टार्टर वेबसाइट रु. १५,५०० र ५ पेजको बिजनेस वेबसाइट रु. २६,५०० मा बन्छ। यो एक पटक मात्र तिर्ने शुल्क हो, मासिक शुल्क लाग्दैन।" },
      { q: "Sasto website banaune thau Kathmandu ma kaha cha?", a: "You do not need to visit an office, since I work over phone, WhatsApp and video calls. I am based in Kathmandu, and you get a local developer's price and support from anywhere in Nepal." },
      { q: "Is Wix or Hostinger cheaper than hiring a developer in Nepal?", a: "Only for the first few months, because Wix costs at least $17 a month, billed yearly. Hostinger's builder looks cheap at first, but it renews at $10.99 a month or more. A NPR 15,500 local website is paid once and stays yours." },
      { q: "Do I have to pay every month for my website?", a: "Not for the website itself, since you pay for the build only once. The domain and hosting are renewed yearly by their providers, in your name. A .com.np domain from the .np registry is currently free to register." },
      { q: "How long does it take to build a cheap website?", a: "A one-page Starter site is the quickest to build, and a 5-page site usually takes 2 to 3 weeks. The biggest factor is how quickly you send me your text, photos and feedback." },
    ],
    relatedServices: ["web-development", "local-seo"],
  },
  {
    path: "/seo-aeo-geo-services-nepal",
    group: "main",
    navLabel: "SEO, AEO & GEO services in Nepal",
    h1: "SEO, AEO and GEO services in Nepal: get found on Google and in AI answers",
    metaTitle: "AI SEO Expert in Nepal | SEO, AEO & GEO Services",
    metaDescription:
      "SEO, AEO and GEO services in Nepal: rank on Google and Google Maps, win featured answers and get cited by ChatGPT, Gemini and AI Overviews. From NPR 20,000.",
    primaryKeyword: "SEO AEO GEO services Nepal",
    checked: "2026-11-26",
    packagesFrom: "ai-search-optimization",
    intro: [
      "People in Nepal no longer only search Google and click ten blue links. They read Google's AI Overviews, ask ChatGPT for a suggestion and speak questions into their phones.",
      "I help Nepali businesses show up in all three places: the normal results (SEO), the direct answers (AEO) and the AI-written answers (GEO). It is one plan, because all three reward the same thing: clear, trusted, well-structured facts.",
    ],
    sections: [
      {
        heading: "Who is an AI SEO expert in Nepal?",
        answer:
          "An AI SEO expert in Nepal helps businesses get named and linked in answers from ChatGPT, Gemini, Perplexity and Google AI Overviews. The same person may be called an AEO expert or a GEO expert. I'm Rijan Bhattarai, a developer in Kathmandu, and I do this work together with normal SEO.",
        body: ["The names differ, but the job is the same: clear facts, short answers and a site that AI tools can read."],
        links: [
          { label: "How AI search works in Nepal", href: "/blog/ai-search-nepal-2026" },
          { label: "SEO expert in Nepal", href: "/seo-expert-nepal" },
        ],
      },
      {
        heading: "What is the difference between SEO, AEO and GEO?",
        answer:
          "SEO gets your pages ranked in Google's normal results and on Google Maps. AEO, answer engine optimization, gets your answer shown directly, in featured snippets, People Also Ask and voice results. GEO, generative engine optimization, gets your business named and cited inside AI answers from ChatGPT, Gemini, Perplexity and Google AI Overviews.",
        body: ["Each one looks at slightly different signals, so the work is split the same way."],
        table: {
          caption: "SEO, AEO and GEO compared for businesses in Nepal",
          head: ["", "SEO", "AEO", "GEO"],
          rows: [
            ["Where you appear", "Google results and the local Map Pack", "Featured snippets, People Also Ask, voice answers", "ChatGPT, Gemini, Perplexity, Google AI Overviews"],
            ["What the engines check", "Mobile speed, Core Web Vitals, links, matching search intent", "Short, direct answers in Q&A, lists and tables", "Consistent facts about you across trusted sites, schema, original data"],
            ["What I do for you", "Fast site, Google Business Profile, local links and pages", "40 to 60 word answers for real customer questions, like prices in NPR", "Entity setup: schema, profiles and mentions that all say the same thing"],
          ],
        },
      },
      {
        heading: "Why does AI search matter for businesses in Nepal now?",
        answer:
          "AI search matters in Nepal now because Google rolled out AI Overviews here in October 2024. Most web browsing in Nepal also happens on phones, not on computers. When an AI answer names three businesses, people often stop reading right there. If your facts are unclear or missing, the answer names a competitor instead.",
        body: [
          "DataReportal says Nepal had about 16.6 million internet users in October 2025. StatCounter shows phones made up about 69% of web traffic in Nepal in October 2026. Short, phone-friendly answers are just what both AI tools and phone users want.",
          "Most local competitors still focus only on keywords, which makes this the right time to act. Get your business described clearly now, before the AI answers settle on someone else.",
        ],
      },
      {
        heading: "What does AEO work include?",
        answer:
          "AEO work turns your pages into clear answers, so Google can lift them straight into its results. Each key question your customers ask gets its own heading and a 40 to 60 word answer right below it. Prices go in tables, steps go in numbered lists, and FAQ schema marks it all up.",
        body: ["The questions come from real searches, such as Search Console data and Google's People Also Ask. I also use the questions your staff answer on the phone every day."],
        bullets: [
          "Question-led headings with direct answers under each one",
          "Price and comparison tables in Nepali rupees",
          "FAQPage, Service and Breadcrumb schema",
          "Pages written in plain English, with Nepali where your customers use it",
        ],
      },
      {
        heading: "What does GEO work include?",
        answer:
          "GEO work makes your business a clear, verified entity that AI models trust. Your name, services, address, phone and description must match in every place they appear. That means your website, Google Business Profile, social profiles and directories all say the same thing. Schema markup links them together, and mentions on trusted Nepali sites show you are real.",
        body: [
          "AI models also need to be able to read your site, so I check that AI crawlers are allowed. I also make sure pages render as real HTML and that an llms.txt file points to your most important pages.",
        ],
        bullets: [
          "Person and LocalBusiness schema linked to all your profiles",
          "One consistent business description, used word for word everywhere",
          "Citations on Nepali directories and business sites",
          "Original facts AI tools can quote: prices, timelines, real numbers",
        ],
      },
      {
        heading: "Do you optimise for Nepali and Romanized searches?",
        answer:
          "Yes, because people in Nepal search in English, in Devanagari and in Romanized Nepali. Romanized searches look like \"website banauna kati lagcha\" or \"SEO ke ho\" in the search box. I research all three and answer each one in the words people actually type. This helps your pages match the local searches that English-only competitors miss.",
        body: [
          "Romanized questions often show up in FAQs and Google Business Profile Q&A. Devanagari pages need their own titles and descriptions, not machine translations of the English ones.",
        ],
      },
      {
        heading: "How do you measure AI search visibility?",
        answer:
          "I measure AI search visibility with a fixed list of real customer questions. Each month, I test those questions in ChatGPT, Gemini, Perplexity and Google. Each report shows whether your business is named, how it is described and which sources the AI used. Search Console and analytics then show the clicks and enquiries that follow.",
        body: [
          "No one can guarantee what an AI tool will say, and you should be wary of anyone who does. What you can measure is whether you are mentioned more often, and more accurately, month after month.",
        ],
      },
    ],
    faqs: [
      { q: "How much do SEO, AEO and GEO services cost in Nepal?", a: "An AI visibility audit costs NPR 20,000, and the monthly GEO program is NPR 50,000. If you only need local SEO, packages start at NPR 24,000 a month. All prices are one clear figure in Nepali rupees, listed on the pricing page." },
      { q: "Can you guarantee my business will appear in ChatGPT?", a: "No, I can't, because nobody controls what AI models say about any business. What I can do is make your facts clear, consistent and easy to cite. I also show you each month where you appear and how that changes." },
      { q: "Do I still need normal SEO?", a: "Yes, because AI tools lean hard on pages that already rank well and on your Google Business Profile. GEO and AEO are built on top of good SEO, not instead of it." },
      { q: "AEO र GEO भनेको के हो?", a: "AEO भनेको गुगलले सिधै देखाउने उत्तर (featured snippet, voice answer) मा आफ्नो जवाफ आउने बनाउनु हो। GEO भनेको ChatGPT, Gemini र Google AI Overviews जस्ता AI ले तपाईंको व्यवसायको नाम र जानकारी उद्धृत गर्ने बनाउनु हो।" },
      { q: "How long before AI tools start mentioning my business?", a: "Changes to your own site can be picked up by AI tools within weeks. Mentions on other sites and in AI answers usually take two to six months of steady work, depending on your rivals." },
    ],
    relatedServices: ["ai-search-optimization", "technical-seo", "local-seo"],
  },
  {
    path: "/web-developer/kathmandu",
    group: "locations",
    navLabel: "Website developer in Kathmandu",
    h1: "Affordable website developer in Kathmandu",
    metaTitle: "Affordable Website Developer in Kathmandu | From NPR 15,500",
    metaDescription:
      "Website developer in Kathmandu: fast, affordable sites from NPR 15,500, with local SEO for Thamel, Putalisadak and New Road businesses and WhatsApp support.",
    primaryKeyword: "website developer in Kathmandu",
    checked: "2026-11-26",
    intro: [
      "I'm Rijan Bhattarai, a web developer in Kathmandu who builds fast, low-cost websites for local businesses. I also make sure people find them on Google, Google Maps and AI search.",
      "Kathmandu is the hardest place in all of Nepal to get found online. A clear website and a strong Google Business Profile set apart the businesses that get calls from the ones that don't.",
    ],
    sections: [
      {
        heading: "How much does a website cost in Kathmandu?",
        answer:
          "In 2026, a one-page website in Kathmandu costs about NPR 8,000 to 20,000 to build. A 5-page business site costs more, at NPR 15,000 to 35,000. My Starter site is NPR 15,500 and my Business site is NPR 26,500, both paid once. Online stores with eSewa or Khalti start at NPR 96,500.",
        body: ["Each package includes a mobile-first design, contact buttons and the SEO basics. You can see how I compare with builders and agencies on the affordable website design page."],
      },
      {
        heading: "Which Kathmandu businesses need a better website?",
        answer:
          "In Kathmandu, the businesses that gain most from a better site are hotels, trekking agencies, education consultancies, clinics and shops. Think of hotels and trekking agencies in Thamel, consultancies around Putalisadak and Bagbazar, and shops around New Road. Each one competes with dozens of others like it nearby, so the clearest result on Google gets the enquiry.",
        body: [
          "A trekking agency needs route pages that travellers from other countries can trust. A consultancy needs pages for each country and test, like IELTS or a student visa. A clinic needs services, doctors and opening hours that are easy to find on a phone.",
        ],
      },
      {
        heading: "How does local SEO work in Kathmandu?",
        answer:
          "Local SEO in Kathmandu starts with your Google Business Profile and steady reviews. The profile also needs the right category, real photos and opening hours. Your website backs it up with the same name, address and phone, plus pages for the areas you serve, like Thamel, Baneshwor or Boudha. Google and AI tools trust details that match everywhere.",
        body: ["Search here mixes English and Romanized Nepali, so I study both and use the words your customers really type."],
      },
      {
        heading: "How do we work together if you're in Kathmandu?",
        answer:
          "We start with a short call or a meeting in the valley to understand your business. You then get preview links as the site is built, and we finish with a launch and a short training session. Most of our updates happen over WhatsApp and phone calls, in Nepali or English.",
        body: [],
        links: [
          { label: "Projects I have built", href: "/work" },
          { label: "Website price in Nepal", href: "/blog/website-cost-in-nepal" },
          { label: "SEO expert in Nepal", href: "/seo-expert-nepal" },
        ],
      },
    ],
    faqs: [
      { q: "Kathmandu ma website banauna kati lagcha?", a: "With me, a one-page website is NPR 15,500 and a 5-page business website is NPR 26,500, paid once. You only pay yearly for your domain and hosting, in your own name." },
      { q: "Can you help my business show up on Google Maps in Kathmandu?", a: "Yes, I set up or fix your Google Business Profile, link it to your site and help you collect reviews. In busy areas like Thamel, a full profile with good reviews is often the biggest win." },
      { q: "Do you build websites for trekking agencies and consultancies?", a: "Yes, and these are two of the most crowded fields in Kathmandu. Both of these need detailed pages that people can trust. I build the site and the SEO together, so the pages are made to rank." },
    ],
    relatedServices: ["web-development", "local-seo"],
  },
  {
    path: "/web-developer/lalitpur",
    group: "locations",
    navLabel: "Website developer in Lalitpur",
    h1: "Affordable website developer in Lalitpur (Patan)",
    metaTitle: "Affordable Website Developer in Lalitpur | From NPR 15,500",
    metaDescription:
      "Website developer for Lalitpur businesses: cafes in Jhamsikhel, Patan craft shops and offices in Kupondole. Fast, affordable websites from NPR 15,500.",
    primaryKeyword: "website developer in Lalitpur",
    checked: "2026-11-26",
    intro: [
      "Lalitpur mixes old and new, from craft workshops around Patan Durbar Square to busy cafes and restaurants in Jhamsikhel and Sanepa. It also has offices along Kupondole and Pulchowk, and each kind of business needs a different kind of website.",
      "I'm a developer based in Kathmandu, and I work with Lalitpur businesses on their websites. Each site I build loads fast, looks good and shows up when people search nearby.",
    ],
    sections: [
      {
        heading: "How much does a website cost in Lalitpur?",
        answer:
          "A Lalitpur business website costs NPR 15,500 for my one-page Starter site, paid once. A 5-page Business site is NPR 26,500, and you also pay for it only once. A site with a blog and full SEO costs NPR 56,500. An online store for Patan crafts, with eSewa, Khalti and cards, starts at NPR 96,500.",
        body: ["You own the site, the domain and the hosting, and there is no monthly builder fee."],
      },
      {
        heading: "What should a Lalitpur business website do?",
        answer:
          "A Lalitpur business website should match what its own customers come looking for. For cafes and restaurants in Jhamsikhel, that means menus, photos and a map. Patan craft and metalwork shops need product pages that tourists and overseas buyers can trust. Offices and IT firms need clear services, team pages and an easy way to get a quote.",
        body: [
          "Craft sellers in Patan often sell to buyers abroad, which changes what their website needs. English product pages, clear shipping details and card payments matter as much as local search.",
        ],
      },
      {
        heading: "How do you get found in Lalitpur searches?",
        answer:
          "To get found in Lalitpur searches, your Google Business Profile and website must name your exact area. Use local names like Jhamsikhel, Pulchowk or Patan Durbar Square on both. People type searches like \"cafe in Jhamsikhel\" or \"handicraft shop Patan\", not just \"Lalitpur\". Pages and photos that name those places, plus steady reviews, help you show up.",
        body: [],
      },
    ],
    faqs: [
      { q: "Lalitpur ma sasto website kaha banaucha?", a: "I build low-cost websites for Lalitpur businesses from NPR 15,500, working over phone, WhatsApp and short meetings in the valley. You get a local price, and you do not pay for an agency's office." },
      { q: "Can you build an online store for Patan handicrafts?", a: "Yes, my Commerce package includes product pages, eSewa, Khalti and card payments, and order alerts. For overseas buyers, I add clear shipping and payment details in English." },
      { q: "Do you work in person in Lalitpur?", a: "I'm based in Kathmandu, so meeting in Lalitpur is easy to arrange when it helps. Most of the work itself runs over WhatsApp, phone calls and preview links." },
    ],
    relatedServices: ["web-development", "local-seo"],
  },
  {
    path: "/web-developer/bhaktapur",
    group: "locations",
    navLabel: "Website developer in Bhaktapur",
    h1: "Affordable website developer in Bhaktapur",
    metaTitle: "Affordable Website Developer in Bhaktapur | From NPR 15,500",
    metaDescription:
      "Website developer in Bhaktapur for guesthouses, homestays, pottery and craft shops: fast, affordable sites from NPR 15,500 that rank for visitors and locals.",
    primaryKeyword: "website developer in Bhaktapur",
    checked: "2026-11-26",
    intro: [
      "Bhaktapur's businesses live on two kinds of customers. The first is visitors who come for Durbar Square, Pottery Square and juju dhau. The second is the local people around Suryabinayak and Thimi, and their number is growing fast.",
      "I build low-cost websites for both, starting with booking-ready pages for guesthouses and homestays. For local shops, schools and clinics, I build sites that are clear and fast.",
    ],
    sections: [
      {
        heading: "How much does a website cost in Bhaktapur?",
        answer:
          "A Bhaktapur business website costs NPR 15,500 for a one-page Starter site, paid once. A guesthouse or homestay usually needs the 5-page Business site at NPR 26,500, also paid once. That gives you space for rooms, photos, location and a booking enquiry form. If you want eSewa or Khalti payments, those come with the Commerce package.",
        body: [],
      },
      {
        heading: "What do Bhaktapur guesthouses and homestays need online?",
        answer:
          "Guesthouses and homestays in Bhaktapur need a site that turns visitors into direct bookings. That means real photos, room prices and a map showing the walk to Durbar Square. It also means honest reviews and an easy way to send a WhatsApp or email enquiry. Booking sites charge a commission on each stay; your own site does not.",
        body: [
          "Your Google Business Profile matters just as much as the site itself. Travellers often search \"homestay near Bhaktapur Durbar Square\" on a phone, and pick from the map.",
        ],
      },
      {
        heading: "Can pottery and craft businesses sell online?",
        answer:
          "Yes, pottery and craft shops in Bhaktapur can sell online with a simple store. The store shows product photos with prices in both rupees and dollars. It takes eSewa and Khalti for Nepali buyers and cards for buyers abroad. Short stories about how each piece is made help you stand out from mass-produced souvenirs.",
        body: [],
      },
    ],
    faqs: [
      { q: "Bhaktapur ma homestay ko website banauna kati lagcha?", a: "A homestay site with rooms, photos, map and an enquiry form usually fits my Business package at NPR 26,500, paid once. If you only need a one-page site, it costs NPR 15,500." },
      { q: "Will my guesthouse show up on Google Maps?", a: "With a full Google Business Profile, real photos and steady reviews, your chances get much better. I set up the profile and link it to your website so both support each other." },
      { q: "Can you make the site work in English for tourists?", a: "Yes, pages for tourists are written in clear English, and local pages can be in Nepali where your customers want it." },
    ],
    relatedServices: ["web-development", "local-seo"],
  },
  {
    path: "/web-developer/pokhara",
    group: "locations",
    navLabel: "Website developer in Pokhara",
    h1: "Affordable website developer for Pokhara businesses",
    metaTitle: "Affordable Website Developer in Pokhara | Hotels & Tourism",
    metaDescription:
      "Website developer in Pokhara for hotels, Lakeside cafes, paragliding and trekking operators: fast, affordable sites from NPR 15,500 built for direct bookings.",
    primaryKeyword: "website developer in Pokhara",
    checked: "2026-11-26",
    intro: [
      "Pokhara runs on tourism, from hotels and cafes along Lakeside to paragliding and boating companies. Trekking agencies for the Annapurna region are a big part of it too. Most of their customers find them on a phone, often before they even arrive.",
      "I'm based in Kathmandu and work with Pokhara businesses remotely, over WhatsApp, phone and video calls. You get a fast website built for direct bookings, at a local price.",
    ],
    sections: [
      {
        heading: "How much does a website cost in Pokhara?",
        answer:
          "A Pokhara business website costs NPR 15,500 for a one-page Starter site, paid once. A 5-page Business site is NPR 26,500, and you also pay for it only once. Hotels and tour operators with a blog and full SEO usually choose the NPR 56,500 Professional package. Online bookings with eSewa, Khalti or cards start at NPR 96,500.",
        body: [],
      },
      {
        heading: "What makes a good website for Pokhara tourism businesses?",
        answer:
          "A good tourism site in Pokhara answers a guest's questions before they ask. That means prices, what is included, safety, the best season and how to book. It loads fast on hotel Wi-Fi and phones and shows real photos and reviews. It also offers WhatsApp, so guests can book directly instead of through a booking site.",
        body: [
          "Paragliding and adventure firms also need to show clear safety details and their licences. Trekking agencies need one detailed page per route, like Annapurna Base Camp or Poon Hill, with day-by-day plans and costs.",
        ],
      },
      {
        heading: "Can you work with me if I'm in Pokhara?",
        answer:
          "Yes, I work with Pokhara businesses fully online, over WhatsApp or video calls. You send photos and details, and you review the site on preview links as it is built. Launch, training and later updates all happen online, so being in Pokhara does not change the price or speed.",
        body: [],
      },
    ],
    faqs: [
      { q: "Pokhara ma website kati ma banchha?", a: "With me, a one-page website is NPR 15,500 and a 5-page business website is NPR 26,500, paid once. Hotel and tour sites with more pages and SEO usually cost NPR 56,500." },
      { q: "Can my Lakeside hotel get more direct bookings?", a: "Usually, yes, because guests who already know your name are the easiest to win back from booking sites. That only works if your own website is fast, trustworthy and easy to book from on a phone." },
      { q: "Do you build sites for paragliding and trekking companies?", a: "Yes, I build detailed route and activity pages with prices, safety details and booking enquiries. I also add the SEO that helps those pages rank for travellers from abroad." },
    ],
    relatedServices: ["web-development", "local-seo", "ai-search-optimization"],
  },
  {
    path: "/web-developer/chitwan",
    group: "locations",
    navLabel: "Website developer in Chitwan",
    h1: "Affordable website developer for Chitwan businesses",
    metaTitle: "Affordable Website Developer in Chitwan | Bharatpur & Sauraha",
    metaDescription:
      "Website developer in Chitwan for Sauraha safari lodges, Bharatpur hospitals and colleges, and agro businesses: fast, affordable websites from NPR 15,500.",
    primaryKeyword: "website developer in Chitwan",
    checked: "2026-11-26",
    intro: [
      "Chitwan has three very different kinds of business, and the first is jungle safari lodges. These lodges and tour companies sit in Sauraha, near Chitwan National Park. The second is the hospitals, colleges and shops in Bharatpur and Narayangarh. The third is a large farming and agro-business sector.",
      "I'm a web developer in Kathmandu, and I work with clients in Chitwan online. I build low-cost, fast websites and set up the local SEO that helps people find you.",
    ],
    sections: [
      {
        heading: "How much does a website cost in Chitwan?",
        answer:
          "A Chitwan business website costs NPR 15,500 for a one-page Starter site, paid once. A 5-page Business site is NPR 26,500, and you also pay for it only once. Hospitals, colleges and lodges with many pages and a blog often need the NPR 56,500 Professional package. Online payments with eSewa or Khalti start at NPR 96,500.",
        body: [],
      },
      {
        heading: "What do Sauraha safari lodges need from a website?",
        answer:
          "Sauraha safari lodges need a website that sells the whole trip, not just a room. That means the jungle safari, canoeing and Tharu cultural programs, with their prices. Guests also want to know what is included and the best months to visit. Fast pages, real photos, reviews and a WhatsApp booking button turn visitors into direct bookings.",
        body: [],
      },
      {
        heading: "What do Bharatpur hospitals, colleges and agro businesses need?",
        answer:
          "Bharatpur hospitals need doctor profiles, departments, OPD hours and a map that work well on a phone. Colleges need program, fee and admission pages written for students and their parents. Agro businesses, such as poultry and feed suppliers, need clear product lists and contact details for farmers and bulk buyers.",
        body: [
          "For all of them, a full Google Business Profile matters as much as the site itself. That is because many searches here end on the map, not on a website.",
        ],
      },
    ],
    faqs: [
      { q: "Chitwan ma website banaune sasto thau kaha cha?", a: "I build low-cost websites for firms in Chitwan from NPR 15,500, working over phone, WhatsApp and video calls. You get the same price and support as a client in Kathmandu." },
      { q: "Can you build a website for a hospital or clinic in Bharatpur?", a: "Yes, I build sites with departments, doctor profiles, OPD timings and appointment requests, made to load fast on phones." },
      { q: "Do you work with lodges in Sauraha?", a: "Yes, I build lodge and tour sites made for bookings, with activity pages, prices, photos and WhatsApp enquiries. I also add local SEO, so you show up in searches around Chitwan National Park." },
    ],
    relatedServices: ["web-development", "local-seo"],
  },
  {
    path: "/industries/travel-trekking-seo",
    group: "industries",
    navLabel: "SEO for trekking & travel companies",
    h1: "Travel agency and trekking company SEO in Nepal",
    metaTitle: "Travel Agency & Trekking SEO in Nepal | More Direct Bookings",
    metaDescription:
      "Travel agency SEO in Nepal for trekking and tour companies: route-page SEO, international keywords, Google Maps and AI search for more direct bookings.",
    primaryKeyword: "travel agency SEO Nepal",
    intro: [
      "Nepal has thousands of trekking and tour companies, and most compete for the same searches. Think of \"Everest Base Camp trek\", \"Annapurna Circuit cost\" and \"best trekking agency in Nepal\". Showing up for those searches often decides if you have a full season or a quiet one.",
      "I've written trekking guides, such as Everest Base Camp itineraries, and I also build fast websites. Those two skills are just what travel agency SEO in Nepal needs.",
    ],
    sections: [
      {
        heading: "What ranks in Nepal travel search",
        body: ["Travellers plan their trips months ahead, and they compare their choices with care. The sites that win answer their questions better than anyone else does."],
        bullets: [
          "One deep page per trek or tour: day-by-day itinerary, altitude, difficulty, cost breakdown, permits and season",
          "Trust signals on every page: TAAN and Nepal Tourism Board registration, guide credentials, real reviews",
          "Fast pages with optimised photos, because travellers browse on hotel Wi-Fi and phones",
          "Structured data for tours, FAQs and reviews so results stand out",
        ],
      },
      {
        heading: "Direct bookings over OTA commission",
        body: [
          "Each booking that comes through your own site, not a marketplace, keeps the commission in your pocket. The goal of travel SEO isn't traffic; it's enquiries from travellers abroad who are ready to book.",
        ],
      },
    ],
    faqs: [
      { q: "Which keywords should a trekking company target?", a: "Start with keywords for a single route, like \"Manaslu Circuit trek itinerary\", and with cost and permit questions. These convert better than broad terms like \"Nepal trekking\", and I map them for each route." },
      { q: "Do you work with small agencies?", a: "Yes, and small agencies often win faster, since they can publish focused, expert content that big listing sites can't match." },
    ],
    relatedServices: ["local-seo", "web-development", "ai-search-optimization"],
  },
  {
    path: "/industries/hotel-seo-nepal",
    group: "industries",
    navLabel: "Hotel SEO in Nepal",
    h1: "Hotel SEO in Nepal: more direct bookings, less commission",
    metaTitle: "Hotel SEO in Nepal | Direct Bookings for Hotels & Guesthouses",
    metaDescription:
      "SEO for hotels, resorts and guesthouses in Nepal. Rank on Google Maps and search, win direct bookings and reduce Booking.com and Agoda commission.",
    primaryKeyword: "hotel SEO Nepal",
    intro: [
      "Booking platforms take 15 to 20% of every booking they send you. Many of those guests searched your hotel's name first and simply found the OTA listing before your own website.",
      "Hotel SEO in Nepal fixes that, so your website and Google Business Profile come up first. They should be the first, fastest and most convincing result for your own name and your area.",
    ],
    sections: [
      {
        heading: "What I work on for hotels",
        body: ["The work is a mix of local SEO, a fast website and making booking directly the easy option."],
        bullets: [
          "Google Business Profile: photos, amenities, hotel attributes and review replies",
          "Brand search: making sure your own site outranks OTAs for your hotel's name",
          "Area pages: \"hotels in Thamel\", \"lakeside hotels in Pokhara\" with genuinely useful local content",
          "A booking path that works on mobile, with WhatsApp and direct-booking incentives",
        ],
      },
      {
        heading: "How long does hotel SEO take in Nepal?",
        answer:
          "Hotel SEO in Nepal usually shows first results in four to eight weeks. That happens once your Google Business Profile, photos and reviews are in order. Ranking for busy area searches, like hotels in Thamel or Lakeside Pokhara, takes three to six months of steady work. Over time, your direct bookings grow as your site outranks the booking platforms.",
        body: ["Peak seasons matter too, so I have your pages ready before the trekking and festival seasons, when travellers search most."],
      },
    ],
    faqs: [
      { q: "Can SEO really reduce my OTA bookings?", a: "It can shift a share of those bookings from the OTAs to your own website. Guests who already know your name are the easiest to win as direct bookings. For that, your site needs to be fast, trustworthy and easy to book from." },
      { q: "Do you build hotel websites too?", a: "Yes, I build fast, mobile-first hotel websites that connect to your booking engine or to a simple enquiry flow." },
    ],
    relatedServices: ["local-seo", "web-development", "technical-seo"],
  },
  {
    path: "/hire/nextjs-developer",
    group: "hire",
    navLabel: "Hire a Next.js developer",
    h1: "Hire a remote Next.js developer who understands SEO",
    metaTitle: "Hire a Remote Next.js Developer | Freelance from Nepal",
    metaDescription:
      "Hire Rijan Bhattarai, a remote Next.js and React developer from Nepal. Production-ready, SEO-friendly builds, clear communication and USD invoicing.",
    primaryKeyword: "hire Next.js developer",
    intro: [
      "When you hire a Next.js developer, you want someone who can take a Figma file or a rough brief and ship. The site should be fast and well structured, and you should not need to hold their hand. You'd also rather not discover after launch that half your pages aren't indexed.",
      "I'm a full-stack developer based in Kathmandu (UTC+5:45), and I work remotely with clients and agencies. With me, you get both the engineering and the SEO from the same person.",
    ],
    sections: [
      {
        heading: "How engagements work",
        body: ["Clear scopes get a fixed price, while ongoing work and agency white-label builds use hourly or monthly retainers."],
        bullets: [
          "Async-first: written updates, Loom walkthroughs and preview deployments for every change",
          "Daily overlap with European mornings and US evenings",
          "Your repository, your hosting, your accounts: full ownership from day one",
          "Invoicing in USD via international transfer or Wise",
        ],
      },
      {
        heading: "What I'm strongest at",
        body: [
          "I'm strongest with the Next.js App Router, server components, metadata and structured data, and Core Web Vitals. I'm also good at setting up a headless CMS and at moving old sites to Next.js without losing search traffic.",
        ],
      },
      {
        heading: "How do I start working with you?",
        answer:
          "Send me the brief, a Figma file or a link to your current site. I reply within one business day with questions and a fixed quote or an hourly estimate. Once you agree, you get a project board, a staging link and weekly updates, and every change ships as a preview you can test first.",
        body: ["Your code lives in your own repository from the first commit, so you always own the work. You can also bring in other developers at any time."],
      },
    ],
    faqs: [
      { q: "What's your hourly rate?", a: "You can find my project rates listed on the pricing page of this website. For hourly and retainer work, tell me about the scope and I'll send a quote within one business day." },
      { q: "Do you do white-label work for agencies?", a: "Yes, I can work under your agency's brand and inside your own tools and processes." },
    ],
    relatedServices: ["nextjs-development", "technical-seo"],
  },
];

export const getLanding = (path: string) => landings.find((l) => l.path === path);
export const landingsIn = (group: Landing["group"]) => landings.filter((l) => l.group === group);
