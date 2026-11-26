"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const WORDS = ["Develop", "Design", "Rank", "Grow"];
/** Seconds for one full cycle (the row moving left by one copy of the words). */
const LOOP_SECONDS = 28;

/**
 * A line of large serif words that scrolls sideways in an endless loop.
 * Two identical copies sit side by side; the row moves left by exactly one copy and
 * repeats, so the seam never shows. It runs at a steady speed (scrolling does not affect
 * it), pauses on hover and while off screen, and stays still for reduced motion.
 */
export function Marquee() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const loop = gsap.to(track.current, { xPercent: -50, duration: LOOP_SECONDS, ease: "none", repeat: -1 });

        // Only run while the band is on screen.
        const visible = ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => (self.isActive ? loop.play() : loop.pause()),
        });

        // Pause under the pointer.
        const el = root.current!;
        const onEnter = () => {
          gsap.to(loop, { timeScale: 0, duration: 0.5, ease: "power2.out", overwrite: true });
        };
        const onLeave = () => {
          gsap.to(loop, { timeScale: 1, duration: 0.5, ease: "power2.in", overwrite: true });
        };
        el.addEventListener("pointerenter", onEnter);
        el.addEventListener("pointerleave", onLeave);

        return () => {
          el.removeEventListener("pointerenter", onEnter);
          el.removeEventListener("pointerleave", onLeave);
          visible.kill();
          loop.kill();
        };
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-label="Develop, design, rank, grow" className="relative z-10 overflow-hidden border-y border-line bg-bg py-14 sm:py-20">
      <div ref={track} className="flex w-max whitespace-nowrap will-change-transform" aria-hidden="true">
        {[0, 1].map((copy) => (
          // Each copy ends with the same gap that sits between words, so the loop seam is even.
          <div key={copy} className="flex items-center gap-[3vw] pr-[3vw]">
            {WORDS.map((w) => (
              <span key={w} className="flex items-center gap-[3vw]">
                <span className="font-serif text-[clamp(3.5rem,10vw,10rem)] leading-none uppercase">{w}</span>
                <span className="text-[clamp(1.5rem,3vw,3rem)] text-terra">+</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
