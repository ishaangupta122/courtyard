import Image from "next/image";
import { ButtonLink } from "@/components/button";
import { outlets } from "@/content/site";

// Three loose prints, each with its own size, tilt and hand-cut corners.
const prints = [
  "left-0 top-0 h-[68%] w-[66%] -rotate-3 rounded-[38%_8%_30%_10%/30%_10%_36%_8%]",
  "right-0 top-[16%] z-10 h-[52%] w-[46%] rotate-6 rounded-[46%_54%_42%_58%/55%_44%_56%_45%]",
  "bottom-0 left-[16%] z-20 h-[46%] w-[48%] rotate-2 rounded-[10%_40%_12%_34%/12%_34%_10%_40%]",
];

export function Dine() {
  // One from each of the first three places.
  const plates = [outlets[0].photos[0], outlets[1].photos[0], outlets[2].photos[1]];
  return (
    <section id="dine" className="wrap pb-10 pt-24 md:pb-20 md:pt-40">
      <div className="grid items-center gap-12 lg:grid-cols-[7fr_5fr] lg:gap-12 xl:gap-24">
        <div className="relative mx-auto aspect-6/5 w-full max-w-2xl lg:max-w-none">
          {plates.map((p, i) => (
            <div key={p.src} className={`absolute overflow-hidden border-4 border-lime bg-green shadow-xl shadow-green/15 md:border-8 ${prints[i]}`}>
              <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 40vw, 66vw" className="object-cover" />
            </div>
          ))}
        </div>
        <div className="text-center lg:text-left">
          <h2 className="title">Places to eat and drink</h2>
          <p className="mt-4 text-lg">Open to hotel guests and visitors.</p>
          <dl className="mt-8 space-y-4">
            {outlets.map((p) => (
              <div key={p.name}>
                <dt className="font-display text-2xl">{p.name}</dt>
                <dd className="mt-1">{p.about}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10">
            <ButtonLink href="/dining" tone="line">View dining</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
