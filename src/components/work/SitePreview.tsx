"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Props = {
  title: string;
  /** Scroll-through recording of the site. */
  src: string;
  poster: string;
  /** Shown in the address bar ("Local build" when the site is not public). */
  url?: string;
  /** Address-bar text to use instead of the URL. */
  label?: string;
  device?: "desktop" | "mobile";
  /** Wrap the screen in a link (e.g. to the case study). */
  href?: string;
  className?: string;
};

/**
 * A real recording of a website scrolling from its loading screen to its footer, shown in a
 * browser window (or phone). It only downloads and plays while on screen, pauses when it
 * leaves, and has its own play / pause button. Reduced motion or data saver: poster first,
 * plays only on request.
 */
export function SitePreview({ title, src, poster, url, label, device = "desktop", href, className = "" }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [playing, setPlaying] = useState(false);
  const userPaused = useRef(false);
  const [auto, setAuto] = useState(true);
  // Posters load only when the preview is near the screen, so they never compete with the hero.
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "900px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const quiet =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    if (quiet) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- read once from browser settings
      setAuto(false);
      return;
    }
    const v = video.current;
    const el = box.current;
    if (!v || !el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !userPaused.current) {
          if (v.preload !== "auto") v.preload = "auto";
          v.play().catch(() => {});
        } else if (!entry.isIntersecting) {
          v.pause();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Progress bar follows the recording (how far through the site tour it is).
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    let raf = 0;
    const tick = () => {
      if (bar.current && v.duration) bar.current.style.transform = `scaleX(${v.currentTime / v.duration})`;
      raf = requestAnimationFrame(tick);
    };
    const start = () => {
      setPlaying(true);
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      setPlaying(false);
      cancelAnimationFrame(raf);
    };
    v.addEventListener("play", start);
    v.addEventListener("pause", stop);
    return () => {
      v.removeEventListener("play", start);
      v.removeEventListener("pause", stop);
      cancelAnimationFrame(raf);
    };
  }, []);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      v.preload = "auto";
      v.play().catch(() => {});
    } else {
      userPaused.current = true;
      v.pause();
    }
  };

  const host = label ?? (url ? url.replace(/^https?:\/\//, "").replace(/\/$/, "") : "Local build");
  const mobile = device === "mobile";

  const screen = (
    <video
      ref={video}
      className="block size-full object-cover object-top"
      src={src}
      poster={near ? poster : undefined}
      muted
      loop
      playsInline
      preload="none"
      aria-label={`Recording of ${title} in use`}
    />
  );

  return (
    <div ref={box} className={`relative min-w-0 ${className}`}>
      <div
        className={
          mobile
            ? "relative mx-auto overflow-hidden rounded-[2.2rem] border-[7px] border-fg bg-fg shadow-[0_24px_60px_-20px_rgb(20_21_7/0.45)]"
            : "relative overflow-hidden rounded-lg border border-line bg-surface shadow-[0_24px_60px_-28px_rgb(20_21_7/0.4)]"
        }
      >
        {!mobile && (
          <div className="flex items-center gap-3 border-b border-line bg-surface px-3 py-2">
            <span aria-hidden="true" className="flex gap-1.5">
              <span className="size-2.5 rounded-full bg-fg/15" />
              <span className="size-2.5 rounded-full bg-fg/15" />
              <span className="size-2.5 rounded-full bg-fg/15" />
            </span>
            <span className="min-w-0 flex-1 truncate rounded-[4px] bg-bg px-3 py-1 text-center font-mono text-[0.7rem] text-fg-dim">
              {host}
            </span>
            <span aria-hidden="true" className="w-[42px]" />
          </div>
        )}
        <div className={`relative overflow-hidden bg-bg ${mobile ? "aspect-[390/844] rounded-[1.7rem]" : "aspect-[16/10]"}`}>
          {href ? (
            <Link href={href} aria-label={`${title}: case study`} className="block size-full">
              {screen}
            </Link>
          ) : (
            screen
          )}
          {/* Tour progress */}
          <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-fg/10">
            <span ref={bar} className="block h-full origin-left scale-x-0 bg-terra" />
          </span>
        </div>
      </div>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? `Pause ${title} preview` : `Play ${title} preview`}
        className={`absolute z-10 inline-flex items-center gap-1.5 rounded-full bg-fg/80 px-3 py-1.5 text-xs text-bg backdrop-blur-sm transition hover:bg-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terra ${
          mobile ? "right-3 bottom-4" : "right-3 bottom-3"
        } ${!auto && !playing ? "bottom-1/2 right-1/2 translate-x-1/2 translate-y-1/2 px-4 py-2 text-sm" : ""}`}
      >
        <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3 fill-current">
          {playing ? <path d="M2 1h3v10H2zM7 1h3v10H7z" /> : <path d="M2.5 1.2v9.6L10.5 6z" />}
        </svg>
        {playing ? "Pause" : auto ? "Play" : "Play site tour"}
      </button>
    </div>
  );
}
