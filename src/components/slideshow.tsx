"use client";

import Image, { getImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";

type Photo = { src: string; alt: string; tall?: string };

export function useSlideshow(count: number) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false); // while an indicator is hovered or keyboard-focused
  const [stopped, setStopped] = useState(false);
  const swipeStart = useRef<number | null>(null);
  // Once the visitor picks or swipes a photo, it stays theirs: no more auto-advance.
  const go = (to: number) => {
    setStopped(true);
    setActive((to + count) % count);
  };

  useEffect(() => {
    // Touch screens have no hover to pause with, so the photos only move when the visitor swipes or taps.
    if (paused || stopped || window.matchMedia("(prefers-reduced-motion: reduce), (hover: none)").matches) return;
    const timer = setTimeout(() => setActive((active + 1) % count), 8000);
    return () => clearTimeout(timer);
  }, [active, paused, stopped, count]);

  const swipe = {
    onPointerDown: (e: React.PointerEvent) => {
      swipeStart.current = e.clientX;
    },
    onPointerUp: (e: React.PointerEvent) => {
      const moved = e.clientX - (swipeStart.current ?? e.clientX);
      if (Math.abs(moved) > 50) go(active + (moved < 0 ? 1 : -1));
    },
  };

  return { active, go, setPaused, swipe };
}

export function Photos({ photos, active, sizes, preload = false }: { photos: Photo[]; active: number; sizes: string; preload?: boolean }) {
  // Stacked photographs are all "on screen" to the browser, so one is added only when shown or a neighbour.
  const [seen, setSeen] = useState([active]);
  if (!seen.includes(active)) setSeen([...seen, active]);
  return photos.map((p, i) => {
    const away = (i - active + photos.length) % photos.length;
    if (!seen.includes(i) && away > 1 && away < photos.length - 1) return null;
    const props = { src: p.src, alt: p.alt, fill: true, sizes, draggable: false, className: `object-cover transition-opacity duration-1000 ${i === active ? "opacity-100" : "opacity-0"} ${i ? "starting:opacity-0" : ""}` };
    const first = preload && i === 0;
    if (!p.tall) return <Image key={p.src} {...props} alt={p.alt} aria-hidden={i !== active} preload={first} />;
    // Portrait screens get their own upright photograph.
    const tall = getImageProps({ ...props, src: p.tall }).props;
    const wide = getImageProps({ ...props, loading: first ? "eager" : "lazy", fetchPriority: first ? "high" : "auto" }).props;
    return (
      <picture key={p.src}>
        <source media="(orientation: portrait)" srcSet={tall.srcSet} sizes={sizes} />
        <img {...wide} alt={p.alt} aria-hidden={i !== active} />
      </picture>
    );
  });
}

// Each slide is named, with a line under the current one. Current is white, the rest are dimmed.
export function Indicators({ labels, active, go, setPaused }: { labels: string[] } & Pick<ReturnType<typeof useSlideshow>, "active" | "go" | "setPaused">) {
  return (
    <div className="flex items-center justify-center gap-4 [text-shadow:0_1px_2px_rgb(0_0_0),0_0_8px_rgb(0_0_0),0_0_20px_rgb(0_0_0)] sm:gap-8" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)} onBlur={() => setPaused(false)}>
      {labels.map((label, i) => (
        <button key={label} type="button" onClick={() => go(i)} onFocus={(e) => e.target.matches(":focus-visible") && setPaused(true)} aria-label={`Show ${label} photo`} aria-current={i === active} className="group flex min-h-11 cursor-pointer flex-col items-center justify-center gap-2 text-[0.6875rem] uppercase tracking-[0.18em] text-white/80 transition-colors duration-500 hover:text-white aria-current:text-white sm:text-xs">
          {label}
          <span aria-hidden className="h-px w-full origin-center scale-x-[0.35] bg-current drop-shadow-[0_0_3px_rgb(0_0_0/0.9)] transition-[scale] duration-500 group-hover:scale-x-100 group-aria-current:scale-x-100" />
        </button>
      ))}
    </div>
  );
}
