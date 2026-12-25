import { home, seo } from "@/content/seo";
import { Celebrate } from "@/components/home/celebrate";
import { Dine } from "@/components/home/dine";
import { Enquiry } from "@/components/enquiry";
import { FindUs } from "@/components/home/find-us";
import { Hero } from "@/components/home/hero";
import { Intro } from "@/components/home/intro";
import { Stay } from "@/components/home/stay";
import { slides, rooms } from "@/content/site";

// Guest reviews stay off this page until the hotel supplies genuine ones.
export const metadata = seo("/", home.title, home.description);

export default function Home() {
  return (
    <>
      <Hero slides={slides} />
      <Intro />
      <Stay rooms={rooms} />
      <Celebrate />
      <Dine />
      <FindUs />
      <Enquiry />
    </>
  );
}
