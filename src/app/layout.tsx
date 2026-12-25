import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Marcellus } from "next/font/google";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { home, siteUrl } from "@/content/seo";
import { hotel } from "@/content/site";
import "./globals.css";

const display = Marcellus({ subsets: ["latin"], weight: "400", variable: "--font-title" });
const sans = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  ...home,
  twitter: { card: "summary_large_image" },
};

// Tells search engines what the business is. Only facts the hotel has given.
const business = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Hotel",
  name: hotel.name,
  url: siteUrl,
  telephone: hotel.phones,
  email: hotel.email,
  image: `${siteUrl}/photos/rooms/deluxe-wide.jpg`,
  address: { "@type": "PostalAddress", streetAddress: hotel.address, addressLocality: hotel.city, addressRegion: hotel.region, addressCountry: "IN" },
  geo: { "@type": "GeoCoordinates", latitude: hotel.geo.lat, longitude: hotel.geo.lng },
  sameAs: [hotel.instagram, hotel.facebook],
}).replace(/</g, "\\u003c");

// The header's ink, for the phone browser's own bar.
export const viewport: Viewport = { themeColor: "#100e0b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${sans.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: business }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-brass focus:p-3">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
