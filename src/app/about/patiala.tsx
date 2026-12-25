import Image from "next/image";
import { sights } from "@/content/site";

export function Patiala() {
  return (
    <section className="mt-24 bg-ink py-24 text-center text-lime md:mt-32 md:py-32">
      <div className="wrap">
        <h2 className="title">Patiala, outside the door</h2>
        <ul className="mx-auto mt-14 grid max-w-5xl gap-10 md:mt-16 md:grid-cols-3 md:gap-5 lg:gap-10">
          {sights.map((s, i) => (
            <li key={s.name} className="mx-auto w-full max-w-xs md:row-span-3 md:grid md:grid-rows-subgrid md:gap-y-0">
              <div className="arch self-end border border-gold/60 p-2">
                <div className={`arch relative h-64 overflow-hidden ${i === 1 ? "md:h-84 lg:h-96" : "md:h-72 lg:h-80"}`}>
                  <Image src={s.photo.src} alt={s.photo.alt} fill quality={90} sizes="(min-width: 768px) 640px, 150vw" className="object-cover" />
                </div>
              </div>
              <h3 className="mt-7 font-display text-2xl text-gold">{s.name}</h3>
              <p className="mx-auto mt-2 max-w-[28ch] text-balance text-lg leading-7 text-lime/80">{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
