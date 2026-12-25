"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useParam } from "@/components/use-param";
import type { Shot } from "@/content/site";

const groups = ["All", "Rooms", "Celebrations", "Dining", "Property"] as const;

// Six photographs tile a 6 x 6 block with no gaps; every second block is mirrored.
const block = [
  ["md:col-start-1 md:col-span-4 md:row-span-2", "md:col-start-5 md:col-span-2 md:row-span-3", "md:col-start-1 md:col-span-2 md:row-span-4", "md:col-start-3 md:col-span-2 md:row-span-2", "md:col-start-5 md:col-span-2 md:row-span-3", "md:col-start-3 md:col-span-2 md:row-span-2"],
  ["md:col-start-3 md:col-span-4 md:row-span-2", "md:col-start-1 md:col-span-2 md:row-span-3", "md:col-start-5 md:col-span-2 md:row-span-4", "md:col-start-3 md:col-span-2 md:row-span-2", "md:col-start-1 md:col-span-2 md:row-span-3", "md:col-start-3 md:col-span-2 md:row-span-2"],
];
// Whatever is left over fills its rows completely, so the bottom edge is always straight.
const wide = "md:col-span-4 md:row-span-3";
const third = "md:col-span-2 md:row-span-3";
const half = "md:col-span-3 md:row-span-3";
const tails = [[], ["md:col-span-6 md:row-span-3"], [wide, third], [third, third, third], [half, half, half, half], [third, third, third, wide, third]];

// Phone: two columns of tall and short, again closed off straight at the bottom.
function phoneSpan(i: number, count: number) {
  const tail = i - (count - (count % 4));
  if (tail < 0) return i % 2 ? "row-span-2" : "row-span-3";
  if (count % 4 === 1) return "col-span-2 row-span-3";
  return tail === 2 ? "col-span-2 row-span-2" : "row-span-3";
}

function spanFor(i: number, count: number) {
  const full = count - (count % 6);
  return i < full ? block[Math.floor(i / 6) % 2][i % 6] : tails[count % 6][i - full];
}

// A photograph as it appears in the address: its path, so two folders may use the same file name.
const id = (s: Shot) => s.src.replace("/photos/", "");

