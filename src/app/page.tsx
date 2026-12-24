import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { homeFaq } from "@/content/faq";
import { services } from "@/content/services";
import { featuredProjects, projects } from "@/content/projects";
import { WorkCard } from "@/components/work/WorkCard";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Faq } from "@/components/ui/Faq";
import { PageTransition } from "@/components/layout/PageTransition";
import { Hero } from "@/components/home/Hero";
import { MobileHero } from "@/components/home/MobileHero";
import { Statement } from "@/components/home/Statement";
import { Marquee } from "@/components/home/Marquee";
import { Facts } from "@/components/home/Facts";
import { BlurHeading } from "@/components/home/BlurHeading";

const philosophy = [
  {
    title: "Speed",
    text: "Most visitors in Nepal arrive on a phone, often on mobile data. A site that is slow there is simply slow.",
  },
  {
    title: "Clarity",
    text: "Clear pages, clear structure, clear answers. What helps a visitor decide also helps Google and ChatGPT understand you.",
  },
  {
    title: "Honesty",
    text: "No guaranteed rankings and no invented numbers. You see what moved, what didn't, and what comes next.",
  },
];

export default function Home() {
  return (
    <PageTransition>
      <div className="relative">
        {/* The page's only <h1>, shared by both heroes (each hero's wordmark is decorative). */}
        <h1 id="home-h" className="sr-only">
          {site.homeH1}
        </h1>
        {/* One of these shows: <Hero> from tablet width up, <MobileHero> on phones. */}
        <Hero />
        <MobileHero />

        <div className="relative z-10 bg-bg">
          <Statement />
        </div>

        <Marquee />

        <div className="relative z-10 bg-bg">
          <Facts />

          {/* Casa Momo "Hi, I'm Moritz" */}
          <section aria-labelledby="hi-h" className="border-t border-line px-4 py-28 sm:px-8 sm:py-36">
            <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
              <div>
                <h2 id="hi-h" className="font-serif text-h1 uppercase">
                  Hi, I&apos;m Rijan
                </h2>
                <div className="mt-8 max-w-xl space-y-5 text-lead text-fg-dim">
                  <p>
                    I&apos;m a creative developer from Kathmandu who blends technical skill with design. My work goes
                    beyond code: every site I build is meant to have a real impact on the business behind it.
                  </p>
                  <p>
                    I build front ends in React and Next.js, back ends in Node.js, and I make sure search engines and AI
                    assistants can find, read and recommend what I ship.
                  </p>
                </div>
                <ul className="mt-8 flex flex-wrap gap-2">
                  {[
                    `Founder, ${site.company.name}`,
                    `Senior Developer, ${site.experience.roles.find((r) => r.current)?.company}`,
                    `${site.experience.yearsBuilding} years building websites`,
                    `Student, ${site.education[0].institution}`,
                    ...site.credentials,
                    "UI/UX design",
                  ].map(
                    (c) => (
                      <li key={c} className="chip">
                        {c}
                      </li>
                    ),
                  )}
                </ul>
                <div className="mt-10 flex flex-wrap gap-3">
                  <ButtonLink href="/about-rijan-bhattarai">More about me</ButtonLink>
                  <ButtonLink href={site.contact.phoneHref} variant="glass" arrow={false}>
                    {site.contact.phone}
                  </ButtonLink>
                </div>
              </div>
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
                <Image
                  src="/images/rijan-suit.png"
                  alt="Portrait of Rijan Bhattarai in a dark suit"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </section>

          {/* Selected work */}
          <section aria-labelledby="work-h" className="px-4 pb-28 sm:px-8 sm:pb-36">
            <div className="mx-auto max-w-7xl">
              <div className="relative grid gap-10 border-t border-line pt-16 lg:grid-cols-2">
                <span aria-hidden="true" className="absolute top-0 left-1/2 hidden h-full w-px bg-line lg:block" />
                <div className="lg:sticky lg:top-32 lg:self-start">
                  <BlurHeading id="work-h" className="text-[clamp(3rem,8vw,7.5rem)] leading-[0.92] font-light tracking-[-0.04em]">
                    Selected work
                  </BlurHeading>
                  <p className="mt-6 max-w-sm text-fg-dim">
                    Real sites I&apos;ve built, recorded as they load and scroll.
                  </p>
                  <div className="mt-8">
                    <ButtonLink href="/work">{`All ${projects.length} projects`}</ButtonLink>
                  </div>
                </div>
                <ul className="grid min-w-0 gap-16 lg:pl-10">
                  {featuredProjects.map((p) => (
                    <li key={p.slug} className="min-w-0">
                      <WorkCard p={p} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Amar Tech: Rijan's own company */}
          <section aria-labelledby="amar-h" className="bg-night px-4 py-28 text-ivory sm:px-8 sm:py-36">
            <div className="mx-auto grid max-w-7xl items-end gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
              <h2 id="amar-h" className="font-serif text-[clamp(4rem,12vw,11rem)] leading-[0.85] tracking-[-0.02em] uppercase">
                Amar Tech
              </h2>
              <div>
                <p className="text-lead">
                  This is the company I&apos;m starting in Nepal. It opens on {site.company.opens}, and its first product already works:
                  Amar POS, billing and stock software for restaurants, hotels and shops.
                </p>
                <p className="mt-5 text-ivory/75">
                  You can use Amar POS free until the opening day. After that, we want to build for farming, health, jobs and AI.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <ButtonLink href={site.company.url} variant="light">
                    Visit Amar Tech
                  </ButtonLink>
                  <a href={`${site.company.url}/pos/demo`} className="underline decoration-ivory/40 underline-offset-4 hover:decoration-ivory">
                    Try the Amar POS demo
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Casa Momo "Apartments" list, as services */}
          <section aria-labelledby="services-h" className="border-t border-line px-4 pt-28 pb-24 sm:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="flex flex-wrap items-end justify-between gap-6">
                <p className="flex gap-1">
                  <span className="chip">{services.length}</span>
                  <span className="chip">Services</span>
                </p>
                <h2 id="services-h" className="text-h1 font-light tracking-[-0.03em]">
                  Services
                </h2>
              </div>
              <ul className="mt-14 border-t border-line">
                {services.map((s) => (
                  <li key={s.slug} className="border-b border-line">
                    <Link href={`/services/${s.slug}`} className="group grid gap-4 py-8 md:grid-cols-[1.3fr_1.2fr_auto] md:items-center md:gap-10">
                      <h3 className="text-h3 font-light transition-colors group-hover:text-terra">{s.title}</h3>
                      <p className="text-fg-dim">{s.short}</p>
                      {s.tiers[0] && (
                        <p className="flex gap-1">
                          <span className="chip">From {s.tiers[0].npr}</span>
                          <span className="chip">{s.tiers[0].usd}</span>
                        </p>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <ButtonLink href="/pricing">See all packages</ButtonLink>
              </div>
            </div>
          </section>

          {/* Casa Momo "My Philosophy" */}
          <section aria-labelledby="phil-h" className="px-4 py-28 sm:px-8">
            <div className="mx-auto max-w-7xl">
              <h2 id="phil-h" className="max-w-4xl text-statement font-light tracking-[-0.02em]">
                <span className="text-fg-faint">I believe</span> a website should work as hard as the business behind it.
              </h2>
              <ol className="mt-20 grid gap-12 md:grid-cols-3">
                {philosophy.map((p, i) => (
                  <li key={p.title} className="border-t border-line pt-6">
                    <span className="text-sm text-fg-faint">{i + 1}</span>
                    <h3 className="mt-6 font-serif text-h2 uppercase">{p.title}</h3>
                    <p className="mt-4 max-w-sm text-fg-dim">{p.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <Faq items={homeFaq} />
        </div>
      </div>
    </PageTransition>
  );
}
