"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ButtonLink } from "@/components/button";
import { Photos } from "@/components/slideshow";

type Room = { id: string; name: string; blurb: string; photo: { src: string; alt: string } };

function RoomShowcase({ rooms }: { rooms: Room[] }) {
  const [active, setActive] = useState(0);
  const room = rooms[active];
  return (
    <div className="mt-8 md:mt-9">
      <div className="relative">
        <div className="relative aspect-4/3 md:aspect-video lg:aspect-2/1">
          <Photos photos={rooms.map((r) => r.photo)} active={active} sizes="(min-width: 1024px) 1152px, 100vw" />
          <Link href={`/rooms#${room.id}`} aria-label={`View ${room.name}`} className="absolute inset-0" />
          {/* No panel behind the text, so a tight and a soft shadow keep it readable over pale bedding. */}
          <div className="pointer-events-none absolute bottom-4 left-4 right-4 text-white [text-shadow:0_1px_3px_rgb(0_0_0/0.9),0_0_18px_rgb(0_0_0/0.75)] md:bottom-8 md:left-8 md:right-auto">
            <h3 className="font-display text-2xl lg:text-3xl">{room.name}</h3>
            <p className="mt-1 text-base lg:text-lg">{room.blurb}</p>
          </div>
        </div>
        {/* Below the photo until there is room beside the text, so they never cover it. */}
        <div className="grid grid-cols-2 gap-2 pt-2 lg:absolute lg:bottom-0 lg:right-0 lg:bg-lime lg:pl-3 lg:pt-3">
          {rooms.map((r, i) => (
            <button key={r.id} type="button" aria-pressed={i === active} onClick={() => setActive(i)} className="group cursor-pointer text-left text-sm lg:w-52">
              <span className="relative block aspect-3/2 opacity-85 transition-opacity group-hover:opacity-100 group-aria-pressed:opacity-100">
                <Image src={r.photo.src} alt="" fill sizes="(min-width: 1024px) 208px, 50vw" className="object-cover" />
              </span>
              <span className="block py-2 text-base underline-offset-8 group-aria-pressed:font-semibold group-aria-pressed:underline group-aria-pressed:decoration-brass group-aria-pressed:decoration-2">{r.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Stay({ rooms }: { rooms: Room[] }) {
  return (
    <section id="rooms" className="bg-lime px-3 py-24 md:px-10 md:py-40">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-[1fr_auto] items-center gap-x-4 md:items-end">
          <h2 className="title">Rooms and Suites</h2>
          <p className="order-last col-span-2 mt-4 text-lg md:order-0 md:col-span-1 md:col-start-1">Comfortable rooms for visits and celebrations.</p>
          <div className="md:col-start-2 md:row-span-2 md:row-start-1">
            <ButtonLink href="/rooms" tone="line">View all rooms</ButtonLink>
          </div>
        </div>
        <RoomShowcase rooms={rooms} />
      </div>
    </section>
  );
}
