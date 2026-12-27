// The free tools: one list for the /tools page, sitemap, llms.txt and footer.
export type Tool = {
  path: string;
  /** The page's H1. */
  title: string;
  navLabel: string;
  metaTitle: string;
  description: string;
  /** One line for lists of tools. */
  short: string;
  /** schema.org applicationCategory */
  category: string;
  /** Date the page's content last changed. */
  updated: string;
};

export const tools = {
  reviewCard: {
    path: "/tools/google-review-qr-code",
    title: "Google review QR code card maker, in Nepali and English",
    navLabel: "Google review QR card maker",
    metaTitle: "Free Google Review QR Code Card Maker (Nepali & English)",
    description:
      "Make a free Google review QR code card for your shop, hotel or clinic. Nepali or English wording, ready to print at A6 size. No sign-up and no watermark.",
    short: "Paste your review link and print a counter card in Nepali, English or both.",
    category: "BusinessApplication",
    updated: "2026-12-27",
  },
  comNp: {
    path: "/tools/com-np-cover-letter",
    title: ".com.np domain cover letter generator",
    navLabel: ".com.np cover letter maker",
    metaTitle: ".com.np Domain Cover Letter Generator (Free, 2026 Rules)",
    description:
      "Write a cover letter for a free .com.np domain in a minute, for a person or a company. Checks your domain name against the registry's rules, ready to print.",
    short: "Fill in your details and print the request letter for a free .com.np domain.",
    category: "BusinessApplication",
    updated: "2026-12-27",
  },
  quoteChecker: {
    path: "/tools/website-quote-checker",
    title: "Website quotation checker for Nepal",
    navLabel: "Website quote checker",
    metaTitle: "Website Quotation Checker Nepal: What Should Be Included",
    description:
      "Check a website quotation before you pay. Tick what your developer included, see what is missing and copy the questions to ask. Free, for businesses in Nepal.",
    short: "Tick what your developer's quote includes and get the questions it leaves open.",
    category: "BusinessApplication",
    updated: "2026-12-27",
  },
  esewa: {
    path: "/tools/esewa-signature-generator",
    title: "eSewa signature generator and tester (ePay v2)",
    navLabel: "eSewa signature tester",
    metaTitle: "eSewa Signature Generator & Tester (ePay v2, HMAC SHA256)",
    description:
      "Generate and check eSewa ePay v2 signatures in your browser with the public test key. Compare your HMAC SHA256 output and decode the success response.",
    short: "For developers: sign a test payment, compare your own output and decode eSewa's response.",
    category: "DeveloperApplication",
    updated: "2026-12-27",
  },
  cost: {
    path: "/tools/website-cost-calculator",
    title: "Website cost calculator for Nepal",
    navLabel: "Website cost calculator",
    metaTitle: "Website Cost Calculator Nepal (2026) | Free NPR Estimate",
    description: "Free NPR estimate based on the published packages.",
    short: "Answer four questions and see a fixed price in rupees, with the yearly running costs.",
    category: "BusinessApplication",
    updated: "2026-11-28",
  },
} satisfies Record<string, Tool>;

export const toolList: Tool[] = Object.values(tools);
