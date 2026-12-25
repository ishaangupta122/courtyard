import Image from "next/image";
import { Enquiry } from "@/components/enquiry";
import { directions, EmailLink, PhoneLine } from "@/components/contact-links";
import { external, SocialLinks } from "@/components/social-links";
import { seo } from "@/content/seo";
import { rooms, contactPhoto as photo, hotel } from "@/content/site";
import { EnquiryForm } from "./enquiry-form";

export const metadata = seo(
  "/contact",
  "Contact Us | The Courtyard by RSG",
  "Enquire about a stay, a celebration or dining at The Courtyard by RSG, Puda Enclave Road, Patiala.",
);

const { address } = hotel;
const Icon = ({ d }: { d: string }) => (
  <svg aria-hidden viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

export default function Contact() {
  return (
    <>
      <div className="wrap grid gap-6 pb-12 pt-6 md:gap-12 md:pb-24 md:pt-14 lg:py-24 lg:grid-cols-[2fr_3fr] xl:grid-cols-[1fr_2fr] lg:gap-8">
        {/* The title is laid over the head of the photograph. */}
        <header className="z-10 col-start-1 row-start-1 self-start p-6 text-white md:p-10 xl:p-8">
          <h1 className="font-display text-[2.25rem] font-light leading-[1.05]">Plan your visit</h1>
          <p className="mt-4 text-lg">Share your plans and we will reply.</p>
        </header>
        {/* From lg the photograph runs the full height of the column beside it. */}
        <div className="relative col-start-1 row-start-1 min-h-88 overflow-hidden rounded-md text-white lg:min-h-0">
          <Image src={photo.src} alt={photo.alt} fill preload sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          <span aria-hidden className="absolute inset-0 bg-linear-to-b from-ink/80 via-ink/30 via-40% to-transparent to-70%" />
          <span aria-hidden className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-ink/80 to-transparent" />
          <div className="absolute inset-x-4 bottom-8 flex items-center justify-between gap-3 md:inset-x-10 xl:inset-x-6">
            <SocialLinks />
            <a href={directions} {...external} className="flex min-h-11 items-center gap-2 whitespace-nowrap transition-colors hover:text-gold">
              <Icon d="M12 2.5l9.5 9.5-9.5 9.5L2.5 12zM9 15.5V12a1 1 0 0 1 1-1h5M13 8.5l2.5 2.5-2.5 2.5" />
              Get directions
            </a>
          </div>
        </div>
        <div className="flex flex-col gap-8 lg:col-start-2 lg:row-start-1">
          {/* How to reach the hotel, ahead of the form: each line about 1.2 times the one under it. */}
          <div className="space-y-1 [&_a[href^=mailto]:hover]:text-terracotta [&_a[href^=tel]:hover]:text-terracotta">
            <PhoneLine className="text-xl font-medium md:text-[1.7rem]" />
            {/* The serif has one weight, so a hairline stroke thickens it. */}
            <div className="font-display text-lg [-webkit-text-stroke:0.4px_currentColor] md:text-[1.4rem]">
              <EmailLink />
            </div>
            <address className="not-italic text-green/75 md:text-lg">{address}</address>
          </div>
          <EnquiryForm rooms={rooms.map((r) => r.name)} />
        </div>
      </div>
      <Enquiry bare />
    </>
  );
}
