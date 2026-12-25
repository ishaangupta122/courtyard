import { Enquiry } from "@/components/enquiry";
import { GalleryGrid } from "./gallery-grid";
import { seo } from "@/content/seo";
import { galleryShots } from "@/content/site";

export const metadata = seo(
  "/gallery",
  "Gallery | The Courtyard by RSG",
  "Photographs of rooms, celebrations, dining and spaces at The Courtyard by RSG in Patiala.",
);

export default function Gallery() {
  return (
    <>
      <GalleryGrid shots={galleryShots} />
      <div className="pt-10 md:pt-20">
        <Enquiry />
      </div>
    </>
  );
}
