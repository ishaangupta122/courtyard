import { seo } from "@/content/seo";
import { hotel } from "@/content/site";

export const metadata = seo(
  "/privacy",
  "Privacy | The Courtyard by RSG",
  "How The Courtyard by RSG, Patiala, handles the details you share when you send an enquiry.",
);

// DRAFT: the hotel must confirm the bracketed details, and a lawyer should read it before launch.
const sections: [string, string[]][] = [
  ["What we collect", [
    "When you send an enquiry, we ask for your name and phone number. You can also add your dates and a message.",
    "Our hosting provider keeps routine technical records, such as your IP address and browser, to keep the site running and secure.",
  ]],
  ["How we use it", [
    "We use your details to reply to your enquiry and to arrange your stay, celebration or table. We do not sell them or use them for marketing unless you ask us to.",
  ]],
  ["Who else sees it", [
    "Only our team and the services that run this website and deliver your enquiry to us, including Resend, which sends it to us by email. We share details with others only when the law requires it.",
  ]],
  ["Cookies and other services", [
    "We do not use advertising or tracking cookies of our own.",
    "The maps on this site come from Google, which may set its own cookies. The video and our WhatsApp and social media links also connect you to other companies, under their own privacy policies.",
  ]],
  ["How long we keep it", ["We keep enquiry details only as long as we need them to reply and arrange your visit, then delete them unless the law asks us to keep them longer."]],
  ["Your choices", [`You can ask to see, correct or delete the details you gave us, or withdraw your consent. Write to ${hotel.email} and we will reply.`]],
];

export default function Privacy() {
  return (
    <div className="wrap py-16 md:py-24">
      <div className="mx-auto max-w-2xl">
        <h1 className="font-display text-[2.75rem] font-light leading-tight">Privacy</h1>
        <p className="mt-4 text-lg leading-8">How {hotel.name} handles the details you share with us.</p>
        {sections.map(([heading, paragraphs]) => (
          <section key={heading} className="mt-10">
            <h2 className="font-display text-2xl font-light">{heading}</h2>
            {paragraphs.map((p) => (
              <p key={p} className="mt-3 text-lg leading-8 text-green/85">{p}</p>
            ))}
          </section>
        ))}
        <address className="mt-10 text-lg not-italic leading-8 text-green/85">{hotel.address}</address>
      </div>
    </div>
  );
}
