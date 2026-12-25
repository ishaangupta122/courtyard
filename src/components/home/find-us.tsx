import { ButtonLink } from "@/components/button";
import { directions, place } from "@/components/contact-links";
import { hotel } from "@/content/site";

// Laid out like Rooms and Suites: heading and one line, the action across from them, the picture full width.
export function FindUs() {
  const { address } = hotel;
  return (
    <section className="wrap bg-lime pt-14 pb-24 md:pt-20 md:pb-40">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-[1fr_auto] items-center gap-x-4 md:items-end">
          <h2 className="title">Find us</h2>
          <address className="order-last col-span-2 mt-4 text-lg not-italic md:order-0 md:col-span-1 md:col-start-1">{address}</address>
          <div className="md:col-start-2 md:row-span-2 md:row-start-1">
            <ButtonLink href={directions} tone="line">Get directions</ButtonLink>
          </div>
        </div>
        <iframe title="Map showing The Courtyard" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://www.google.com/maps?q=${place}&z=16&output=embed`} className="mt-8 h-80 w-full border-0 md:mt-9 md:h-104" />
      </div>
    </section>
  );
}
