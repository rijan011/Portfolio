"use client";

import { gsap } from "@/lib/gsap";
import { introConfig as C } from "./introConfig";

/**
 * Resolves once the intro has revealed the hero media (or right away when there is no
 * intro), so the clip starts on screen instead of half-way through behind the intro.
 */
function heroRevealed() {
  const html = document.documentElement;
  const done = () => !html.classList.contains("intro-run") || html.classList.contains("intro-ui");
  return new Promise<void>((resolve) => {
    if (done()) return resolve();
    const mo = new MutationObserver(() => {
      if (!done()) return;
      mo.disconnect();
      resolve();
    });
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });
  });
}

/**
 * Plays a muted <video> by itself, once, from its first frame (the poster underneath is
 * that same frame, so the hand-over is seamless). It starts once the intro has shown the
 * hero, pauses while `stage` is off-screen and resumes when it comes back. When it reaches
 * its end it stays on the last frame and `onEnd` runs (once).
 *
 * The video stays transparent until it is really playing: when the browser refuses to
 * autoplay (iPhone Low Power Mode, Data Saver), the poster simply stays.
 */
export function createAutoplayVideo(v: HTMLVideoElement, src: string, stage: Element, onEnd?: () => void) {
  let killed = false;
  let ended = false;
  let started = false;
  let onScreen = true;
  v.src = src;
  v.muted = true;
  v.defaultMuted = true;
  v.playsInline = true;
  v.loop = false;
  v.preload = "auto";
  v.style.opacity = "0";

  const show = () => (v.style.opacity = "1");
  const play = () => {
    if (!killed && !ended && started && onScreen) v.play().catch(() => {});
  };
  v.addEventListener("playing", show);
  const end = () => {
    if (ended || killed) return;
    ended = true;
    onEnd?.();
  };
  v.addEventListener("ended", end);

  const io = new IntersectionObserver(([e]) => {
    onScreen = e.isIntersecting;
    if (onScreen) play();
    else v.pause();
  });
  io.observe(stage);

  heroRevealed().then(() => {
    started = true;
    play();
  });

  return {
    kill() {
      killed = true;
      io.disconnect();
      v.removeEventListener("playing", show);
      v.removeEventListener("ended", end);
      v.pause();
    },
  };
}

/** Which hero video fits this screen: 4K only when the screen has the pixels to show it. */
export function pickVideo(normal: string, large: string, largeFrom: number) {
  return window.innerWidth * window.devicePixelRatio > largeFrom ? large : normal;
}

/**
 * The ending, once the video has played: a frosted layer fades in over the last frame
 * (`shade`: a backdrop blur plus a soft darkening, so the video itself is never filtered and
 * its edges stay crisp in every browser), then the "It's time to grow" letters rise in.
 */
export function playEnding(v: HTMLVideoElement, shade: Element | null, title: Element | null) {
  const E = C.ending;
  // The blur starts as the video ends; the title waits for `titleAt` on the video's clock.
  const titleDelay = Math.max(0, E.titleAt - (v.duration || 0));
  const letters = title ? gsap.utils.toArray<HTMLElement>("[data-grow]", title) : [];
  return gsap
    .timeline()
    .to(shade, { opacity: 1, duration: E.blurDuration, ease: "power2.inOut" }, 0)
    .fromTo(
      letters,
      { yPercent: 100, opacity: 0, filter: "blur(8px)" },
      { yPercent: 0, opacity: 1, filter: "blur(0px)", duration: 0.9, stagger: 0.035, ease: "power3.out" },
      titleDelay,
    );
}

/** Style of the ending's frosted layer (it starts hidden; playEnding fades it in). */
export const endingShadeStyle = {
  backdropFilter: `blur(${C.ending.blur}px)`,
  WebkitBackdropFilter: `blur(${C.ending.blur}px)`,
} as const;
