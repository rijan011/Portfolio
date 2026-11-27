"use client";

import Image from "next/image";
import { useLenis } from "lenis/react";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { site } from "@/content/site";
import { introConfig as C } from "./introConfig";
import { GrowTitle, Letters, isDesktop, settle } from "./Hero";
import { isSlowConnection } from "@/lib/network";
import { createVideoScrubber } from "./scrollScene";

const S = C.scroll;

/** Phones only (below md). Tablets and desktops get <Hero>. */
const isPhone = () => !isDesktop();

/** Side padding of the phone layout (px). */
const EDGE = C.edgeMobile;
/** Space kept free at the bottom for floating browser toolbars (px, plus the safe area). */
const BOTTOM_RESERVE = 96;

/**
 * Phone home hero, with the same intro as desktop:
 *   letters rise in on one centred line -> the words slide apart to the edges ->
 *   they travel to their places while the video opens from the centre -> text fades up.
 *
 * Unlike the desktop hero, nothing here is pinned to the bottom of the screen. Every element
 * sits in normal top-to-bottom flow (RIJAN, video, BHATTARAI, tagline, button) with fixed
 * spacing, and the intro animates each word from the centre line *into* its flow position.
 * So the place the animation ends is the place the word stays, whatever the browser's
 * toolbars, scrolling or viewport height do.
 *
 * Then the same scroll scene as desktop: the hero pins (CSS sticky, which stays steady with
 * phone toolbars), the words fade, scrolling plays the video where it is, and "It's time to
 * grow" rises over it. The video itself never moves or zooms.
 */
