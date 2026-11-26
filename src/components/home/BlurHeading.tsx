"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";

/** Trionn "Selected work": letters sharpen out of a blur in random order as you scroll. */
export function BlurHeading({ children, id, className = "" }: { children: string; id?: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(ref.current!, { type: "words,chars", aria: "auto" });
        gsap.fromTo(
          split.chars,
          { opacity: 0, filter: "blur(14px)" },
          {
            opacity: 1,
            filter: "blur(0px)",
            ease: "none",
            stagger: { each: 0.06, from: "random" },
            scrollTrigger: { trigger: ref.current, start: "top 90%", end: "top 45%", scrub: true },
          },
        );
        return () => split.revert();
      });
    },
    { scope: ref },
  );

  return (
    <h2 id={id} ref={ref} className={className}>
      {children}
    </h2>
  );
}
