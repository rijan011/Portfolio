# SEO, AEO & GEO playbook: rijanbhattarai.com.np

Plan started 27 November 2026. Part 1 is already built into the website. Part 2 is the work that happens off the site and needs you (accounts, reviews, profiles). Part 3 is the 90-day calendar.

---

## Part 1: Built into the site

| Strategy item | Where it lives |
|---|---|
| Pricing & comparison hub ("cheap website builder Nepal") | `/cheap-website-builder-nepal`: answer blocks, packages, comparison table (you vs Wix vs Hostinger vs agencies), Romanized + Devanagari FAQ |
| SEO / AEO / GEO pillar page | `/seo-aeo-geo-services-nepal`: SEO vs AEO vs GEO table, Nepal data, process, pricing |
| Personal brand entity page | `/about-rijan-bhattarai` (old `/about` redirects permanently), exact bio, `ProfilePage` schema linked to the Person |
| Local landing pages | `/web-developer` hub + Kathmandu, Lalitpur, Bhaktapur, Pokhara, Chitwan, each with its own local business mix |
| Flagship research post | `/blog/ai-search-nepal-2026` (sourced data, 10-step checklist, test method) |
| Pricing (revised 26 Nov 2026) | Market price + about NPR 1,500 from published 2026 Nepal price guides: Starter 15,500, Business 26,500, Launch 36,500, Professional 56,500, Growth 81,500, Commerce from 96,500, Product from 2,51,500; Local SEO 24,000 / 39,000 / 64,000 a month |
| "Best web developer in Nepal" page | `/best-web-developer-nepal`: 7-check comparison table with proof, freelancer vs agency vs builder, projects, prices, Romanized + Devanagari FAQ |
| Answer blocks | Every question H2 on the new pages opens with a 40-60 word direct answer |
| Schema | Person (bio, AEO/GEO `knowsAbout`, `sameAs`), ProfessionalService (5 cities in `areaServed`, NPR 15,000+ `priceRange`, geo, WhatsApp `contactPoint`, English + Nepali), Service + Offers, FAQPage (landing pages, service pages and blog posts), BreadcrumbList, ProfilePage |
| AI crawler guide | `/llms.txt` with the bio, contact, cities and every key page |
| Internal links | Footer "Across Nepal" column, pricing page comparison link, cross-links between posts |

---

## Part 2: Off-site work (only you can do this)

### 2.1 The one bio (copy exactly, everywhere)

**Headline (use as the title/tagline field):**

> Rijan Bhattarai — Full-Stack Web Developer & AEO/GEO Strategist based in Nepal

On profiles that don't allow the long dash, use: `Rijan Bhattarai | Full-Stack Web Developer & AEO/GEO Strategist based in Nepal`

**Short bio (use as the about/description field):**

> Rijan Bhattarai is a full-stack web developer and AEO/GEO strategist based in Kathmandu, Nepal. He has built websites for 4 years, works as a Senior Developer at Ektukra and studies at MIT College. He builds fast, affordable websites and gets Nepali businesses found on Google, Google Maps, ChatGPT and AI Overviews.

**Facts to keep identical everywhere (confirmed 27 Nov 2026):**

- Experience: 4 years building websites, 3 years as a developer at companies
- Now: Senior Developer at Ektukra (ektukra.com). Before: Web Developer at Edusanjal (edusanjal.com) and Orka Socials (orkasocials.com)
- Education: current student at MIT College (MIT Nepal, mitnepal.edu.np), Kathmandu
- Credential: React & Node.js certified

Never write "5 years", "BSc from Tribhuvan University (2018-2022)" or "speaker at tech meetups". The old site said those, and AI answers flagged the contradictions. Check LinkedIn, GitHub, Instagram and any directory profile for these and fix them.

**NAP (name, area, phone), identical everywhere:**

- Name: Rijan Bhattarai
- Area: Kathmandu, Nepal
- Phone / WhatsApp: +977 9842621833
- Website: https://rijanbhattarai.com.np

Any difference (old phone number, "Rijan B.", a different city) weakens the entity. Fix old profiles rather than leaving them.

### 2.2 Google Business Profile (Days 1-15)

1. Create the profile at business.google.com as a **service-area business** (hide the street address if you work from home).
2. Primary category: **Website designer**. Additional: **Internet marketing service**, **Software company**.
3. Service areas: Kathmandu, Lalitpur, Bhaktapur, Pokhara, Chitwan.
4. Services with prices: Starter website (NPR 15,500), Business website (NPR 26,500), Professional website (NPR 56,500), Online store (from NPR 96,500), Custom web app (from NPR 2,51,500), Technical SEO audit (NPR 25,000), AI search visibility audit (NPR 20,000), Local SEO (from NPR 24,000/month).
5. Description: the short bio above, plus one sentence on prices.
6. Add 10+ real photos (you at work, screens of client sites) and the logo.
7. Website link: `https://rijanbhattarai.com.np/` with WhatsApp chat enabled.
8. Post once a week (a project, a tip, a price update).
9. When the profile is verified, send me its URL. It goes into the site's `sameAs` list.

