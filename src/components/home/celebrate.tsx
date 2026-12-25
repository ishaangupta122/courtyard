import Image from "next/image";
import { venues } from "@/content/site";

// The logo's four squares between two gold hairlines that fade away: the new border.
function Border() {
  return (
    <div aria-hidden className="flex items-center justify-center gap-5 pt-10 md:pt-14">
      <span className="h-px flex-1 bg-linear-to-r from-transparent to-gold/70" />
      <span className="grid rotate-45 grid-cols-2 gap-0.75">
        {[0, 1, 2, 3].map((i) => <span key={i} className="size-1.75 bg-gold" />)}
      </span>
      <span className="h-px flex-1 bg-linear-to-l from-transparent to-gold/70" />
    </div>
  );
}

export function Celebrate() {
  return (
    <section id="events" className="bg-ink text-lime">
      <Border />
      <div className="wrap pt-14 pb-24 text-center md:pt-24 md:pb-40">
        <h2 className="font-display text-[2rem] md:text-5xl">Our Banquet Halls</h2>
        <p className="mx-auto mt-5 max-w-[52ch] text-balance text-lg leading-8 text-lime/70">Two indoor halls for weddings, family functions and company events, with catering and decoration arranged for you.</p>
        {/* The second hall hangs lower, so the pair reads as a composition and not as two boxes. */}
        <ul className="mx-auto mt-14 grid max-w-6xl items-start gap-14 md:mt-20 md:grid-cols-2 md:gap-12 lg:gap-20">
          {venues.map((v, i) => (
            <li key={v.id} className={i ? "md:mt-28" : ""}>
              <div className="relative aspect-4/5">
                <Image src={v.photo.src} alt={v.photo.alt} fill sizes="(min-width: 768px) 540px, 100vw" className="object-cover" />
              </div>
              <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-display text-3xl">{v.name}</h3>
                <p className="text-[0.8125rem] uppercase tracking-[0.12em] text-gold">{v.minGuests}–{v.maxGuests} guests · {v.setting}</p>
              </div>
              <p className="mt-2 text-left leading-7 text-lime/70">{v.line}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
