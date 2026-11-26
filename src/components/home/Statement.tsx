"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";

/**
 * Casa Momo "Between quiet minimalism..." statement over the 3D world:
 * the first word is lit, the rest brighten word by word as you scroll.
 */
export function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(ref.current!, { type: "words", aria: "none" });
        gsap.fromTo(
          split.words.slice(1),
          { opacity: 0.2 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: { trigger: ref.current, start: "top 80%", end: "bottom 45%", scrub: true },
          },
        );
        return () => split.revert();
      });
    },
    { scope: ref },
  );

  return (
    <section aria-labelledby="statement-h" className="relative px-4 pt-40 pb-32 sm:px-8 sm:pt-56">
      <h2 id="statement-h" className="sr-only">
        What I do
      </h2>
      <p ref={ref} className="mx-auto max-w-[88rem] text-statement font-light tracking-[-0.02em] [text-indent:12vw] [&>div]:[text-indent:0]">
        Between clean code and search engines, I craft digital experiences that inspire, engage and get found by the
        people looking for you.
      </p>

      <div className="mx-auto mt-24 grid max-w-[88rem] gap-10 border-t border-line pt-10 md:grid-cols-[1fr_1fr]">
        <p className="text-sm leading-relaxed text-fg-dim">
          Built in Kathmandu.
          <br />
          Working with clients in Nepal and worldwide.
        </p>
        <div className="max-w-md">
          <p className="text-lg text-fg/85">
            I build modern websites and web apps on Next.js, React and Node.js, then make them rank with technical,
            local and AI search SEO. One person, one codebase, no hand-offs.
          </p>
          <Link
            href="/about-rijan-bhattarai"
            className="mt-8 inline-flex items-center gap-6 border-b border-fg/40 pb-1.5 font-mono text-xs tracking-wide text-fg uppercase transition-colors hover:border-terra hover:text-terra"
          >
            More about me <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
