import { Enquiry } from "@/components/enquiry";
import { PageBanner } from "@/components/page-banner";
import { RoomPanels } from "./room-panels";
import { seo } from "@/content/seo";
import { rooms, roomAmenities, roomsBanner } from "@/content/site";

export const metadata = seo(
  "/rooms",
  "Rooms & Suites | The Courtyard by RSG",
  "Rooms and Suites for guests at The Courtyard by RSG, Patiala.",
);

// One thin line icon per facility; anything new gets a tick until it has its own.
const icons: Record<string, string> = {
  "Breakfast included": "M4 11h13v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 12h1.5a2.5 2.5 0 0 1 0 5H16M8 4v3M12 4v3",
  "Free Wi-Fi": "M3 9a13 13 0 0 1 18 0M6 12.5a8.5 8.5 0 0 1 12 0M9 16a4 4 0 0 1 6 0M12 19.5v.01",
  "Air conditioning": "M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9",
  "Daily housekeeping": "M3 18v-7h18v7M3 15h18M6 11V7h12v4",
  "Tea and coffee": "M5 9h12v4a6 6 0 0 1-12 0zM17 10h1a2 2 0 0 1 0 5h-1.5M4 21h14",
  "Free parking": "M4 17v-5l2-5.2A1.5 1.5 0 0 1 7.4 6h9.2a1.5 1.5 0 0 1 1.4.8L20 12v5zM4 12h16M6 17v2.5M18 17v2.5M7 14.5h.01M17 14.5h.01",
};

export default function Rooms() {
  return (
    <>
      <PageBanner image={roomsBanner} title="Rooms and Suites" line="Spacious, quiet rooms designed for a restful night." />
      <RoomPanels rooms={rooms.map(({ more, ...r }) => ({ ...r, photos: [r.photo, ...more] }))} />
      <section className="wrap pt-24 text-center md:pt-40">
        <h2 className="title">With every room</h2>
        <ul className="mt-8 flex flex-wrap justify-center gap-y-10 md:mt-9">
          {roomAmenities.map((a) => (
            <li key={a} className="flex w-1/2 flex-col md:w-1/3 lg:w-1/6 items-center gap-4 px-2 text-center">
              <svg aria-hidden viewBox="0 0 24 24" className="size-9" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <path d={icons[a] ?? "M5 12l5 5 9-10"} />
              </svg>
              {a}
            </li>
          ))}
        </ul>
      </section>
      <div className="pt-10 md:pt-20">
        <Enquiry />
      </div>
    </>
  );
}
