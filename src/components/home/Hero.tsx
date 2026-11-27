"use client";

import Image from "next/image";
import { useLenis } from "lenis/react";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { site } from "@/content/site";
import { introConfig as C } from "./introConfig";
import { isSlowConnection } from "@/lib/network";
import { createVideoScrubber, pickVideo } from "./scrollScene";

const S = C.scroll;

/** "It's time / to grow": letters for the scroll scene's closing title (data-grow, not the intro's data-letter). */
export function GrowTitle({ className = "" }: { className?: string }) {
  return (
    <p className={className}>
      <span className="sr-only">{S.lines.join(" ")}</span>
      {S.lines.map((line) => (
        <span key={line} aria-hidden="true" className="block overflow-hidden pb-[0.08em] [perspective:800px]">
          {Array.from(line).map((ch, i) => (
            // opacity-0: hidden from the first paint, so it never shows during the intro. The scroll scene reveals it.
            <span key={i} data-grow className="inline-block whitespace-pre opacity-0 will-change-transform">
              {ch}
            </span>
          ))}
        </span>
      ))}
    </p>
  );
}

/** Animated letters: hidden from assistive tech (the h1 carries the real label). */
export function Letters({ word }: { word: string }) {
  return (
    <>
      {Array.from(word).map((ch, i) => (
        <span key={i} data-letter className="inline-block will-change-transform">
          {ch}
        </span>
      ))}
    </>
  );
}

/** Resolve when `p` settles or after `ms`, whichever is first (assets can never trap the intro). */
export function settle(p: Promise<unknown>, ms: number) {
  return Promise.race([p.catch(() => undefined), new Promise((r) => setTimeout(r, ms))]);
}

/** Current safe-area insets in px (notches, home indicators). */
function safeInsets() {
  const probe = document.createElement("div");
  probe.style.cssText =
    "position:fixed;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)";
  document.body.appendChild(probe);
  const cs = getComputedStyle(probe);
  const v = { t: parseFloat(cs.paddingTop) || 0, r: parseFloat(cs.paddingRight) || 0, b: parseFloat(cs.paddingBottom) || 0, l: parseFloat(cs.paddingLeft) || 0 };
  probe.remove();
  return v;
}

/**
 * Home hero with the intro. The same two word elements travel the whole way:
 * centred line -> spread to the edges -> top-left / bottom-right corners,
 * while the dark screen opens from the centre in a squircle zoom.
 *
 * Then the scroll scene: the hero stays pinned while scrolling plays the video (and rewinds
 * it on the way up), the wordmark drifts off and "It's time to grow" rises into the middle.
 * The video itself never moves or zooms. The page then slides up over it.
 * Settings live in introConfig.ts.
 */
/** The desktop/tablet hero only runs at md and up; phones get <MobileHero>. */
// Same query as Tailwind's `md` (48rem), so JS and CSS always agree on which hero is showing.
export const isDesktop = () => window.matchMedia("(width >= 48rem)").matches;

