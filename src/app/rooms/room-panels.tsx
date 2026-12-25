"use client";

import Image from "next/image";
import { useState } from "react";
import { Photos } from "@/components/slideshow";
import { ButtonLink } from "@/components/button";

type Photo = { src: string; alt: string };
type Room = { id: string; name: string; about: string; bed: string; view: string; size: string; guests: number; photo: Photo; photos: Photo[] };
type Props = { rooms: Room[] };

// The large photograph takes whatever height is left, so every room opens at the same size.
function Gallery({ photos }: { photos: Photo[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="flex min-h-0 flex-col gap-3">
      <div className="relative aspect-4/3 lg:aspect-auto lg:flex-1">
        <Photos photos={photos} active={active} sizes="(min-width: 1024px) 55vw, 100vw" />
      </div>
      <div className="grid grid-cols-4 gap-3">
        {photos.map((p, i) => (
          <button key={p.src} type="button" aria-label={`Show photo ${i + 1}`} aria-pressed={i === active} onClick={() => setActive(i)} className="relative aspect-3/2 cursor-pointer opacity-55 transition-opacity duration-500 hover:opacity-100 aria-pressed:opacity-100">
            <Image src={p.src} alt="" fill sizes="160px" className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}

// Fills the panel's height: heading level with the top of the photograph, facts in the middle,
// action level with the thumbnails. Facilities are the same for every room, listed once below.
function Details({ room }: { room: Room }) {
  const facts = [["Size", room.size], ["Guests", `Up to ${room.guests}`], ["Bed", room.bed], ["View", room.view], ["Price", "On request"]];
  return (
    <div className="flex min-h-0 flex-col lg:overflow-y-auto">
      <h2 className="title">{room.name}</h2>
      <p className="mt-4 text-lg leading-8 text-green/80">{room.about}</p>
      <dl className="my-auto space-y-4 py-8 text-lg">
        {facts.map(([label, value]) => (
          <div key={label} className="grid grid-cols-[6rem_1fr] items-baseline gap-4">
            <dt className="text-base text-green/70">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <ButtonLink href={`/contact?room=${encodeURIComponent(room.name)}`} tone="line">Enquire about this room</ButtonLink>
    </div>
  );
}

// Every room is open, one after the other, the photograph changing sides so the next reads as a new room.
export function RoomPanels({ rooms }: Props) {
  return (
    <div className="wrap space-y-24 pt-24 md:space-y-40 md:pt-40">
      {rooms.map((r, i) => (
        <section key={r.id} id={r.id} aria-label={r.name} className={`grid scroll-mt-28 gap-8 lg:h-136 lg:grid-rows-1 lg:gap-10 ${i % 2 ? "lg:grid-cols-[5fr_7fr]" : "lg:grid-cols-[7fr_5fr]"}`}>
          <div className={`flex min-h-0 flex-col *:flex-1 ${i % 2 ? "lg:order-2" : ""}`}>
            <Gallery photos={r.photos} />
          </div>
          <Details room={r} />
        </section>
      ))}
    </div>
  );
}