export function MobileHero() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null); // scroll room for the scene
  const media = useRef<HTMLDivElement>(null);
  const shade = useRef<HTMLDivElement>(null); // darkens the video under the title
  const row1 = useRef<HTMLDivElement>(null);
  const row2 = useRef<HTMLDivElement>(null);
  const grow = useRef<HTMLDivElement>(null);
  const w1 = useRef<HTMLSpanElement>(null);
  const w2 = useRef<HTMLSpanElement>(null);
  const ui = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const lenis = useLenis();
  const [running, setRunning] = useState(
    () => typeof document !== "undefined" && document.documentElement.classList.contains("intro-run") && isPhone(),
  );
  // Slow mobile data / Data Saver: keep the still poster and never download the clip.
  const [noVideo, setNoVideo] = useState(false);

  /**
   * Fit the layout to the screen once: measure the empty space left under the button and
   * share it out evenly above the video and above BHATTARAI, so the text sits lower on tall
   * phones. Measured at load and again only when the width really changes (rotation), never
   * on scroll or toolbar changes, so nothing moves afterwards.
   */
  const fitWidth = useRef(0);
  const fit = () => {
    const sec = root.current;
    const block = ui.current;
    if (!sec || !block || !isPhone()) return;
    fitWidth.current = window.innerWidth;
    sec.style.setProperty("--fill", "0px");
    const used = block.getBoundingClientRect().bottom - sec.getBoundingClientRect().top + BOTTOM_RESERVE;
    const free = Math.max(0, Math.min(window.innerHeight - used, window.innerHeight * 0.35));
    sec.style.setProperty("--fill", `${Math.round(free)}px`);
  };

  useEffect(() => {
    if (!isPhone()) return;
    // The intro calls fit() itself before measuring; without the intro, fit once the font is ready.
    if (!document.documentElement.classList.contains("intro-run")) {
      settle(document.fonts?.ready ?? Promise.resolve(), C.assetTimeoutMs).then(fit);
    }
    const onResize = () => {
      if (Math.abs(window.innerWidth - fitWidth.current) >= 40) fit();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Hold scrolling while the intro plays.
  useEffect(() => {
    if (!lenis || !isPhone()) return; // the desktop hero manages Lenis from md up
    if (running) lenis.stop();
    else lenis.start();
  }, [lenis, running]);

  // Scroll scene (every visit). Reduced motion: no scene, the poster and words stay.
  useGSAP(
    () => {
      if (!isPhone()) return;
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const v = videoRef.current;
        const scrub = v && !isSlowConnection() && C.videoMobile ? createVideoScrubber(v, C.videoMobile) : null;
        if (!scrub) setNoVideo(true);
        const growLetters = gsap.utils.toArray<HTMLElement>("[data-grow]", grow.current);
        const title = S.titleTo - S.titleFrom;
        // Hidden pose of every title letter (a staggered fromTo in a scrubbed timeline only
        // applies its start values to the first letter).
        gsap.set(growLetters, { yPercent: 105, rotationX: -75, opacity: 0, transformOrigin: "50% 100%" });

        // Scrub with a little lag: smooths uneven touch scrolling, and the video follows the
        // smoothed timeline (onUpdate), not the raw scroll.
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: track.current,
            start: "top top",
            end: () => `+=${window.innerHeight * S.screensMobile}`,
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
          onUpdate: () => scrub?.set(tl.progress() / S.videoEnd),
        });
        tl.set({}, {}, 1)
          .to([row1.current, row2.current, ui.current], { opacity: 0, filter: "blur(8px)", duration: 0.14, ease: "power1.in" }, 0)
          .to(
            growLetters,
            { yPercent: 0, rotationX: 0, opacity: 1, duration: title * 0.55, stagger: (title * 0.45) / growLetters.length, ease: "power3.out" },
            S.titleFrom,
          )
          .to(shade.current, { opacity: 1, duration: title, ease: "power1.inOut" }, S.titleFrom - 0.04);

        return () => scrub?.kill();
      });
    },
    { scope: root },
  );

  useGSAP(
    (_ctx, contextSafe) => {
      const html = document.documentElement;
      if (!isPhone() || !html.classList.contains("intro-run")) return;
      // Slow load: scripts arrived after 2.2s, so the intro could not start before the 3.5s CSS fail-safe reveals the page (assets wait max 1.2s), or the visitor
      // has scrolled. Replaying the intro now would hide the page again, so just finish.
      if (performance.now() > 2200 || window.scrollY > 0) {
        html.classList.remove("intro-run", "intro-ready", "intro-ui");
        setRunning(false);
        return;
      }

      let tl: gsap.core.Timeline | undefined;
      let cancelled = false;
      const blocked = [document.getElementById("main"), document.querySelector("footer")].filter(Boolean) as HTMLElement[];
      blocked.forEach((el) => (el.inert = true));
      const finish = () => {
        blocked.forEach((el) => (el.inert = false));
        html.classList.remove("intro-run", "intro-ready", "intro-ui");
        setRunning(false);
      };
      // Only a rotation (real width change) skips to the end; toolbar height changes are ignored.
      const startWidth = window.innerWidth;
      const onResize = () => (tl && Math.abs(window.innerWidth - startWidth) >= 40 ? tl.progress(1) : undefined);

      const build = contextSafe!(() => {
        if (cancelled) return;
        fit(); // final layout first, so the animation lands exactly where the words will stay
        const a = w1.current!;
        const b = w2.current!;
        const box = media.current!;
        const letters = gsap.utils.toArray<HTMLElement>("[data-letter]", root.current);
        const uiEls = gsap.utils.toArray<HTMLElement>("[data-ui]", ui.current);
        const vw = window.innerWidth;
        const cy = window.innerHeight / 2; // centre of the screen at the start (page is at the top)

        // Where each word will rest: its normal place in the layout, measured at full size.
        const ra = a.getBoundingClientRect();
        const rb = b.getBoundingClientRect();
        const gap = vw * C.wordGap;
        const s = Math.min(1, (vw * 0.88 - gap) / (ra.width + rb.width));
        const lineW = (ra.width + rb.width) * s + gap;
        const left = (vw - lineW) / 2;
        // Offsets that put both words side by side on one centred line.
        const centreA = { x: left - ra.left, y: cy - (ra.height * s) / 2 - ra.top };
        const centreB = { x: left + ra.width * s + gap - rb.left, y: cy - (rb.height * s) / 2 - rb.top };
        // Slide targets: each word's final x, still on the centre line.
        const edgeA = EDGE - ra.left;
        const edgeB = vw - EDGE - rb.width * s - rb.left;

        // Video opening, as on desktop: inset(p% round p*radius), p 50% -> 0%.
        const mask = { p: 50 };
        const paint = () => (box.style.clipPath = `inset(${mask.p}% round ${mask.p * 1.2}px)`);

        const L = C.letters;
        const lettersA = gsap.utils.toArray<HTMLElement>("[data-letter]", a);
        const lettersB = gsap.utils.toArray<HTMLElement>("[data-letter]", b);

        gsap.set([a, b], { transformOrigin: "0 0" });
        gsap.set(a, { ...centreA, scale: s });
        gsap.set(b, { ...centreB, scale: s });
        gsap.set(letters, { yPercent: L.fromYPercent, skewY: L.fromSkewY, opacity: 0 });
        gsap.set(box, { autoAlpha: 0 });
        paint();
        gsap.set(uiEls, { autoAlpha: 0, y: 14 });
        html.classList.add("intro-ready");

        tl = gsap.timeline({
          delay: C.startDelay,
          onComplete: () => {
            // The words are already at their layout places; clearing the transforms changes nothing on screen.
            gsap.set([a, b], { clearProps: "transform,transformOrigin" });
            gsap.set(letters, { clearProps: "transform,opacity" });
            gsap.set(box, { clearProps: "clipPath,visibility,opacity" });
            finish();
          },
        });
        tl.timeScale(C.mobileTimeScale);

        const letterIn = { yPercent: 0, skewY: 0, opacity: 1, duration: L.duration, stagger: L.stagger, ease: L.ease };
        tl.to(lettersA, letterIn, 0)
          .to(lettersB, letterIn, L.secondWordDelay)
          .addLabel("spread", `+=${C.hold}`)
          .to(a, { x: edgeA, duration: C.spreadDuration, ease: C.easeSpread }, "spread")
          .to(b, { x: edgeB, duration: C.spreadDuration, ease: C.easeSpread }, "spread")
          .addLabel("travel", `spread+=${C.spreadDuration - C.travelOverlap}`)
          .to([a, b], { x: 0, y: 0, scale: 1, duration: C.travel, ease: C.easeTravel }, "travel")
          .to(mask, { p: 0, duration: C.travel, ease: C.easeTravel, onUpdate: paint }, "travel")
          .fromTo(box, { autoAlpha: 0 }, { autoAlpha: 1, duration: C.mask.fadeDuration, ease: "none", immediateRender: false }, `travel+=${C.mask.fadeDelay}`)
          .call(() => html.classList.add("intro-ui"), [], `travel+=${C.travel * 0.6}`)
          .to(uiEls, { autoAlpha: 1, y: 0, duration: C.uiIn, stagger: C.uiStagger, ease: C.easeUi }, `travel+=${C.travel * 0.6}`);

        window.addEventListener("resize", onResize);
      });

      const img = media.current?.querySelector("img");
      Promise.all([
        settle(document.fonts?.ready ?? Promise.resolve(), C.assetTimeoutMs),
        settle(img && !img.complete ? img.decode() : Promise.resolve(), C.assetTimeoutMs),
      ]).then(() => build());

      const el = root.current;
      return () => {
        cancelled = true;
        window.removeEventListener("resize", onResize);
        setTimeout(() => {
          if (!el?.isConnected && html.classList.contains("intro-run")) finish();
        }, 0);
      };
    },
    { scope: root },
  );

  const word = "[font-family:var(--brand-font)] text-[length:var(--mword)] leading-[0.85] uppercase";

  return (
    // Scroll track: the hero is pinned (sticky) while the room below it scrolls by, then the
    // page slides up over it (the block after the hero pulls itself up by a screen, see page.tsx).
    <div ref={track} className="relative md:hidden" style={{ "--scene": S.screensMobile } as React.CSSProperties}>
      <section
        ref={root}
        aria-labelledby="mhero-h"
        className="sticky top-0 min-h-svh overflow-hidden bg-[var(--intro-bg)] pt-[calc(env(safe-area-inset-top)+24px)] pb-[calc(env(safe-area-inset-bottom)+96px)] text-[var(--intro-fg)]"
        style={
          {
            // Big wordmark: BHATTARAI spans most of the screen width.
            "--mword": "min(15.5vw, 5.5rem)",
            "--intro-bg": C.colors.background,
            "--intro-fg": C.colors.text,
            "--brand-font": C.fontFamily,
          } as React.CSSProperties
        }
      >
        <h1 id="mhero-h" className="sr-only">
          {C.label}, {site.headline}
        </h1>

        {/* RIJAN, top left (beside the Menu button) */}
        <div ref={row1} style={{ paddingInline: EDGE }}>
          <span ref={w1} aria-hidden="true" data-intro className={`inline-block ${word}`}>
            <Letters word={C.words[0]} />
          </span>
        </div>

        {/* Video: full width, 16:10, so the wide clip is only slightly cropped at the sides */}
        <div className="relative mt-[calc(2.5rem+var(--fill,0px)*0.5)]">
          <div ref={media} data-intro className="relative aspect-[16/10] w-full overflow-hidden bg-black">
            <Image src={C.poster} alt={C.mediaAlt} fill priority quality={90} sizes="100vw" className="object-cover" style={{ objectPosition: C.mediaPosition }} />
            {C.videoMobile && !noVideo && (
              <video
                ref={videoRef}
                aria-hidden="true"
                className="absolute inset-0 z-[1] size-full object-cover"
                style={{ objectPosition: C.mediaPosition }}
                muted
                playsInline
                preload="none"
              />
            )}
            {/* Soft top and bottom edges so the clip melts into the dark background */}
            <div ref={shade} aria-hidden="true" className="absolute inset-0 z-[2] bg-night/45 opacity-0" />
            <div aria-hidden="true" className="absolute inset-0 z-[2] bg-[linear-gradient(to_bottom,var(--intro-bg),transparent_14%,transparent_86%,var(--intro-bg))]" />
          </div>
          {/* Closing title, centred over the video */}
          <div ref={grow} className="pointer-events-none absolute inset-0 z-[3] grid place-items-center motion-reduce:hidden">
            <GrowTitle className="text-center [font-family:var(--brand-font)] text-[length:min(12vw,4.5rem)] leading-[0.9] text-[var(--intro-fg)] uppercase" />
          </div>
        </div>

        {/* BHATTARAI, right aligned under the video */}
        <div ref={row2} className="mt-[calc(2rem+var(--fill,0px)*0.5)] flex justify-end" style={{ paddingInline: EDGE }}>
          <span ref={w2} aria-hidden="true" data-intro className={`inline-block ${word}`}>
            <Letters word={C.words[1]} />
          </span>
        </div>

        {/* Tagline + button */}
        <div ref={ui} data-intro className="mt-10" style={{ paddingInline: EDGE }}>
          <p data-ui className="max-w-[22rem] text-lg leading-snug opacity-90">
            {C.description}
          </p>
          <div data-ui className="mt-6">
            <ButtonLink href={C.cta.href} variant="light">
              {C.cta.label}
            </ButtonLink>
          </div>
        </div>
      </section>
      {/* Scroll room: the scene, plus one screen for the page to slide over the pinned hero */}
      <div aria-hidden="true" className="h-[calc(var(--scene)*100svh+100svh)] motion-reduce:h-svh" />
    </div>
  );
}
