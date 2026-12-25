import { Enquiry } from "@/components/enquiry";
import { PageBanner } from "@/components/page-banner";
import { VenueRows } from "./venue-rows";
import { seo } from "@/content/seo";
import { venues, eventsBanner, occasions } from "@/content/site";

export const metadata = seo(
  "/events",
  "Weddings & Events | The Courtyard by RSG",
  "Banquet halls for weddings, sangeet, family functions and corporate events in Patiala.",
);

export default function Events() {
  return (
    <>
      <PageBanner image={eventsBanner} title="Occasions to Remember" line="Refined spaces, generous tables and service with quiet grace." />
      <section className="wrap py-24 md:py-40">
        <div className="mx-auto max-w-6xl">
          <h2 className="title">Venues for every occasion</h2>
          <ul className="mt-8 grid gap-6 md:mt-10 md:grid-cols-3 md:gap-8">
            {occasions.map((o) => (
              <li key={o.name}>
                <h3 className="font-display text-xl">{o.name}</h3>
                <p className="mt-1 text-green/70">{o.line}</p>
              </li>
            ))}
          </ul>
          <VenueRows venues={venues} />
        </div>
      </section>
      <Enquiry href="/contact?type=Celebration" />
    </>
  );
}
