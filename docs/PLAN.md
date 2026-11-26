# rijanbhattarai.com.np — Rebuild Plan

Goal: a premium, glass-morphism portfolio that (1) ranks for SEO-expert and developer keywords in Nepal, (2) wins clients locally and internationally, and (3) feels like Casa Momo's calm + Trionn's 3D scroll.

## Decisions (2026-11-21)
- **Positioning:** developer-first hybrid — "Full-Stack Developer & SEO Expert in Nepal".
- **Theme:** dark luxury glass (olive-black `#0E1201`, cream `#FFF0CA`, terracotta `#BC6F45`).
- **Pricing:** 3-tier packages in NPR + USD. Draft numbers are in `src/content/services.ts`, to be confirmed.
- **Old design:** moved out of the repo to `../Portfolio-old-design/`. The nested POS project went to `../POS system (copy from Portfolio)` (its uncommitted changes differ from `../POS system`).

## Status
- [x] Chunk 0: clean-up, deps (gsap, lenis, three, R3F, drei), `src/content/*`, base layout, build green
- [x] Chunk 1: design system & shell (see docs/DESIGN.md): tokens, fonts, Lenis+GSAP, glass nav + mobile menu, footer with NAP, skip link, reduced-motion/transparency
- [x] Chunk 2: CSS-only preloader (first visit/session, reduced-motion safe) + React ViewTransition route transitions
- [x] Chunk 3: home: WebGL glass lens (desktop, loads on first intent), scroll statement, pinned 3D services stack, horizontal work rail, process, "not a fit", FAQ
- [x] Chunk 4: lib/seo.ts, JSON-LD graph (Person/WebSite/ProfessionalService + Service/FAQ/Breadcrumb/BlogPosting), sitemap, robots, OG images, llms.txt, 301s, 410s, real 404s
- [x] Chunk 5: /seo-expert-nepal, /full-stack-developer-nepal, /services + 5 service pages, /pricing
- [x] Chunk 6: /about, /work + 4 case studies (results labelled "reported" until verified)
- [x] Chunk 7: /contact: server action + Resend, validation, honeypot, prefill from pricing
- [x] Chunk 8: blog: 4 English posts (QA-passed, grade 7.2 to 7.4) + Nepali "SEO के हो?"
- [x] Chunk 9: QA: SEO audit 0 problems on 27 URLs; Lighthouse SEO 100 / BP 100; desktop perf 100; mobile perf 94 to 96
- [x] Chunk 10: /industries (travel/trekking, hotel), /hire (Next.js dev, SEO expert)

### Before launch (needs Rijan)
- Confirm/replace TODOs in src/content/site.ts (email, WhatsApp, booking link, education)
- Verify project results in src/content/projects.ts, set `verified: true`, add client names/screenshots
- Confirm draft prices in src/content/services.ts
- Review the "How I got here" story on /about (drafted from site facts; edit to your real story)
- Set RESEND_API_KEY / CONTACT_TO / CONTACT_FROM in hosting (see .env.example)
- Copy mount.pdf, god.pdf, room.pdf into /public if those old PDF links should keep working
- After deploy: Search Console + Bing, submit sitemap, Google Business Profile, directory profiles

---

## 1. Research findings

### Reference sites (inspected from raw HTML/JS)

| | Casa Momo | Trionn |
|---|---|---|
| Built with | Framer | Next.js + **Three.js** (WebGLRenderer, ShaderMaterial) + **GSAP ScrollTrigger + SplitText** + **Lenis** |
| Type | Lay Grotesk (sans) + EL PACRE (display) | Uppercase micro-labels, "✦" eyebrows |
| Palette | cream `#FFF0CA`, olive-black `#0E1201`, terracotta `#BC6F45`, link blue `#0099FF` | near-black `#0C0C0C`/`#111214`, greys `#D8D8D8`, red accent `#D9432B` |
| What to take | Preloader + calm pacing, huge split wordmark ("CASA / MOMO"), letter-by-letter nav hover, numbered principles (1/2/3), short statements, lots of whitespace | Smooth 3D scroll system, WebGL hero, pinned sections, work grid → case pages, stats ("050+ projects"), "Who we're not for", process (Understand → Build → Refine), contact form with **service + budget selects**, Calendly "Book a 30-min call" |

### Current live site (rijanbhattarai.com.np)
- Static `.html` pages. No `sitemap.xml` (404). `robots.txt` only points to an image sitemap with one URL.
- **Positioning conflicts:** "Creative Developer & Designer" (home), "AI & Data Science Student" (profile article), "SEO content writer… Orka Socials" (image sitemap).
- Off-topic pages hurt topical authority: `amazon.html` (iPhone accessories), `black.html` (Nepal history), generic digital-marketing posts with hotlinked images.
- Home stat counters render as `0`. The AI article's metrics and certifications aren't backed up anywhere else.
- Real assets: phone +977 9842621833, GitHub `rijan011`, LinkedIn, X, Instagram, Dribbble; POS System, Articles Platform, Website Designing and Travel PDF projects.

