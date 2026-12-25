import { hotel } from "@/content/site";

const link = "transition-colors hover:text-gold";
const [user, domain] = hotel.email.split("@");

export const tel = (phone: string) => `tel:${phone.replaceAll(" ", "")}`;
export const place = encodeURIComponent(hotel.address);
export const directions = `https://www.google.com/maps/dir/?api=1&destination=${place}`;

export const PhoneLinks = ({ className = "" }: { className?: string }) =>
  hotel.phones.map((p) => (
    <a key={p} href={tel(p)} className={`block w-fit ${link} ${className}`}>{p}</a>
  ));

// Both numbers on one line, each still its own link.
export const PhoneLine = ({ className = "" }: { className?: string }) => (
  <p className={`whitespace-nowrap ${className}`}>
    {hotel.phones.map((p, i) => (
      <span key={p}>
        {i > 0 && ", "}
        <a href={tel(p)} className={`inline-block py-2.5 ${link}`}>{p}</a>
      </span>
    ))}
  </p>
);

// The address may only break after the "@", so it fits narrow columns.
export const EmailLink = ({ className = "" }: { className?: string }) => (
  <a href={`mailto:${hotel.email}`} className={`block w-fit ${link} ${className}`}>
    {user}@<wbr />{domain}
  </a>
);
