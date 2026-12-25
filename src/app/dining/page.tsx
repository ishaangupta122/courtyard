import Image from "next/image";
import { Enquiry } from "@/components/enquiry";
import { seo } from "@/content/seo";
import { outlets } from "@/content/site";

export const metadata = seo(
  "/dining",
  "Dining & Bar | The Courtyard by RSG",
  "The Harvest, Courtyard Café, Oak & Ash and Perch rooftop at The Courtyard by RSG, Patiala.",
);

export default function Dining() {
  return (
    <>
      <div className="bg-lime py-16 md:py-24">
        <header className="wrap">
          <h1 className="font-display text-4xl font-light md:text-7xl">
            Four places,
            <br />
            one courtyard.
          </h1>
        </header>
        {outlets.map((o, i) => {
          const [large, small] = o.photos;
          return (
            <section key={o.id} className="mt-16 grid items-center md:mt-24 lg:grid-cols-2">
              <div className={`relative aspect-4/3 lg:aspect-auto lg:h-176 ${i % 2 ? "lg:order-last" : ""}`}>
                <Image src={large.src} alt={large.alt} fill preload={i === 0} sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="px-3 pt-5 md:px-10 lg:px-12 lg:pt-0">
                <h2 className="title">{o.name}</h2>
                <p className="mt-3 text-lg">{o.about}</p>
                <p className="mt-1 text-green/70">{o.hours}</p>
                <div className="relative mt-6 aspect-4/3 md:mt-9">
                  <Image src={small.src} alt={small.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
                </div>
              </div>
            </section>
          );
        })}
      </div>
      <Enquiry href="/contact?type=Dining" />
    </>
  );
}
