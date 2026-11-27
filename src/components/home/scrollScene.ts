"use client";

import { gsap } from "@/lib/gsap";

/**
 * Drives a muted <video> from the scroll instead of playing it: call `set(p)` with the
 * scene progress (0..1) and the video shows that moment, forward or in reverse.
 *
 * Seeks run on GSAP's ticker (the same frame loop as Lenis and ScrollTrigger), and a new
 * seek is only sent once the previous one has landed, so fast scrolling never queues up
 * a backlog of seeks; the video simply catches up to the latest position.
 */
export function createVideoScrubber(v: HTMLVideoElement, src: string) {
  let p = 0;
  v.src = src;
  v.muted = true;
  v.defaultMuted = true;
  v.playsInline = true;
  v.preload = "auto";

  const seek = () => {
    if (v.readyState < 1 || !v.duration || v.seeking) return;
    // Stop just short of the end: seeking exactly to `duration` shows a blank frame in some browsers.
    const t = Math.min(Math.max(p, 0), 1) * (v.duration - 0.05);
    if (Math.abs(v.currentTime - t) > 0.008) v.currentTime = t;
  };

  // iOS Safari paints no frame of a video that has never played: play and pause it once,
  // on the first touch (muted inline video is allowed to play then).
  let unlocked = false;
  const unlock = () => {
    if (unlocked) return;
    unlocked = true;
    v.play()
      .then(() => {
        v.pause();
        seek();
      })
      .catch(() => (unlocked = false));
  };

  gsap.ticker.add(seek);
  v.addEventListener("loadedmetadata", seek);
  v.addEventListener("seeked", seek);
  window.addEventListener("touchstart", unlock, { passive: true });

  return {
    set(next: number) {
      p = next;
    },
    kill() {
      gsap.ticker.remove(seek);
      v.removeEventListener("loadedmetadata", seek);
      v.removeEventListener("seeked", seek);
      window.removeEventListener("touchstart", unlock);
    },
  };
}

/** Which hero video fits this screen: 4K only when the screen has the pixels to show it. */
export function pickVideo(normal: string, large: string, largeFrom: number) {
  return window.innerWidth * window.devicePixelRatio > largeFrom ? large : normal;
}
