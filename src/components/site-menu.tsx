"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { EmailLink, PhoneLinks } from "@/components/contact-links";
import { SocialLinks } from "@/components/social-links";

export type MenuItem = { href: string; label: string };

// A native modal dialog: it traps focus, closes on Escape and returns focus to the button.
export function SiteMenu({ items, address }: { items: MenuItem[]; address: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const path = usePathname();
  const close = () => ref.current?.close();
  return (
    <>
      <button type="button" aria-label="Open menu" aria-haspopup="dialog" onClick={() => ref.current?.showModal()} className="group flex size-11 cursor-pointer items-center justify-start lg:hidden">
        {/* On hover the short line trades places: the bottom one stretches out as the middle one draws in. */}
        <span aria-hidden className="flex w-10 flex-col items-end gap-1.5">
          <span className="h-0.5 w-full bg-current" />
          <span className="h-0.5 w-full origin-right bg-current transition-[scale] duration-500 ease-out group-hover:scale-x-[0.72] group-focus-visible:scale-x-[0.72]" />
          <span className="h-0.5 w-full origin-right scale-x-[0.72] bg-current transition-[scale] duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100" />
        </span>
      </button>
      {/* A panel from the left; the page stays visible, dimmed, and a click on it closes the panel. */}
      <dialog ref={ref} aria-label="Menu" onClick={(e) => e.target === ref.current && close()} className="m-0 h-dvh max-h-none w-[20rem] max-w-[85vw] overscroll-contain -translate-x-full bg-ink p-0 text-lime transition-[translate,display,overlay] transition-discrete duration-500 ease-out backdrop:bg-black/60 open:translate-x-0 starting:open:-translate-x-full motion-reduce:transition-none">
        {/* One left edge: close, the pages, then the contacts as labelled rows. */}
        <div className="flex min-h-full flex-col px-8 pb-10">
          <div className="flex h-18 shrink-0 items-center">
            <button type="button" aria-label="Close menu" onClick={close} className="-ml-2.5 flex size-11 cursor-pointer items-center justify-center hover:text-gold">
              <svg aria-hidden viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 5l14 14M19 5L5 19" />
              </svg>
            </button>
          </div>

          <nav aria-label="All pages" className="mt-6">
            {items.map((item) => (
              <Link key={item.href} href={item.href} onClick={close} aria-current={path === item.href ? "page" : undefined} className="group flex w-fit items-center gap-3 py-2.5 text-xl font-light tracking-wide transition-colors duration-300 hover:text-gold focus-visible:text-gold aria-[current=page]:text-gold">
                {item.label}
                <span aria-hidden className="size-1 rotate-45 bg-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=page]:opacity-100" />
              </Link>
            ))}
          </nav>

          <dl className="mt-auto grid grid-cols-[4.5rem_1fr] items-baseline gap-x-4 gap-y-4 pt-10 text-sm leading-relaxed">
            <dt className="text-lime/50">Address</dt>
            <dd>{address}</dd>
            <dt className="text-lime/50">Phone</dt>
            <dd>
              <PhoneLinks />
            </dd>
            <dt className="text-lime/50">Email</dt>
            <dd>
              <EmailLink />
            </dd>
            <dt className="self-center text-lime/50">Follow</dt>
            <dd className="-ml-2.5">
              <SocialLinks />
            </dd>
          </dl>
        </div>
      </dialog>
    </>
  );
}
