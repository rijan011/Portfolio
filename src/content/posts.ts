import { readFileSync } from "node:fs";
import { join } from "node:path";

export type Post = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  primaryKeyword: string;
  published: string; // ISO date
  updated?: string;
  readingMinutes: number;
  lang?: "en" | "ne";
  related: string[]; // service slugs
};

// Bodies live in src/content/posts/<slug>.md and were QA-checked
// with the best-seo skill script (sentence length, grade level, banned words).
// The eSewa/Khalti guide is for developers: grade 7.8 accepted (ceiling 8) for API terms.
export const posts: Post[] = [
  {
    slug: "restaurant-website-nepal",
    title: "Restaurant website in Nepal: what to include, cost and a one-month plan",
    metaTitle: "Restaurant Website in Nepal: What to Include and Cost",
    description:
      "What a restaurant website in Nepal needs: a text menu, hours, map, photos and Google Maps setup. With 2026 prices, online order advice and a one-month plan.",
    primaryKeyword: "restaurant website in Nepal",
    published: "2026-12-25",
    readingMinutes: 5,
    related: ["web-development", "local-seo"],
  },
  {
    slug: "custom-software-vs-ready-made-nepal",
    title: "Custom software or ready-made software in Nepal: which should you buy?",
    metaTitle: "Custom Software in Nepal vs Ready-Made: Which to Buy?",
    description:
      "When a Nepali business should buy ready-made software and when custom software is worth it: a comparison, 2026 costs in NPR, four questions and contract tips.",
    primaryKeyword: "custom software in Nepal",
    published: "2026-12-25",
    readingMinutes: 5,
    related: ["nextjs-development", "web-development"],
  },
  {
    slug: "how-to-choose-best-web-developer-nepal",
    title: "Who is the best web developer in Nepal? A 10-point checklist to choose one",
    metaTitle: "Best Web Developer in Nepal: How to Choose (2026 Checklist)",
    description:
      "Who is the best web developer in Nepal, and who creates the best websites? A 10-point checklist, questions to ask, red flags and fair 2026 prices in NPR.",
    primaryKeyword: "best web developer in Nepal",
    published: "2026-12-22",
    readingMinutes: 6,
    related: ["web-development", "nextjs-development"],
  },
  {
    slug: "cheap-website-nepal-worth-it",
    title: "Is a cheap website in Nepal worth it? What NPR 10,000 to 20,000 really buys",
    metaTitle: "Cheap Website in Nepal: Is It Worth It? (2026 Guide)",
    description:
      "What a cheap website in Nepal includes, when a low-cost site is worth it, warning signs of a bad deal, and a checklist for an affordable site.",
    primaryKeyword: "cheap website in Nepal",
    published: "2026-12-22",
    readingMinutes: 6,
    related: ["web-development", "local-seo"],
  },
  {
    slug: "hire-web-developer-from-nepal",
    title: "Hiring a web developer from Nepal: rates, time zone and how to vet",
    metaTitle: "Hire a Web Developer from Nepal: Rates, Time Zone, Vetting",
    description:
      "A guide for clients abroad: what Nepali web developers charge, working with UTC+5:45, how to vet a developer, contracts, payment methods and common risks.",
    primaryKeyword: "hire web developer from Nepal",
    published: "2026-12-22",
    readingMinutes: 6,
    related: ["nextjs-development", "web-development"],
  },
  {
    slug: "international-clients-web-developer-nepal",
    title: "How Nepali web developers find international clients (and get paid)",
    metaTitle: "Find International Clients as a Web Developer in Nepal",
    description:
      "Where Nepali web developers find clients abroad, how to stand out, typical rates, getting paid without PayPal, tax basics and time zones.",
    primaryKeyword: "international clients for web developers in Nepal",
    published: "2026-12-22",
    readingMinutes: 6,
    related: ["nextjs-development", "technical-seo"],
  },
  {
    slug: "how-to-become-web-developer-nepal",
    title: "How to become a web developer in Nepal: the 2026 roadmap",
    metaTitle: "How to Become a Web Developer in Nepal (2026 Roadmap)",
    description:
      "A step-by-step roadmap to become a web developer in Nepal: what to learn, free resources, portfolio projects, salaries and how to become one of the best.",
    primaryKeyword: "how to become a web developer in Nepal",
    published: "2026-12-22",
    readingMinutes: 7,
    related: ["nextjs-development", "technical-seo"],
  },
  {
    slug: "web-developer-challenges-nepal",
    title: "8 struggles web developers face in Nepal, and how to handle them",
    metaTitle: "Web Developer Struggles in Nepal: 8 Problems and Fixes",
    description:
      "The real problems web developers face in Nepal: low prices, late payments, getting paid from abroad, scope creep and trust, with a practical fix for each.",
    primaryKeyword: "web developer challenges in Nepal",
    published: "2026-12-22",
    readingMinutes: 6,
    related: ["web-development", "nextjs-development"],
  },
  {
    slug: "uses-of-a-website",
    title: "What is the use of a website? 10 uses for businesses in Nepal",
    metaTitle: "What Is the Use of a Website? 10 Uses for Business (2026)",
    description:
      "What a website is, the 10 main uses of a website for a business, uses by website type, and what makes a website actually useful, with examples from Nepal.",
    primaryKeyword: "use of website",
    published: "2026-12-22",
    readingMinutes: 6,
    related: ["web-development", "ecommerce-development"],
  },
  {
    slug: "why-website-is-important-for-business-nepal",
    title: "Why a website is important for business in Nepal (2026)",
    metaTitle: "Why a Website Is Important for Business in Nepal (2026)",
    description:
      "Why every business in Nepal needs a website in 2026: 7 reasons, website vs Facebook page, who needs one most, what to include and what it costs.",
    primaryKeyword: "why website is important for business",
    published: "2026-12-22",
    readingMinutes: 6,
    related: ["web-development", "local-seo"],
  },
  {
    slug: "esewa-khalti-integration-nextjs",
    title: "eSewa and Khalti integration in Next.js (2026): start, pay, verify",
    metaTitle: "eSewa & Khalti Integration in Next.js (2026 Guide)",
    description:
      "Add eSewa ePay v2 and Khalti ePayment to a Next.js App Router site: signed forms, paisa amounts, status and lookup checks, test logins and common mistakes.",
    primaryKeyword: "eSewa Khalti integration Next.js",
    published: "2026-11-28",
    updated: "2026-12-25",
    readingMinutes: 9,
    related: ["ecommerce-development", "nextjs-development"],
  },
  {
    slug: "ai-search-nepal-2026",
    title: "AI search in Nepal (2026): how businesses get named by ChatGPT and AI Overviews",
    metaTitle: "AI Search in Nepal (2026): AEO & GEO for Nepali Businesses",
    description:
      "How AI search works in Nepal in 2026: AI Overviews, ChatGPT and Gemini, how Nepalis search in three scripts, and a 10-step checklist to get your business named.",
    primaryKeyword: "AI search in Nepal",
    published: "2026-11-26",
    readingMinutes: 6,
    related: ["ai-search-optimization", "local-seo"],
  },
  {
    slug: "seo-cost-in-nepal",
    title: "SEO cost in Nepal (2026): monthly prices and what you get",
    metaTitle: "SEO Price in Nepal (2026): Monthly Cost & Packages",
    description:
      "How much SEO costs in Nepal in 2026: NPR 25,000 to 1,00,000 a month for most businesses, audits from NPR 10,000, and how to compare quotes.",
    primaryKeyword: "SEO cost in Nepal",
    published: "2026-11-21",
    updated: "2026-12-25",
    readingMinutes: 5,
    related: ["local-seo", "technical-seo"],
  },
  {
    slug: "website-cost-in-nepal",
    title: "Website cost in Nepal (2026): real prices by type of site",
    metaTitle: "Website Price in Nepal 2026: Cost List by Type of Site",
    description:
      "Website price in Nepal in 2026: one page from NPR 8,000, business sites NPR 55,000 to 1,20,000, online stores from NPR 40,000, plus the yearly costs.",
    primaryKeyword: "website cost in Nepal",
    published: "2026-11-21",
    updated: "2026-12-25",
    readingMinutes: 5,
    related: ["web-development", "nextjs-development"],
  },
  {
    slug: "nextjs-seo-checklist",
    title: "Next.js SEO checklist (2026): 12 settings that get you indexed",
    metaTitle: "Next.js SEO Checklist (2026): 12 Settings That Matter",
    description:
      "A practical Next.js SEO checklist for the App Router: server rendering, sitemap, metadata, canonicals, JSON-LD, Core Web Vitals and safe migrations.",
    primaryKeyword: "Next.js SEO checklist",
    published: "2026-11-21",
    readingMinutes: 6,
    related: ["technical-seo", "nextjs-development"],
  },
  {
    slug: "rank-in-chatgpt-and-ai-overviews",
    title: "How to rank in ChatGPT and Google AI Overviews",
    metaTitle: "How to Rank in ChatGPT & Google AI Overviews (GEO Guide)",
    description:
      "How to rank in ChatGPT, Perplexity and Google AI Overviews: crawl access, answer-first pages, consistent business facts and mentions on trusted sites.",
    primaryKeyword: "rank in ChatGPT",
    published: "2026-11-21",
    readingMinutes: 5,
    related: ["ai-search-optimization", "technical-seo"],
  },
  {
    slug: "seo-ke-ho",
    title: "SEO के हो (SEO ke ho)? नेपाली भाषामा सजिलो व्याख्या",
    metaTitle: "SEO के हो? (SEO Ke Ho) नेपालीमा सजिलो गाइड",
    description:
      "SEO ke ho? SEO के हो र यसले कसरी काम गर्छ? नेपाली व्यवसायका लागि SEO का तीन भाग, गुगलमा माथि आउने सजिला कदम, खर्च र नतिजा आउने समय, सजिलो नेपाली भाषामा।",
    primaryKeyword: "SEO ke ho",
    published: "2026-11-21",
    readingMinutes: 3,
    lang: "ne",
    related: ["local-seo"],
  },
  // Newer posts can go at the end: the blog page sorts by date, and "Related guides" shows the
  // first matches in this list, so adding here leaves the links on existing pages unchanged.
  {
    slug: "website-down-what-to-do",
    title: "Website down? What to do, step by step, for owners in Nepal",
    metaTitle: "Website Down? What to Do: Steps for Owners in Nepal",
    description:
      "Website down? Find out if it is the domain, the hosting, a hack or just your internet, then fix it. Covers expired .com names and .com.np reverification.",
    primaryKeyword: "website down what to do",
    published: "2026-12-27",
    readingMinutes: 4,
    related: ["web-development", "technical-seo"],
  },
  {
    slug: "website-handover-checklist",
    title: "Website handover checklist: what to get from your developer",
    metaTitle: "Website Handover Checklist: What to Get Before You Pay",
    description:
      "A website handover checklist for business owners in Nepal: every login, file and document to collect from your developer before you make the final payment.",
    primaryKeyword: "website handover checklist",
    published: "2026-12-27",
    readingMinutes: 4,
    related: ["web-development"],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export function getPostBody(slug: string) {
  return readFileSync(join(process.cwd(), "src/content/posts", `${slug}.md`), "utf8");
}
