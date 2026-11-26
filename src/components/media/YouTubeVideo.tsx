"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * Lightweight YouTube embed: shows the thumbnail and a play button, and only loads
 * YouTube's player (privacy-enhanced youtube-nocookie.com) when the visitor clicks.
 * Keeps the page fast: no YouTube scripts until someone actually wants to watch.
 */
export function YouTubeVideo({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative aspect-video overflow-hidden rounded-lg bg-night">
      {playing ? (
        <iframe
          className="absolute inset-0 size-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 size-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terra"
          aria-label={`Play video: ${title}`}
        >
          <Image
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-night/25 transition-colors group-hover:bg-night/10" />
          <span className="absolute top-1/2 left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/95 text-night shadow-lg transition-transform group-hover:scale-110">
            <svg aria-hidden="true" viewBox="0 0 12 12" className="ml-0.5 size-4 fill-current">
              <path d="M2.5 1.2v9.6L10.5 6z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