### 2.3 Entity profiles to create or update

Use the same headline, bio and website link on each. Link every one back to the site, and add each URL to `site.socials` in `src/content/site.ts` so it appears in the schema `sameAs`.

| Platform | Status | Action |
|---|---|---|
| GitHub (github.com/rijan011) | exists | Bio + website + pin the open-source repo (2.4) |
| LinkedIn | exists | Headline = the headline above; About = the bio; add the projects |
| X / Instagram / Dribbble | exist | Update bio + link |
| YouTube | create | Channel description = bio; short videos: site walkthroughs, "website banauna kati lagcha" explainer |
| Dev.to or Medium | create | Republish guides with a canonical link to the original post on your site |
| Facebook page | create if missing | Same NAP; Nepali businesses often search here |

### 2.4 One free, useful GitHub repository (Days 16-45)

Build **`nepal-payments-nextjs`**: a small, documented Next.js starter that takes eSewa and Khalti payments (test mode), with a clear README in English and a short section in Nepali.

- README first line: "Accept eSewa and Khalti payments in Next.js. Made by Rijan Bhattarai (https://rijanbhattarai.com.np)."
- Add a guide post on the site ("How to add eSewa and Khalti to a Next.js website") that links to the repo, and the repo links back.
- Alternative if payments are too much at first: a tiny Bikram Sambat (BS ⇄ AD) date converter package.

### 2.5 Reviews (Days 46-90, then ongoing)

Target: 10-15 Google reviews from real clients. Never offer anything in return, and never write them yourself.

WhatsApp message template:

> Namaste [Name], thank you for working with me on [project]. If you're happy with the website, would you leave a short Google review? It helps other businesses in Nepal find me. Mentioning what I built for you (for example, the website or the SEO work) is really helpful: [review link]. Dhanyabad!

Reply to every review within a few days, using the client's service and area naturally ("Glad the Pokhara hotel site is bringing direct bookings").

### 2.6 Citations and mentions (Days 46-90)

**Priority: the directories Google ranks for "best web developer in Nepal".** In November 2026 the first results were all directory lists, so a strong profile on each one is the fastest way into that search:

- GoodFirms (Nepal web development, Kathmandu and Bagmati lists)
- Clutch (Nepal web developers)
- DesignRush (web development companies, Nepal)
- TechBehemoths (web development companies, Nepal)

Use the exact bio and NAP, link to `/best-web-developer-nepal` or the home page, add the 7 projects from `/work` (not the partner site; label the Thuprai replica as practice), and ask 3-5 clients to leave reviews on Clutch and GoodFirms (the rankings there are review-driven).


- Nepali business directories and IT company listings (check each one is still active and indexed before submitting; use the exact NAP).
- Clutch, GoodFirms and DesignRush profiles (developer directories that AI tools often cite).
- A "website by Rijan Bhattarai" footer credit on client sites, with permission.
- Guest posts or interviews on Nepali tech and business media; the AI search post makes a good pitch.
- Client case studies: ask Hotel Pashupati and other clients if you can publish before/after PageSpeed scores and enquiry numbers. Only publish real, verified numbers.

### 2.7 Monthly AI visibility test

Every month, ask these in ChatGPT, Gemini, Perplexity and Google, and log date, tool, whether you're named, and which sites are cited:

1. best affordable web developer in Nepal
2. website banauna kati lagcha
3. cheap website design Kathmandu
4. who is Rijan Bhattarai
5. SEO AEO GEO services Nepal
6. website developer in Pokhara
7. how much does a website cost in Nepal
8. web developer for hotel website Nepal
9. वेबसाइट बनाउन कति खर्च लाग्छ
10. eSewa Khalti website developer Nepal

Sites that keep getting cited are the next places to get listed on.

---

## Part 3: 90-day calendar

| Dates | Focus | Done when |
|---|---|---|
| 27 Nov - 11 Dec 2026 (Days 1-15) | Deploy the site; submit sitemap in Google Search Console and Bing Webmaster Tools; request indexing of the 9 new URLs; create + verify Google Business Profile; update all profiles with the one bio | GBP verified, all new URLs indexed, profiles match |
| 12 Dec 2026 - 10 Jan 2027 (Days 16-45) | Publish the GitHub repo + its guide post; first 2 client case studies with real numbers; YouTube channel with 2 short videos; weekly GBP posts | Repo live and linked both ways; 2 case studies published |
| 11 Jan - 24 Feb 2027 (Days 46-90) | 10-15 Google reviews; 10 citations; 1-2 guest posts or mentions on Nepali sites; monthly AI visibility test x2; refresh prices/"checked" dates | Reviews and citations done; AI test log shows the trend |

### Before going live, still needed from you

- Public email address (site and schema)
- Booking link (Cal.com / Calendly), optional
- Verified numbers for any case study
- Confirm the Business, Professional and Commerce prices are still current
- Confirm you're happy to meet clients in person inside Kathmandu Valley (the Kathmandu and Lalitpur pages say meetings are easy to arrange)
- Resend API key for the contact form
