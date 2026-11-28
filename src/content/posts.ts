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
    slug: "esewa-khalti-integration-nextjs",
    title: "eSewa and Khalti integration in Next.js (2026): start, pay, verify",
    metaTitle: "eSewa & Khalti Integration in Next.js (2026 Guide)",
    description:
      "Add eSewa ePay v2 and Khalti ePayment to a Next.js App Router site: signed forms, paisa amounts, status and lookup checks, test logins and common mistakes.",
    primaryKeyword: "eSewa Khalti integration Next.js",
    published: "2026-11-28",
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
    metaTitle: "SEO Cost in Nepal (2026): Monthly Prices & Packages",
    description:
      "How much SEO costs in Nepal in 2026: NPR 25,000 to 1,00,000 a month for most businesses, audits from NPR 10,000, and how to compare quotes.",
    primaryKeyword: "SEO cost in Nepal",
    published: "2026-11-21",
    readingMinutes: 5,
    related: ["local-seo", "technical-seo"],
  },
  {
    slug: "website-cost-in-nepal",
    title: "Website cost in Nepal (2026): real prices by type of site",
    metaTitle: "Website Cost in Nepal (2026): Prices by Type of Site",
    description:
      "What a website costs in Nepal in 2026, from NPR 15,000 brochure sites to NPR 2,00,000+ online stores, plus yearly costs and how to get an accurate quote.",
    primaryKeyword: "website cost in Nepal",
    published: "2026-11-21",
    updated: "2026-11-28",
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
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export function getPostBody(slug: string) {
  return readFileSync(join(process.cwd(), "src/content/posts", `${slug}.md`), "utf8");
}