export function GalleryGrid({ shots }: { shots: Shot[] }) {
  const [group, setGroup] = useParam("show", groups, "All");
  const list = group === "All" ? shots : shots.filter((s) => s.group === group);
  const dialog = useRef<HTMLDialogElement>(null);
  // The open photograph is kept in the address too, so it can be linked.
  const [open, setOpen] = useParam("photo", ["", ...shots.map(id)], "");
  const found = list.findIndex((s) => id(s) === open);
  const index = Math.max(found, 0);
  useEffect(() => {
    if (found >= 0 && !dialog.current!.open) dialog.current!.showModal();
    if (found < 0) dialog.current!.close();
  }, [found]);
  const photos = useRef<HTMLDivElement>(null);
  // Scrolled into the photographs, a shorter set would drop the visitor at the foot of the page.
  // Return to the start first; at the top nothing moves.
  const filter = (g: (typeof groups)[number]) => {
    const el = photos.current!;
    // The page's scroll padding covers the header; the margin here covers the filter bar.
    const bars = parseFloat(getComputedStyle(el).scrollMarginTop) + parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
    if (el.getBoundingClientRect().top < bars) el.scrollIntoView({ behavior: "instant" });
    setGroup(g);
  };
  const downX = useRef(0);
  const swiped = useRef(false);
  const current = list[index];
  const show = (i: number) => setOpen(id(list[(i + list.length) % list.length]));
  const move = (by: number) => show(index + by);
  const close = () => dialog.current?.close();
  // Bare icons, with a generous invisible target around each.
  const control = "flex size-12 flex-none cursor-pointer items-center justify-center text-white/60 transition-colors duration-300 hover:text-white filter-[drop-shadow(0_1px_4px_rgb(0_0_0/0.9))]";
  const icon = (d: string) => (
    <svg aria-hidden viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
  return (
    <section aria-label="Photographs" className="wrap flex flex-col pt-16 md:pt-32 lg:pt-28">
      {/* From lg the bar below shows the title, so it stays in view; the description then follows the bar. */}
      <header className="lg:order-2">
        <h1 className="title leading-[1.15] lg:sr-only">Inside The Courtyard</h1>
        <p className="mt-2 text-lg lg:-mt-2">Rooms, celebrations, food and the spaces in between.</p>
      </header>
      <div className="sticky top-18 z-20 mt-6 bg-lime md:mt-10 lg:order-1 lg:mt-0 lg:flex lg:items-baseline lg:justify-between lg:gap-8 lg:py-4">
        <span aria-hidden className="hidden title leading-[1.15] lg:block">
          Inside The Courtyard
        </span>
        <div className="flex justify-between gap-4 overflow-x-auto text-[0.9375rem] md:text-lg lg:justify-end lg:gap-9 lg:font-display lg:text-xl lg:font-light">
          {groups.map((g) => (
            <button key={g} type="button" aria-pressed={g === group} onClick={() => filter(g)} className="flex-none cursor-pointer focus-visible:-outline-offset-2 border-b border-transparent py-4 text-green/70 transition-colors hover:text-green aria-pressed:border-brass aria-pressed:text-green lg:py-0 lg:pb-1">
              {g}
            </button>
          ))}
        </div>
      </div>
      <div ref={photos} className="grid scroll-mt-13.5 auto-rows-22 grid-flow-row-dense grid-cols-2 gap-3 pt-6 md:auto-rows-36 md:grid-cols-6 md:gap-4 md:pt-8 lg:order-3 lg:scroll-mt-17.5 lg:auto-rows-44">
        {list.map((s, i) => (
          <button
            key={s.src}
            type="button"
            aria-label={`Open photo: ${s.caption}`}
            onClick={() => show(i)}
            // The margin keeps a tabbed-to photograph clear of the sticky filter bar.
            className={`group relative cursor-pointer scroll-mt-13.5 overflow-hidden lg:scroll-mt-17.5 ${phoneSpan(i, list.length)} ${spanFor(i, list.length)}`}
          >
            <Image src={s.src} alt={s.alt} fill preload={i < 3} sizes="(min-width: 768px) 66vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
          </button>
        ))}
      </div>

      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        onClose={() => setOpen("")}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
        onPointerDown={(e) => {
          downX.current = e.clientX;
          swiped.current = false;
        }}
        onPointerUp={(e) => {
          const dx = e.clientX - downX.current;
          if (Math.abs(dx) < 50) return;
          swiped.current = true;
          move(dx > 0 ? -1 : 1);
        }}
        // A click anywhere that is not the photograph or a control closes the viewer.
        onClick={(e) => {
          if (!swiped.current && !(e.target as Element).closest("img,button")) close();
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none touch-pan-y overscroll-contain bg-ink/90 text-white backdrop-blur-[3px] opacity-0 transition-opacity duration-300 open:opacity-100 starting:open:opacity-0"
      >
        {/* Photograph, caption and thumbnails share one column; the arrows sit in the margins beside it. */}
        {current && <div className="flex h-full flex-col gap-4 p-4 md:px-6 md:py-6">
          <button type="button" aria-label="Close" onClick={close} className={`${control} self-end`}>
            {icon("M6 6l12 12M18 6L6 18")}
          </button>
          <div className="relative flex min-h-0 flex-1 items-center md:gap-6">
            <button type="button" aria-label="Previous photo" onClick={() => move(-1)} className={`${control} absolute left-0 z-10 md:static`}>
              {icon("M14.5 5l-7 7 7 7")}
            </button>
            <div className="relative h-full flex-1">
              <div className="absolute inset-0 flex items-center justify-center">
                <Image key={current.src} src={current.src} alt={current.alt} width={2000} height={1333} sizes="100vw" draggable={false} className="h-auto max-h-full w-auto max-w-full select-none transition-opacity duration-500 starting:opacity-0" />
              </div>
            </div>
            <button type="button" aria-label="Next photo" onClick={() => move(1)} className={`${control} absolute right-0 z-10 md:static`}>
              {icon("M9.5 5l7 7-7 7")}
            </button>
          </div>
          <div className="mx-auto w-full max-w-268">
            <div className="flex items-end justify-between gap-6" aria-live="polite">
              <div>
                <p className="font-display text-2xl font-light">{current.caption}</p>
                <p className="mt-1 text-sm text-white/50">{current.group}</p>
              </div>
              <p className="flex-none text-sm tabular-nums text-white/50">
                <span className="font-display text-2xl font-light text-white">{index + 1}</span> / {list.length}
              </p>
            </div>
            <div className="mt-4 flex gap-2 overflow-x-auto">
              {list.map((s, i) => (
                <button key={s.src} type="button" aria-label={`Show photo ${i + 1}`} aria-pressed={i === index} onClick={() => show(i)} className="relative h-12 w-16 flex-none cursor-pointer focus-visible:-outline-offset-2 opacity-35 transition-opacity duration-300 hover:opacity-80 aria-pressed:opacity-100">
                  <Image src={s.src} alt="" fill sizes="64px" className="object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>}
      </dialog>
    </section>
  );
}
