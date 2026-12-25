import Image from "next/image";
import { venueIncludes } from "@/content/site";

type Venue = { id: string; name: string; setting: string; minGuests: number; maxGuests: number; photo: { src: string; alt: string } };

// Landscape photograph with a black panel resting low over its inner edge, swapping sides.
export function VenueRows({ venues }: { venues: readonly Venue[] }) {
  return (
    <div className="mt-8 space-y-20 md:mt-9 lg:space-y-32">
      {venues.map((v, i) => (
        <article key={v.id} className="lg:grid lg:grid-cols-12 lg:items-end">
          <div className={`relative aspect-3/2 lg:row-start-1 ${i % 2 ? "lg:col-start-4 lg:col-end-13" : "lg:col-start-1 lg:col-end-10"}`}>
            <Image src={v.photo.src} alt={v.photo.alt} fill sizes="(min-width: 1024px) 70vw, 100vw" className="object-cover" />
          </div>
          <div className={`relative bg-ink p-6 text-lime lg:row-start-1 lg:mb-10 ${i % 2 ? "lg:col-start-1 lg:col-end-5" : "lg:col-start-9 lg:col-end-13"}`}>
            <h3 className="font-display text-2xl font-light">{v.name}</h3>
            <p className="mt-1">{v.minGuests}–{v.maxGuests} guests</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2">
              {venueIncludes.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <svg aria-hidden viewBox="0 0 24 24" className="size-4 flex-none text-brass" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>
  );
}