### SERP / keyword landscape (estimates; verify from a Nepal IP)
- "SEO expert in Nepal" is won mostly through **directory profiles** (Clutch, GoodFirms, DesignRush) + Google reviews, and self-written listicles. High difficulty; a long game.
- **"Next.js / full-stack developer Nepal" has no strong personal site ranking.** This is the easiest commercial win.
- Almost nobody **credibly combines technical SEO with Next.js engineering**. That combination is the brand angle.
- Benchmark competitor: arjankc.com.np (pricing table, FAQ schema, industry + city pages, Nepal-specific blog).
- Emerging, low-competition niches: **GEO/AEO (AI search) Nepal**, **travel/trekking/hotel SEO**, cost guides.
- The brand query "Rijan Bhattarai" currently returns other people. It's easy to claim with Person schema + `sameAs` + consistent profiles.

---

## 2. Positioning & keyword targets

**Brand line:** *Rijan Bhattarai — SEO Expert & Full-Stack Developer in Nepal.* "I build websites that rank."

| Cluster | Primary keywords | Page |
|---|---|---|
| Brand | Rijan Bhattarai, who is Rijan Bhattarai | `/`, `/about` |
| SEO (money) | SEO expert in Nepal, SEO expert Kathmandu, freelance SEO Nepal | `/seo-expert-nepal` |
| Dev (money) | full stack developer Nepal, web developer in Nepal, Next.js developer Nepal | `/full-stack-developer-nepal` |
| Services | technical SEO, local SEO, ecommerce SEO, AI search optimization (GEO/AEO), web development, Next.js development, SEO-safe website migration | `/services/*` |
| Pricing | SEO cost/price in Nepal, website cost in Nepal | `/pricing` + blog |
| Industries | travel/trekking SEO, hotel SEO Nepal | `/industries/*` (phase 2) |
| International | hire Next.js developer, hire SEO expert remote, white-label SEO | `/hire/*` (phase 2) |
| Informational | Next.js SEO checklist, GEO guide, SEO ke ho (Nepali) | `/blog/*` |

Rule: one primary keyword per URL, no doorway pages (city pages only with unique local content).

---

## 3. Design system

- **Base:** Casa Momo calm. Warm cream / deep olive-black, terracotta accent, oversized display type, generous whitespace.
- **Layer:** Apple "liquid glass". Translucent panels (`backdrop-filter: blur() saturate()`), 1px specular inner border, soft inner highlight, glass nav pill, glass cards over a slowly moving blurred gradient / WebGL field.
- **Type:** Free, `next/font`-hosted stand-ins for the references. A display serif (e.g. Instrument Serif / Fraunces) + a grotesk (e.g. Inter Tight / Geist). Lay Grotesk is commercial.
- **Motion:** Lenis smooth scroll + GSAP ScrollTrigger/SplitText. Three.js (via React Three Fiber) for the hero glass object and scroll-driven camera. Everything is gated by `prefers-reduced-motion`.
- **Signature moments:**
  1. Preloader: count 000→100, split wordmark "RIJAN / BHATTARAI", curtain/clip-path exit. First visit only, ≤ ~1.8s.
  2. Hero: glass sphere (refractive transmission material) that reacts to scroll and cursor. Reuses the "sphere transforming" idea already in `/public`.
  3. 3D scroll: pinned services stack with perspective `rotateX`/`translateZ`, a horizontal work rail, and a camera path through sections.
  4. Letter-roll nav hover, magnetic buttons, custom cursor on desktop only.

**SEO/performance guardrails:** all text is server-rendered HTML. 3D/animation is lazy-loaded client-side enhancement with a static fallback image. The hero LCP element is text, not canvas. Target Lighthouse ≥ 90 mobile, LCP < 2.5s, CLS < 0.1, INP < 200ms. WebGL is disabled on low-power/mobile, which gets a lighter CSS version.

---

## 4. Information architecture (phase 1 = ★)

```
/                              ★ Home
/about                         ★ Who is Rijan Bhattarai
/seo-expert-nepal              ★ SEO money page
/full-stack-developer-nepal    ★ Dev money page
/services                      ★ index
  /technical-seo               ★
  /local-seo                   ★
  /ai-search-optimization      ★ (GEO/AEO)
  /web-development             ★
  /nextjs-development          ★
  /ecommerce-seo, /seo-website-migration   (phase 2)
/work                          ★ index + /work/[slug] case studies
/pricing                       ★ NPR + USD
/blog                          ★ index + /blog/[slug] (MDX)
/contact                       ★ form (service + budget) + WhatsApp + call booking
/industries/*, /hire/*, /locations/*      (phase 2)
```

