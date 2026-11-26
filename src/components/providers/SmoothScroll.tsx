"use client";

import { ReactLenis, useLenis, type LenisRef } from "lenis/react";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/useReducedMotion";

/** Keeps ScrollTrigger in sync with Lenis' virtual scroll. Must render inside <ReactLenis>. */
function ScrollTriggerSync() {
  useLenis(ScrollTrigger.update);
  return null;
}

/**
 * Lenis smooth scroll driven by GSAP's ticker, so ScrollTrigger scenes
 * and the scroll position stay in lockstep (same setup Trionn uses).
 * Disabled entirely for prefers-reduced-motion.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<LenisRef>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    // Read the ref on every tick: Lenis is created after this effect first runs.
    const tick = (time: number) => lenisRef.current?.lenis?.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => gsap.ticker.remove(tick);
  }, [reduced]);

  // Always render <ReactLenis> so the tree keeps the same shape (switching to a bare fragment
  // would remount the whole page after hydration). Reduced motion: native-feeling scroll.
  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={reduced ? { autoRaf: true, smoothWheel: false, anchors: true } : { autoRaf: false, lerp: 0.09, anchors: true }}
    >
      <ScrollTriggerSync />
      {children}
    </ReactLenis>
  );
}
