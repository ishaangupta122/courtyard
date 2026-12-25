"use client";

import { Indicators, Photos, useSlideshow } from "@/components/slideshow";

type Slide = { id: string; heading: string; line: string; label: string; photo: { src: string; alt: string; tall?: string } };

export function Hero({ slides }: { slides: Slide[] }) {
  const { active, go, setPaused, swipe } = useSlideshow(slides.length);

  return (
    // Height follows the screen's shape: a peek of the next section on phones and upright tablets, the full
    // screen when wide, held back on squarer windows so the photo is not stretched tall.
    <section aria-roledescription="carousel" aria-label="Photos of The Courtyard" className="relative h-[88svh] min-h-[min(30rem,100svh)] touch-pan-y bg-ink text-white sm:portrait:h-[min(80svh,125vw)] landscape:h-[min(100svh,72vw)]" {...swipe}>
      <Photos photos={slides.map((s) => s.photo)} active={active} sizes="100vw" preload />
      {/* A light dim over all, deeper at the foot, so words and slide names read over bright photographs. */}
      <div aria-hidden className="absolute inset-0 bg-black/15" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/80 via-black/40 to-transparent" />

      {([["Previous photo", -1, "left-3 md:left-8", "M15 5l-7 7 7 7"], ["Next photo", 1, "right-3 md:right-8", "M9 5l7 7-7 7"]] as const).map(([label, step, side, path]) => (
        <button key={label} type="button" aria-label={label} onClick={() => go(active + step)} className={`absolute top-1/2 ${side} flex size-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/50 bg-black/20 transition-colors hover:bg-white hover:text-ink`}>
          <svg aria-hidden viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d={path} />
          </svg>
        </button>
      ))}

      <div className="absolute inset-x-0 bottom-4 flex flex-col items-center gap-4 px-5 text-center md:bottom-8 md:gap-6 [@media(max-height:500px)]:bottom-1 [@media(max-height:500px)]:gap-1">
        {/* Stacked in one cell so the block keeps its height as headings change. */}
        <div className="grid max-w-3xl [text-shadow:0_1px_2px_rgb(0_0_0),0_2px_8px_rgb(0_0_0/0.95),0_0_24px_rgb(0_0_0/0.9),0_0_48px_rgb(0_0_0/0.75)]">
          {slides.map((s, i) => {
            const Heading = i === 0 ? "h1" : "p";
            return (
              <div key={s.id} aria-hidden={i !== 0 && i !== active} className={`col-start-1 row-start-1 self-end transition-opacity duration-700 ${i === active ? "opacity-100" : "opacity-0"}`}>
                <Heading className="text-balance font-display text-[clamp(2.125rem,1.4rem+2.6vw,3.75rem)] mx-auto max-w-[14ch] leading-[1.12] [@media(max-height:500px)]:text-2xl">
                  {s.heading}
                  {i === 0 && <span className="sr-only">, The Courtyard by RSG</span>}
                </Heading>
                <p className="mx-auto mt-3 max-w-[34ch] text-balance text-[clamp(0.9375rem,0.8rem+0.5vw,1.25rem)] leading-relaxed text-white/90 sm:max-w-none md:mt-4 [@media(max-height:500px)]:mt-1 [@media(max-height:500px)]:text-sm">{s.line}</p>
              </div>
            );
          })}
        </div>
        <Indicators labels={slides.map((s) => s.label)} active={active} go={go} setPaused={setPaused} />
      </div>
    </section>
  );
}
