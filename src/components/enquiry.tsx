import Image from "next/image";
import { ButtonLink } from "@/components/button";
import { enquiryPhoto } from "@/content/site";

// Eased stops: a straight two-stop fade shows a line where it begins and ends.
const fade = "linear-gradient(to bottom, transparent, rgb(0 0 0/0.01) 6%, rgb(0 0 0/0.05) 12%, rgb(0 0 0/0.13) 18%, rgb(0 0 0/0.27) 24%, rgb(0 0 0/0.47) 30%, rgb(0 0 0/0.68) 37%, rgb(0 0 0/0.85) 43%, rgb(0 0 0/0.96) 50%, black 56%)";

// `bare` shows the photograph alone, for the Contact page, where the words would point to itself.
export function Enquiry({ href = "/contact", bare }: { href?: string; bare?: boolean }) {
  return (
    <section className="relative">
      {/* Only the top dissolves into the page, joining it to the section above. */}
      <div className="relative h-104 w-full md:aspect-5/2 md:h-auto md:max-h-128 md:min-h-88" style={{ maskImage: fade }}>
        <Image src={enquiryPhoto.src} alt={enquiryPhoto.alt} fill sizes="100vw" className="object-cover" />
      </div>
      {/* No panel on the photo: white words with a tight and a wide shadow stay readable over the pale chairs. */}
      {!bare && <div className="wrap absolute inset-x-0 bottom-8 flex flex-col items-center gap-6 text-center md:bottom-12 md:items-end md:text-right">
        <h2 className="max-w-2xl font-display text-[1.75rem] text-white [text-shadow:0_1px_2px_rgb(0_0_0),0_2px_8px_rgb(0_0_0/0.95),0_0_24px_rgb(0_0_0/0.9),0_0_48px_rgb(0_0_0/0.75)] md:text-4xl">
          Tell us your dates and what you are planning
        </h2>
        <ButtonLink href={href} tone="white">Send an enquiry</ButtonLink>
      </div>}
    </section>
  );
}
