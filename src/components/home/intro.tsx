import { venues, outlets, film, hotel } from "@/content/site";
import Link from "next/link";
import { Film } from "./film";

// The description doubles as a map: each fact jumps to its own section, in page order.
export function Intro() {
  const { roomCount } = hotel;
  const most = Math.max(...venues.map((v) => v.maxGuests));
  const link = "whitespace-nowrap underline decoration-terracotta decoration-1 underline-offset-4 hover:text-terracotta";
  return (
    <section className="bg-lime px-3 pt-24 text-center md:px-10 md:pt-40">
      <h2 className="title">The Courtyard, Patiala by RSG</h2>
      <p className="mx-auto mt-5 max-w-2xl text-pretty text-lg leading-relaxed">
        One address with <a href="#rooms" className={link}>{roomCount} rooms</a>, <a href="#events" className={link}>{venues.length} event halls</a> for up to {most} guests and <a href="#dine" className={link}>{outlets.length} places to eat and drink</a>. Stay, celebrate or dine, and <Link href="/about" className="whitespace-nowrap text-terracotta hover:text-terracotta-dark">get to know us</Link>.
      </p>
      <Film {...film} />
    </section>
  );
}
