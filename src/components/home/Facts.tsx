"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { site } from "@/content/site";

/**
 * "Key facts": cards lie slightly tilted and stand up as they scroll into view.
 * Year figures come from site.experience (confirmed by Rijan), so every page says the same.
 */
export function Facts() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]", root.current);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        cards.forEach((card, i) => {
          gsap.fromTo(
            card,
            { rotateX: 35, yPercent: 14, opacity: 0, transformOrigin: "50% 100%" },
            {
              rotateX: 0,
              yPercent: 0,
              opacity: 1,
              ease: "power2.out",
              scrollTrigger: { trigger: card, start: `top ${98 - i * 4}%`, end: "top 62%", scrub: 0.6 },
            },
          );
        });
      });
    },
    { scope: root },
  );

  const stat = "font-light text-6xl leading-none tracking-[-0.04em]";

  return (
    <section ref={root} aria-labelledby="facts-h" className="px-4 py-28 sm:px-8 sm:py-36">
      <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-6">
        <h2 id="facts-h" className="text-h1 font-light tracking-[-0.03em]">
          Key facts
        </h2>
        <p className="max-w-xs text-fg-dim">{`A snapshot of ${site.experience.yearsBuilding} years of building for the web.`}</p>
      </div>

      <ul className="mx-auto mt-14 grid max-w-7xl gap-4 [perspective:1400px] md:grid-cols-3">
        {/* Card 1: Experience */}
        <li data-card className="group relative flex min-h-[24rem] flex-col justify-between overflow-hidden rounded-lg p-7 text-ivory">
          <Image
            src="/images/rijan-suit.png"
            alt="Rijan Bhattarai in dark suit"
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/35 to-night/10" />
          <p className="relative text-sm text-ivory/80">Experience</p>
          <div className="relative flex items-end justify-between gap-4">
            <p className="max-w-[12rem] text-sm text-ivory/85">Years building websites and web apps.</p>
            <p className={stat}>
              {site.experience.yearsBuilding}
            </p>
          </div>
        </li>

        {/* Card 2: Websites delivered */}
        <li data-card className="group relative flex min-h-[24rem] flex-col justify-between overflow-hidden rounded-lg p-7 text-ivory">
          <Image
            src="/images/facts/websites-delivered.png"
            alt="Custom responsive websites delivered across Nepal"
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/35 to-night/10" />
          <p className="relative text-sm text-ivory/80">Websites delivered</p>
          <div className="relative flex items-end justify-between gap-4">
            <p className="max-w-[12rem] text-sm text-ivory/85">Custom sites for businesses across Nepal.</p>
            <p className={stat}>
              30<sup className="text-2xl text-terra">+</sup>
            </p>
          </div>
        </li>

        {/* Card 3: Open source */}
        <li data-card className="group relative flex min-h-[24rem] flex-col justify-between overflow-hidden rounded-lg p-7 text-ivory">
          <Image
            src="/images/facts/open-source.png"
            alt="Full-stack code editor with a web project open"
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/35 to-night/10" />
          <p className="relative text-sm text-ivory/80">At companies</p>
          <div className="relative flex items-end justify-between gap-4">
            <p className="max-w-[12rem] text-sm text-ivory/85">{`Years as a developer at ${site.experience.roles.map((r) => r.company).join(", ")}.`}</p>
            <p className={stat}>
              {site.experience.yearsProfessional}
            </p>
          </div>
        </li>
      </ul>
    </section>
  );
}
