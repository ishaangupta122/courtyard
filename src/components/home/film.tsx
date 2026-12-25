"use client";

import Image from "next/image";
import { useState } from "react";

type Props = { src: string; poster: { src: string; alt: string } };

// The poster stands in until the visitor asks to play, so the page never downloads a video unprompted.
export function Film({ src, poster }: Props) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative mx-auto mt-8 aspect-video max-w-4xl overflow-hidden bg-ink md:mt-9">
      {playing ? (
        <video src={src} poster={poster.src} controls autoPlay playsInline className="size-full object-cover" />
      ) : (
        <>
          <Image src={poster.src} alt={poster.alt} fill sizes="(min-width: 1024px) 896px, 100vw" className="object-cover" />
          <button type="button" aria-label="Play the hotel video" onClick={() => setPlaying(true)} className="absolute inset-0 m-auto flex size-20 cursor-pointer items-center justify-center rounded-full border border-white bg-black/30 text-white transition-colors hover:bg-white hover:text-ink">
            <svg aria-hidden viewBox="0 0 24 24" className="size-7" fill="currentColor">
              <path d="M8 5l11 7-11 7z" />
            </svg>
          </button>
        </>
      )}
    </div>
  );
}
