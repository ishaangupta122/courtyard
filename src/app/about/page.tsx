import Image from "next/image";
import Link from "next/link";
import { Enquiry } from "@/components/enquiry";
import { Patiala } from "./patiala";
import { seo } from "@/content/seo";
import { venues, courtyardPhoto as courtyard, heroPhoto, roomsBanner, outlets, around, goodToKnow } from "@/content/site";

export const metadata = seo(
  "/about",
  "About Us | The Courtyard by RSG",
  "A hotel in Patiala built around the idea of the courtyard: rooms, dining and celebrations around one shared space.",
);

export default function About() {
  const photos = [roomsBanner, outlets[0].photos[0], venues[0].photo];
  // The owner's note (portrait, name, two lines) goes before "Good to know" once supplied. Never invent one.
  return (
    <div>
      {/* SAMPLE wording until the hotel tells its own story. Two matching photographs frame it. */}
      <header className="wrap pt-16 md:pt-24">
        <h1 className="mb-10 text-center font-display text-[clamp(2.25rem,1.2rem+2.2vw,3.25rem)] font-light leading-[1.1] md:mb-14">
          Welcomed the <span className="text-bronze">Patiala</span> way
        </h1>
        <div className="mx-auto grid max-w-5xl grid-cols-2 items-start gap-x-3 gap-y-10 lg:grid-cols-[1fr_1.25fr_1fr] lg:items-center lg:gap-x-12">
          <div className="col-span-2 text-center lg:order-2 lg:col-span-1">
            <p className="mx-auto max-w-[22ch] text-balance font-display text-2xl leading-snug md:text-[1.875rem]">
              In Punjabi homes, the courtyard is where everyone gathers.
            </p>
            <p className="mx-auto mt-6 max-w-[34ch] text-balance text-lg leading-8 text-green/85">
              RSG built The Courtyard around that idea, with generous tables, grand celebrations and a welcome that feels like family.
            </p>
          </div>
          <div className="relative aspect-3/4 lg:order-1">
            <Image src={heroPhoto.src} alt={heroPhoto.alt} fill preload sizes="(min-width: 1024px) 290px, 50vw" className="object-cover" />
          </div>
          <div className="relative aspect-3/4 lg:order-3">
            <Image src={courtyard.src} alt={courtyard.alt} fill preload sizes="(min-width: 1024px) 290px, 50vw" className="object-cover" />
          </div>
        </div>
      </header>

      <section className="wrap pt-24 md:pt-32">
        <h2 className="title text-center">Around one courtyard</h2>
        {/* One tall photograph beside two wide ones; the words sit on the photographs. */}
        <ul className="mx-auto mt-8 grid max-w-5xl gap-3 md:mt-9 md:h-144 md:grid-cols-[5fr_4fr] md:grid-rows-2">
          {around.map((a, i) => (
            <li key={a.name} className={`relative aspect-4/3 md:aspect-auto ${i === 0 ? "md:row-span-2" : ""}`}>
              <Link href={a.href} className="group absolute inset-0 block overflow-hidden bg-ink">
                <Image src={photos[i].src} alt={photos[i].alt} fill sizes="(min-width: 768px) 560px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 to-transparent px-6 pb-5 pt-20 text-white">
                  <span className="block font-display text-3xl font-light">{a.name}</span>
                  <span className="mt-1 block text-base text-white/85">{a.line}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Patiala />

      <section className="wrap pt-24 md:pt-32">
        <h2 className="title text-center">Good to know</h2>
        <div className="mx-auto mt-8 max-w-2xl md:mt-9">
          {goodToKnow.map(([question, answer]) => (
            <details key={question} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 font-display text-xl transition-colors hover:text-bronze md:text-2xl [&::-webkit-details-marker]:hidden">
                {question}
                <span aria-hidden className="text-2xl text-bronze transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="pb-4 text-lg text-green/80">{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <div className="pt-10 md:pt-20">
        <Enquiry />
      </div>
    </div>
  );
}
