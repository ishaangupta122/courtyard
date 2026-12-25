import type { Metadata } from "next";
import { hotel } from "@/content/site";

// The site's address: set NEXT_PUBLIC_SITE_URL to the hotel's domain.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? (vercel ? `https://${vercel}` : "http://localhost:3000");

// The home page, and the fallback for a page with none of its own.
export const home = {
  title: "The Courtyard by RSG | Hotel in Patiala",
  description: "Rooms, wedding and event venues, and restaurants at The Courtyard by RSG in Patiala, Punjab.",
};

// The picture shown when a page is shared.
const image = { url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "The Courtyard logo, with the words A new standard of stay and celebration" };

// One page's title, description and share card.
export const seo = (path: string, title: string, description: string): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: "website", locale: "en_IN", siteName: hotel.name, url: path, title, description, images: [image] },
});
