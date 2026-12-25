import Image from "next/image";
import Link from "next/link";
import { EmailLink, PhoneLine } from "@/components/contact-links";
import { SocialLinks } from "@/components/social-links";
import { hotel, nav } from "@/content/site";

// Cut from the hotel's brand board onto one canvas size; ask for the original artwork before launch.
// 1763 has no link: it is not open yet.
const places = [
  ["legacy", "Legacy, grand ballroom", "/events"],
  ["long-room", "The Long Room, private celebration hall", "/events"],
  ["harvest", "The Harvest, all day dining", "/dining"],
  ["oak-and-ash", "Oak & Ash, bar", "/dining"],
  ["perch", "Perch, rooftop", "/dining"],
  ["1763", "1763 Private Reserve"],
];

export function Footer() {
  return (
    <footer className="bg-ink text-lime/75">
      <div className="wrap pt-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <Link href="/" className="flex w-fit flex-col items-center self-center transition-opacity hover:opacity-85 md:self-start">
            <Image src="/brand/logo.png" alt={hotel.name} width={722} height={354} className="h-28 w-auto" />
            <p translate="no" className="mt-3 text-sm tracking-wide text-gold">by RSG · {hotel.city}</p>
          </Link>
          <div className="grid gap-10 sm:grid-cols-[auto_18rem] sm:gap-16 lg:grid-cols-[auto_20rem] lg:gap-32">
            <nav aria-label="Footer" className="grid grid-cols-2 content-start gap-x-14 lg:gap-x-28">
              {nav.map((item) => (
                <Link key={item.href} href={item.href} className="flex min-h-11 items-center transition-colors hover:text-gold">{item.label}</Link>
              ))}
            </nav>
            <div className="flex flex-col items-start gap-3 py-1.5">
              <address className="text-balance not-italic">{hotel.address}</address>
              <div>
                <PhoneLine />
                <EmailLink className="py-2" />
              </div>
            </div>
          </div>
        </div>
        <ul className="grid grid-cols-3 items-end gap-x-4 gap-y-8 py-14 lg:grid-cols-6">
          {places.map(([file, alt, href]) => {
            const logo = <Image src={`/brand/${file}.png`} alt={alt} width={322} height={185} className="mx-auto h-auto w-full max-w-32" />;
            return (
              <li key={file}>
                {href ? <Link href={href} className="block opacity-90 transition-opacity hover:opacity-100">{logo}</Link> : <div className="opacity-90">{logo}</div>}
              </li>
            );
          })}
        </ul>
      </div>
      <div className="border-t border-lime/10">
        <div className="wrap flex flex-col items-center gap-2 py-4 text-xs text-lime/50 md:flex-row md:justify-between">
          <p>
            © <span translate="no">{hotel.name}</span>. All rights reserved.
            <Link href="/privacy" className="ml-3 inline-flex min-h-11 items-center underline underline-offset-4 transition-colors hover:text-gold">Privacy</Link>
          </p>
          <SocialLinks />
        </div>
      </div>
    </footer>
  );
}
