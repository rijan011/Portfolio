import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { absoluteUrl, buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/lib/jsonld";
import { videos, youtube } from "@/content/videos";
import { YouTubeVideo } from "@/components/media/YouTubeVideo";
import { PageTransition } from "@/components/layout/PageTransition";
import { PageHeader } from "@/components/ui/PageHeader";
import { CtaBlock } from "@/components/ui/CtaBlock";

export const metadata: Metadata = buildMetadata({
  title: "Rijan Bhattarai | Web Developer, Founder of Amar Tech",
  description:
    "Who is Rijan Bhattarai? A full-stack web developer and SEO in Kathmandu, Nepal, and founder of Amar Tech. See his story, work, skills and experience.",
  path: "/about-rijan-bhattarai",
  absolute: true,
  type: "profile",
});

const PATH = "/about-rijan-bhattarai";

const skills = [
  { group: "Front end", items: ["React", "Next.js", "TypeScript", "Vue.js", "Tailwind CSS", "HTML5 & CSS3"] },
  { group: "Back end", items: ["Node.js & Express", "Python & Django", "REST & GraphQL", "PostgreSQL", "MongoDB", "Firebase"] },
  { group: "SEO, AEO & GEO", items: ["Technical SEO", "Local SEO & Google Business Profile", "Answer engine optimization (AEO)", "Generative engine optimization (GEO)", "Schema markup", "Core Web Vitals"] },
  { group: "Design & delivery", items: ["Figma", "Design systems", "Git & GitHub", "CI/CD", "Docker", "Vercel & cloud hosting"] },
];

const principles = [
  { title: "Speed is a feature", text: "Most of my visitors are on phones in Nepal, on mobile data. If a page is slow there, it's slow." },
  { title: "Honest over impressive", text: "No guaranteed rankings, no invented numbers. I report what moved and what didn't." },
  { title: "Own your stack", text: "Your code, your domain, your accounts. You're never locked in to me." },
];

export default function AboutPage() {
  return (
    <PageTransition>
      {/* ProfilePage: tells search and AI engines this page is about the Person entity (#person). */}
      <JsonLd
        data={{
          "@type": "ProfilePage",
          "@id": absoluteUrl(`${PATH}#page`),
          url: absoluteUrl(PATH),
          name: `About ${site.name}`,
          mainEntity: { "@id": `${site.url}/#person` },
          dateModified: "2026-12-25",
        }}
      />
      <PageHeader
        crumbs={[{ name: "About", path: PATH }]}
        title="I'm Rijan Bhattarai, a full-stack web developer and AEO/GEO strategist in Nepal."
        intro={[
          site.bio,
          "I build websites and web apps end to end, from interface to database, and I make them rank. For most businesses those are two separate hires who rarely talk to each other. I do both, so search is part of the build instead of a fix afterwards.",
          `I'm based in ${site.location.city}, Nepal, and work with businesses here and with clients and agencies abroad.`,
        ]}
      />

      <section aria-labelledby="story-h" className="px-4 py-16 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 border-t border-line pt-12 lg:grid-cols-[1fr_1.6fr]">
          <h2 id="story-h" className="text-h2 font-light tracking-[-0.03em]">
            How I got here
          </h2>
          <div className="max-w-[65ch] space-y-5 text-lg text-fg-dim">
            <p>
              I started building websites {site.experience.yearsBuilding} years ago. For the last{" "}
              {site.experience.yearsProfessional} years I&apos;ve worked as a developer at Nepali companies: Edusanjal,
              Orka Socials and Ektukra, where I&apos;m now a Senior Developer. Alongside that, I&apos;m a student at{" "}
              {site.education[0].institution} in {site.education[0].city}.
            </p>
            <p>
              Again and again, I watched good-looking sites go live and get no traffic. So I learned SEO properly:
              crawling, indexing, content, local search, and now AI search. The more I learned, the clearer it became
              that most SEO problems are really development problems.
            </p>
            <p>
              That&apos;s the work I do now: websites that are engineered to be found, and SEO that ships as real fixes in
              the code.
            </p>
            <p>
              Now I&apos;m starting my own company,{" "}
              <a href={site.company.url} className="text-fg underline decoration-line underline-offset-4 hover:text-terra">
                Amar Tech
              </a>
              . Its first product is{" "}
              <a href={`${site.company.url}/pos`} className="text-fg underline decoration-line underline-offset-4 hover:text-terra">
                Amar POS
              </a>
              , which I first wrote for a hotel in Rautahat. The company opens on {site.company.opens}.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-7xl">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-line bg-surface">
            <Image
              src="/images/showcase/developer-workspace.png"
              alt="Full-stack developer workspace in Kathmandu with code editor, mechanical keyboard and ambient lighting"
              fill
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="principles-h" className="px-4 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl border-t border-line pt-12">
          <h2 id="principles-h" className="text-h2 font-light tracking-[-0.03em]">
            How I work
          </h2>
          <ul className="mt-12 grid gap-10 md:grid-cols-3">
            {principles.map((p) => (
              <li key={p.title}>
                <h3 className="text-h3 font-normal">{p.title}</h3>
                <p className="mt-3 text-fg-dim">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="skills-h" className="px-4 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl border-t border-line pt-12">
          <h2 id="skills-h" className="text-h2 font-light tracking-[-0.03em]">
            Skills and tools
          </h2>
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((s) => (
              <div key={s.group}>
                <h3 className="text-sm text-fg-faint">{s.group}</h3>
                <ul className="mt-4 space-y-2">
                  {s.items.map((i) => (
                    <li key={i} className="border-t border-line pt-2">
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="exp-h" className="px-4 py-16 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 border-t border-line pt-12 lg:grid-cols-[1fr_1.6fr]">
          <h2 id="exp-h" className="text-h2 font-light tracking-[-0.03em]">
            Experience
          </h2>
          <div>
            <p className="max-w-[60ch] text-lg text-fg-dim">
              {site.experience.yearsBuilding} years building websites, {site.experience.yearsProfessional} of them as a
              developer at these companies.
            </p>
            <ul className="mt-8 space-y-6">
              {site.experience.roles.map((r) => (
                <li key={r.company}>
                  <p className="text-h3 font-normal">
                    {r.role}, {r.company}
                  </p>
                  <p className="mt-1 text-fg-dim">
                    <a href={r.url} target="_blank" rel="noopener" className="underline decoration-line underline-offset-4 transition-colors hover:text-terra">
                      {r.url.replace(/^https?:\/\//, "")}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                    {r.current && <span className="font-mono text-sm"> · now</span>}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="edu-h" className="px-4 py-16 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 border-t border-line pt-12 lg:grid-cols-[1fr_1.6fr]">
          <h2 id="edu-h" className="text-h2 font-light tracking-[-0.03em]">
            Education and credentials
          </h2>
          <ul className="space-y-6">
            {site.education.map((e) => (
              <li key={e.institution}>
                <p className="text-h3 font-normal">
                  {e.status}, {e.institution} ({e.alsoKnownAs})
                </p>
                <p className="mt-1 text-fg-dim">
                  <a href={e.url} target="_blank" rel="noopener" className="underline decoration-line underline-offset-4 transition-colors hover:text-terra">
                    {e.url.replace(/^https?:\/\//, "")}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>{" "}
                  · {e.city}
                </p>
              </li>
            ))}
            {site.credentials.map((c) => (
              <li key={c}>
                <p className="text-h3 font-normal">{c}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="yt-h" className="px-4 py-16 sm:px-8">
        {/* VideoObject schema so search and AI engines link these videos to Rijan */}
        <JsonLd
          data={videos.map((v) => ({
            "@type": "VideoObject",
            name: v.title,
            description: v.summary,
            thumbnailUrl: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`,
            uploadDate: v.published,
            embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}`,
            url: `https://www.youtube.com/watch?v=${v.id}`,
            creator: { "@id": `${site.url}/#person` },
          }))}
        />
        <div className="mx-auto max-w-7xl border-t border-line pt-12">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 id="yt-h" className="text-h2 font-light tracking-[-0.03em]">
                On YouTube
              </h2>
              <p className="mt-4 max-w-[60ch] text-lg text-fg-dim">
                Away from client work, I vlog about life in Kathmandu: student pressure, quitting my job to follow my passion, and the days that surprise me.
              </p>
            </div>
            <a
              href={youtube.url}
              target="_blank"
              rel="noopener me"
              className="inline-flex min-h-11 items-center rounded-full border border-line px-5 transition-colors hover:border-fg/40"
            >
              {youtube.name} ↗<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
          <ul className="mt-10 grid gap-8 md:grid-cols-3">
            {videos.map((v) => (
              <li key={v.id} className="min-w-0">
                <YouTubeVideo id={v.id} title={v.title} />
                <h3 className="mt-4 text-lg">{v.title}</h3>
                <p className="mt-1 text-sm text-fg-dim">{v.summary}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="find-h" className="px-4 py-16 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 border-t border-line pt-12 lg:grid-cols-[1fr_1.6fr]">
          <h2 id="find-h" className="text-h2 font-light tracking-[-0.03em]">
            Find me elsewhere
          </h2>
          <ul className="flex flex-wrap gap-3">
            {Object.entries(site.socials).map(([k, href]) => (
              <li key={k}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener me"
                  className="inline-flex min-h-11 items-center rounded-full border border-line px-5 capitalize transition-colors hover:border-fg/40"
                >
                  {k === "x" ? "X (Twitter)" : k === "github" ? "GitHub" : k === "linkedin" ? "LinkedIn" : k === "youtube" ? "YouTube" : k}
                </a>
              </li>
            ))}
            <li>
              <Link href="/work" className="inline-flex min-h-11 items-center rounded-full bg-fg/10 px-5 hover:bg-fg/20">
                My work
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <CtaBlock related={["nextjs-development", "technical-seo", "local-seo"]} />
    </PageTransition>
  );
}
