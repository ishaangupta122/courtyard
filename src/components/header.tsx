"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { hotel, nav } from "@/content/site";
import { SiteMenu, type MenuItem } from "./site-menu";

const onScroll = (notify: () => void) => {
  window.addEventListener("scroll", notify, { passive: true });
  return () => window.removeEventListener("scroll", notify);
};

// Hover and the current page: the label warms to gold and a small diamond, echoing the logo squares, settles under it.
function Links({ label, items, path }: { label: string; items: MenuItem[]; path: string }) {
  return (
    <nav aria-label={label} className="hidden gap-8 lg:flex">
      {items.map((item) => (
        <Link key={item.href} href={item.href} aria-current={path === item.href ? "page" : undefined} className="relative py-3 text-[0.95rem] tracking-wide transition-colors duration-500 ease-out after:absolute after:bottom-1 after:left-1/2 after:size-1 after:-translate-x-1/2 after:-translate-y-1 after:rotate-45 after:bg-gold after:opacity-0 after:transition after:duration-500 after:ease-out hover:text-gold hover:after:translate-y-0 hover:after:opacity-100 focus-visible:text-gold focus-visible:after:translate-y-0 focus-visible:after:opacity-100 aria-[current=page]:text-gold aria-[current=page]:after:translate-y-0 aria-[current=page]:after:opacity-100">
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

export function Header() {
  // Pages that open on a full photo.
  const path = usePathname();
  const overPhoto = path === "/";
  const scrolled = useSyncExternalStore(onScroll, () => window.scrollY > 40, () => false);
  const clear = overPhoto && !scrolled;
  // The router stays put when a link points at the page already open, so go to the top ourselves. Covers header, menu and footer.
  useEffect(() => {
    const top = (e: MouseEvent) => {
      const a = (e.target as Element).closest("a");
      if (!a || a.target || e.metaKey || e.ctrlKey || e.shiftKey || a.hash || a.search) return;
      if (a.origin !== window.location.origin || a.pathname !== window.location.pathname) return;
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" });
    };
    document.addEventListener("click", top);
    return () => document.removeEventListener("click", top);
  }, []);
  return (
    <header data-clear={clear || undefined} className={`top-0 z-40 w-full border-b transition-colors duration-300 ${overPhoto ? "fixed" : "sticky"} ${clear ? "h-24.25 border-transparent text-white lg:h-28.25" : "h-18.25 border-gold/25 bg-ink text-lime"}`}>
      {/* A faint shade at the very top keeps white words readable over a bright ceiling or sky. */}
      {clear && <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-40 bg-linear-to-b from-black/55 to-transparent" />}
      {/* The row keeps one height and slides up on the solid bar, so nothing animates layout. */}
      <div className={`wrap pointer-events-none grid h-24 grid-cols-[1fr_auto_1fr] items-center gap-4 transition-[translate] duration-300 *:pointer-events-auto lg:h-28 ${clear ? "" : "-translate-y-3 lg:-translate-y-5"}`}>
        <div className="flex items-center gap-8 justify-self-start">
          <SiteMenu items={nav} address={hotel.address} />
          <Links label="Main" items={nav.slice(0, 3)} path={path} />
        </div>
        {/* A plain anchor: the logo loads the home page afresh. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/" translate="no">
          {/* Over the photo the logo is flattened to the link colour; on the solid bar it keeps its own gold. */}
          <Image src="/brand/logo.png" alt={`${hotel.name}, ${hotel.city}`} width={722} height={354} preload className={`h-14 w-auto transition-[filter,scale] duration-300 lg:h-18 ${clear ? "brightness-0 invert" : "scale-[0.857] lg:scale-[0.778]"}`} />
        </a>
        <div className="flex items-center gap-8 justify-self-end">
          <Links label="More" items={nav.slice(3, 5)} path={path} />
          <Link href="/contact" aria-current={path === "/contact" ? "page" : undefined} className="inline-flex min-h-11 items-center border-b border-current px-3 text-[0.95rem] uppercase tracking-wide transition-colors hover:text-gold aria-[current=page]:text-gold lg:px-5">Enquire</Link>
        </div>
      </div>
    </header>
  );
}