**Old URL redirects (301), so existing equity isn't lost:**
`react-development.html` → `/services/nextjs-development`, `backend-development.html` → `/full-stack-developer-nepal`, `ui-ux-design.html` → `/services/web-development`, `ultimate-guide.html` → `/blog/web-development-guide`, `project.html` → `/blog/seo-friendly-content-tips`, `tips.html` → `/blog/seo-ranking-factors`, `rijan-authority-profile.html` & `rijan-ai-data-science-article.html` → `/about`, `portfolio-article.html` → `/blog`. `amazon.html`, `black.html` → 410 Gone (off-topic).

---

## 5. Technical SEO checklist

- Typed `lib/seo.ts` helper: unique title/description/canonical/OG per page via the Metadata API. `themeColor` goes in `viewport` (deprecated in metadata).
- `app/sitemap.ts`, `app/robots.ts`, dynamic `opengraph-image.tsx` per page.
- JSON-LD (escaped `<` → `<`, per Next docs):
  - `Person` + `WebSite` + `ProfessionalService` (areaServed Nepal + worldwide, `sameAs` to all profiles)
  - `Service` + `OfferCatalog` on service pages
  - `FAQPage` where there's an FAQ
  - `BreadcrumbList` on every inner page
  - `Article` with author on posts
  - Reviews only if real
- `/llms.txt` + clean semantic headings for AI search / GEO.
- Internal linking: every service ↔ related case study ↔ related blog post. Breadcrumbs on every inner page.
- `next/image` (AVIF/WebP), `next/font`, no hotlinked images.

**Off-site (your to-do, can't be done in code):**
- Google Business Profile (Kathmandu, "Internet marketing service")
- Search Console + Bing Webmaster
- Clutch / GoodFirms / DesignRush / Upwork profiles with an identical name, phone and city
- Collect Google reviews from past clients

---

## 6. Implementation chunks

Each chunk ends in a working, buildable state that you review before the next.

| # | Chunk | Deliverables |
|---|---|---|
| **0** | Clean-up & foundation | Move `src/app/projects/POS system` (1.6 GB nested repo) out of `src/`. Archive Minecraft/Sony components to `_archive/`. Remove duplicate media. Install gsap, lenis, three, @react-three/fiber/drei. Rewrite `portfolioData.ts` → typed `src/content/` with **real** data only. |
| **1** | Design system & shell | Tokens (CSS vars, light/dark), fonts, glass primitives (`GlassPanel`, `GlassButton`), glass nav with letter-roll links, footer with NAP, Lenis + GSAP provider, reduced-motion handling |
| **2** | Preloader & transitions | Casa-Momo-style counter + split wordmark + curtain exit (first visit), route transitions |
| **3** | Home + 3D scroll | Hero (H1 text + R3F glass sphere), "I build websites that rank" statement, pinned 3D services stack, horizontal work rail, numbered process (1/2/3), stats, FAQ, CTA |
| **4** | Technical SEO base | `lib/seo.ts`, sitemap, robots, OG images, JSON-LD graph, breadcrumbs, 301/410 redirects, `llms.txt` |
| **5** | Money pages | `/seo-expert-nepal`, `/full-stack-developer-nepal`, `/services/*` (5), `/pricing` |
| **6** | Proof | `/about`, `/work` + case-study template (problem → approach → GSC/Lighthouse results) |
| **7** | Contact & conversion | Form (service + budget + message) via server action → email, WhatsApp/Viber links, booking link, sticky mobile CTA |
| **8** | Blog | MDX pipeline, post template with Article schema, first 3 pillars: *SEO Cost in Nepal 2026*, *Next.js SEO Checklist 2026*, *How to Rank in ChatGPT & AI Overviews* |
| **9** | QA & launch | Lighthouse/CWV pass, a11y (keyboard, contrast, motion), cross-device, Search Console submission |
| **10** | Phase 2 | Industry pages (travel/trekking, hotel), `/hire/*` (USD), Nepali "SEO ke ho" post, more case studies |

---

## 7. Content I need from Rijan (blocks chunks 0, 5 and 6)

- Public email for the site, and whether to show WhatsApp on +977 9842621833
- Real projects/clients: name, URL, your role, and 1–3 **verifiable** results (rankings, traffic, Lighthouse). Search Console screenshots are gold.
- Work history: companies/freelance, dates, titles. Education as it really stands (completed BSc vs current student?).
- SEO background (e.g. Orka Socials training), certifications with issuer + year
- Pricing: show packages (NPR + USD), "from" prices, or no prices
- Testimonials (name, company, quote, with permission)
- A professional photo (Person schema + About + OG image)
- Booking link (Calendly/Cal.com), if wanted