export function Hero() {
  const root = useRef<HTMLElement>(null); // scroll track (tall)
  const stage = useRef<HTMLDivElement>(null); // pinned screen
  const shade = useRef<HTMLDivElement>(null); // darkens the video under the title
  const media = useRef<HTMLDivElement>(null); // clipped aperture
  const mediaInner = useRef<HTMLDivElement>(null);
  const dim = useRef<HTMLDivElement>(null);
  const fg = useRef<HTMLDivElement>(null); // wordmark + tagline, leave on scroll
  const grow = useRef<HTMLDivElement>(null);
  const w1 = useRef<HTMLSpanElement>(null);
  const w2 = useRef<HTMLSpanElement>(null);
  const ui = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const lenis = useLenis();
  const [running, setRunning] = useState(
    () => typeof document !== "undefined" && document.documentElement.classList.contains("intro-run") && isDesktop(),
  );
  // Slow mobile data / Data Saver: keep the still poster and never download the clip.
  const [noVideo, setNoVideo] = useState(false);

  // Hold scrolling while the intro plays.
  useEffect(() => {
    if (!lenis || !isDesktop()) return; // the phone hero manages Lenis on phones
    if (running) lenis.stop();
    else lenis.start();
  }, [lenis, running]);

  useGSAP(
    (_ctx, contextSafe) => {
      if (!isDesktop()) return; // phones: <MobileHero> runs the intro
      const stageH = () => stage.current!.clientHeight;

      // After the scene the page slides up over the pinned hero, which dims under it.
      gsap.to(dim.current, {
        opacity: 0.7,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: () => `top+=${stageH() * S.screens} top`, end: () => `+=${stageH()}`, scrub: true, invalidateOnRefresh: true },
      });

      // Scroll scene (every visit). Reduced motion: no scene, the poster and wordmark stay.
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const v = videoRef.current;
        const scrub = v && !isSlowConnection() ? createVideoScrubber(v, pickVideo(C.video, C.videoLarge, C.videoLargeFrom)) : null;
        if (!scrub) setNoVideo(true);
        const growLetters = gsap.utils.toArray<HTMLElement>("[data-grow]", grow.current);
        const title = S.titleTo - S.titleFrom;
        // Hidden pose of every title letter (a staggered fromTo in a scrubbed timeline only
        // applies its start values to the first letter).
        gsap.set(growLetters, { yPercent: 105, rotationX: -75, opacity: 0, transformOrigin: "50% 100%" });

        // One timeline over the whole scene, scrubbed by the scroll (Lenis already smooths the
        // wheel). Its length is exactly 1, so every position below is a share of the scene.
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: () => `+=${stageH() * S.screens}`,
              scrub: true,
              invalidateOnRefresh: true,
              onUpdate: (self) => scrub?.set(self.progress / S.videoEnd),
            },
          })
          .set({}, {}, 1)
          // Wordmark + tagline drift up and blur away as the video starts.
          .to(fg.current, { opacity: 0, y: () => -stageH() * 0.06, filter: "blur(10px)", duration: 0.16, ease: "power1.in" }, 0)
          // "It's time to grow": letters flip up out of their line, one after another.
          .to(
            growLetters,
            { yPercent: 0, rotationX: 0, opacity: 1, duration: title * 0.55, stagger: (title * 0.45) / growLetters.length, ease: "power3.out" },
            S.titleFrom,
          )
          // A soft shade comes up behind the title so the cream letters read on the light video.
          .to(shade.current, { opacity: 1, duration: title, ease: "power1.inOut" }, S.titleFrom - 0.04);

        return () => scrub?.kill();
      });

      const html = document.documentElement;
      if (!html.classList.contains("intro-run")) return;
      // Slow load: scripts arrived after 2.2s, so the intro could not start before the 3.5s CSS fail-safe reveals the page (assets wait max 1.2s), or the visitor
      // has scrolled. Replaying the intro now would hide the page again, so just finish.
      if (performance.now() > 2200 || window.scrollY > 0) {
        html.classList.remove("intro-run", "intro-ready", "intro-ui");
        setRunning(false);
        return;
      }
      if (C.oncePerSession) {
        try {
          sessionStorage.setItem(C.storageKey, "1");
        } catch {}
      }

      let tl: gsap.core.Timeline | undefined;
      let cancelled = false;
      // Keep everything behind the dark screen out of keyboard focus until the intro ends.
      const blocked = [document.getElementById("main"), document.querySelector("footer")].filter(Boolean) as HTMLElement[];
      blocked.forEach((el) => (el.inert = true));
      const finish = () => {
        blocked.forEach((el) => (el.inert = false));
        html.classList.remove("intro-run", "intro-ready", "intro-ui");
        setRunning(false);
      };
      // Resizing the window's width mid-intro: jump to the finished hero. Height-only resizes
      // are ignored so the animation is never cut short.
      const startWidth = window.innerWidth;
      const onResize = () => (tl && Math.abs(window.innerWidth - startWidth) >= 40 ? tl.progress(1) : undefined);

      const build = contextSafe!(() => {
        if (cancelled) return;
        const a = w1.current!;
        const b = w2.current!;
        const letters = gsap.utils.toArray<HTMLElement>("[data-letter]", stage.current);
        const uiEls = gsap.utils.toArray<HTMLElement>("[data-ui]", ui.current);
        const vw = window.innerWidth;
        const vh = stage.current!.clientHeight;
        const ins = safeInsets();
        const edge = C.edgeDesktop;

        // Final (corner) rects at scale 1, measured after the font has loaded.
        const ra = a.getBoundingClientRect();
        const rb = b.getBoundingClientRect();
        const gap = vw * C.wordGap;
        const s = Math.min(1, (vw * C.lineWidth - gap) / (ra.width + rb.width), (C.lineMaxPx - gap) / (ra.width + rb.width));
        const lineW = (ra.width + rb.width) * s + gap;
        const left = (vw - lineW) / 2;
        const yA = vh / 2 - (ra.height * s) / 2 - ra.top;
        const yB = vh / 2 - (rb.height * s) / 2 - rb.top;
        const centreA = { x: left - ra.left, y: yA };
        const centreB = { x: left + ra.width * s + gap - rb.left, y: yB };
        // Slide target: the words' final x (screen edges). At full size this is x = 0.
        const edgeA = edge + ins.l - ra.left;
        const edgeB = vw - edge - ins.r - rb.width * s - rb.left;

        // Media mask, as on casamomo.at: inset(p% round p*40px), p 50% -> 0%.
        const mask = { p: 50 };
        const paint = () => {
          if (media.current) media.current.style.clipPath = `inset(${mask.p}% round ${mask.p * C.mask.radiusPerPercent}px)`;
        };

        const L = C.letters;
        const lettersA = gsap.utils.toArray<HTMLElement>("[data-letter]", a);
        const lettersB = gsap.utils.toArray<HTMLElement>("[data-letter]", b);

        gsap.set([a, b], { transformOrigin: "0 0" });
        gsap.set(a, { ...centreA, scale: s });
        gsap.set(b, { ...centreB, scale: s });
        gsap.set(letters, { yPercent: L.fromYPercent, skewY: L.fromSkewY, opacity: 0 });
        gsap.set(media.current, { autoAlpha: 0 });
        paint();
        gsap.set(uiEls, { autoAlpha: 0, y: 14 });
        html.classList.add("intro-ready");

        tl = gsap.timeline({
          delay: C.startDelay,
          onComplete: () => {
            gsap.set([a, b], { clearProps: "transform,transformOrigin" });
            gsap.set(letters, { clearProps: "transform,opacity" });
            gsap.set(media.current, { clearProps: "clipPath,visibility,opacity" });
            finish();
          },
        });

        const letterIn = { yPercent: 0, skewY: 0, opacity: 1, duration: L.duration, stagger: L.stagger, ease: L.ease };
        tl.to(lettersA, letterIn, 0)
          .to(lettersB, letterIn, L.secondWordDelay)
          // Slide sideways to the edges, still vertically centred
          .addLabel("spread", `+=${C.hold}`)
          .to(a, { x: edgeA, duration: C.spreadDuration, ease: C.easeSpread }, "spread")
          .to(b, { x: edgeB, duration: C.spreadDuration, ease: C.easeSpread }, "spread")
          // Corner move starts exactly when the slide ends, and x / y / scale share one tween
          // (same start, duration and ease), so each leg is a straight line with no curve.
          .addLabel("travel", `spread+=${C.spreadDuration - C.travelOverlap}`)
          .to([a, b], { x: 0, y: 0, scale: 1, duration: C.travel, ease: C.easeTravel }, "travel")
          .to(mask, { p: 0, duration: C.travel, ease: C.easeTravel, onUpdate: paint }, "travel")
          .fromTo(
            media.current,
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: C.mask.fadeDuration, ease: "none", immediateRender: false },
            `travel+=${C.mask.fadeDelay}`,
          )
          // Interface
          .call(() => html.classList.add("intro-ui"), [], `travel+=${C.travel * 0.6}`)
          .to(uiEls, { autoAlpha: 1, y: 0, duration: C.uiIn, stagger: C.uiStagger, ease: C.easeUi }, `travel+=${C.travel * 0.6}`);

        window.addEventListener("resize", onResize);
      });

      // Measure only once the brand font and poster image are ready (or timed out).
      // The video (if any) never blocks the intro: the poster is shown until it plays.
      const img = mediaInner.current?.querySelector("img");
      Promise.all([
        settle(document.fonts?.ready ?? Promise.resolve(), C.assetTimeoutMs),
        settle(img && !img.complete ? img.decode() : Promise.resolve(), C.assetTimeoutMs),
      ]).then(() => build());

      const el = root.current;
      return () => {
        cancelled = true;
        window.removeEventListener("resize", onResize);
        // Only end the intro if the hero has really left the page (e.g. navigation).
        // React's dev-mode remount runs this cleanup too; then the hero is still
        // connected and the intro must keep going in the re-run.
        setTimeout(() => {
          if (!el?.isConnected && html.classList.contains("intro-run")) finish();
        }, 0);
      };
    },
    { scope: root },
  );

  return (
    // Scroll track: the stage stays pinned through the scene, then for one more screen while the
    // page slides up over it (the block after the hero pulls itself up by a screen, see page.tsx).
    <section
      ref={root}
      className="relative z-0 hidden md:block"
      style={
        {
          "--edge-d": `${C.edgeDesktop}px`,
          "--word": C.wordSize,
          "--intro-bg": C.colors.background,
          "--intro-fg": C.colors.text,
          "--brand-font": C.fontFamily,
          "--scene": S.screens,
        } as React.CSSProperties
      }
    >
      <div
        ref={stage}
        className="sticky top-0 h-dvh overflow-hidden bg-[var(--intro-bg)] text-[var(--intro-fg)] [--edge:var(--edge-d)]"
      >
        {/* isolate: keeps the video's z-index inside this layer, so the title paints above it */}
        <div ref={media} data-intro className="absolute inset-0 isolate">
          <div ref={mediaInner} className="absolute inset-0">
            {/* Poster first (also the LCP image and the fallback); the scroll-driven video sits on top */}
            <Image src={C.poster} alt={C.mediaAlt} fill priority quality={90} sizes="100vw" className="object-cover" style={{ objectPosition: C.mediaPosition }} />
            {C.video && !noVideo && (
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
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-night/45 via-night/5 to-night/60" />
          <div ref={shade} aria-hidden="true" className="absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_center,rgb(17_18_4/0.55),rgb(17_18_4/0.3)_70%)] opacity-0" />
        </div>

        {/* Closing title in the very middle, hidden until the scene reaches it */}
        <div ref={grow} className="pointer-events-none absolute inset-0 grid place-items-center motion-reduce:hidden">
          <GrowTitle className="text-center [font-family:var(--brand-font)] text-[length:clamp(3rem,9.5vw,10.5rem)] leading-[0.9] text-[var(--intro-fg)] uppercase" />
        </div>

        {/* Wordmark + tagline: leave as the scene starts */}
        <div ref={fg} className="absolute inset-0">
          <h1 className="absolute inset-0">
            <span className="sr-only">
              {C.label}, {site.headline}
            </span>
            <span
              ref={w1}
              aria-hidden="true"
              data-intro
              className="absolute top-[calc(env(safe-area-inset-top)+var(--edge))] left-[calc(env(safe-area-inset-left)+var(--edge))] block [font-family:var(--brand-font)] text-[length:var(--word)] leading-[0.85] whitespace-nowrap uppercase"
            >
              <Letters word={C.words[0]} />
            </span>
            <span
              ref={w2}
              aria-hidden="true"
              data-intro
              className="absolute right-[calc(env(safe-area-inset-right)+var(--edge))] bottom-[calc(env(safe-area-inset-bottom)+var(--edge))] block [font-family:var(--brand-font)] text-[length:var(--word)] leading-[0.85] whitespace-nowrap uppercase"
            >
              <Letters word={C.words[1]} />
            </span>
          </h1>

          {/* Tagline + CTA: tablets -> above BHATTARAI; large screens -> beside it */}
          <div
            ref={ui}
            data-intro
            className="absolute bottom-[calc(env(safe-area-inset-bottom)+var(--edge)+var(--word)*0.85+1.75rem)] left-[calc(env(safe-area-inset-left)+var(--edge))] max-w-xs lg:bottom-[calc(env(safe-area-inset-bottom)+var(--edge))] lg:max-w-sm"
          >
            <p data-ui aria-hidden="true" className="text-lg leading-snug opacity-90 sm:text-xl">
              {C.description}
            </p>
            <div data-ui className="mt-5">
              <ButtonLink href={C.cta.href} variant="light">
                {C.cta.label}
              </ButtonLink>
            </div>
          </div>
        </div>
        <div ref={dim} aria-hidden="true" className="pointer-events-none absolute inset-0 bg-bg opacity-0" />
      </div>

      {process.env.NODE_ENV === "development" && (
        <button
          type="button"
          onClick={() => {
            try {
              sessionStorage.removeItem(C.storageKey);
            } catch {}
            window.scrollTo(0, 0);
            window.location.reload();
          }}
          className="fixed bottom-20 left-5 z-[70] hidden rounded-[5px] bg-terra px-3 py-2 text-sm text-bg md:block [.intro-run_&]:hidden"
        >
          Replay intro (dev)
        </button>
      )}

      {/* Scroll room: the scene, plus one screen for the page to slide over the pinned hero */}
      <div aria-hidden="true" className="h-[calc(var(--scene)*100svh+100svh)] motion-reduce:h-svh" />
    </section>
  );
}
