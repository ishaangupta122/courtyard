"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { pickDate, type Range } from "./date-pick";

// Closes a pop-up on Escape, or when a click or focus lands outside it.
// Set `openerRef` to the trigger: Escape hands focus back to it.
function useDismiss(open: boolean, close: () => void) {
  const box = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const away = (e: Event) => !box.current?.contains(e.target as Node) && close();
    // On the document: a clicked button does not take focus in every browser.
    const esc = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      openerRef.current?.focus();
      close();
    };
    document.addEventListener("keydown", esc);
    document.addEventListener("pointerdown", away);
    document.addEventListener("focusin", away);
    return () => {
      document.removeEventListener("keydown", esc);
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("focusin", away);
    };
  }, [open, close]);
  return { box, openerRef };
}

const iso = (d: Date) => d.toLocaleDateString("en-CA");
const show = (s: string) => new Date(`${s}T00:00`).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });

function Month({ first, range, today, pick }: { first: Date; range: Range; today: string; pick: (d: string) => void }) {
  const year = first.getFullYear();
  const month = first.getMonth();
  const days = new Date(year, month + 1, 0).getDate();
  // Weeks start on Monday.
  const blanks = (first.getDay() + 6) % 7;
  return (
    <div>
      <p className="text-center font-display text-xl font-light">{first.toLocaleDateString("en-IN", { month: "long", year: "numeric" })}</p>
      <div className="mt-4 grid grid-cols-7 gap-y-1 text-center">
        {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
          <span key={d} aria-hidden className="text-xs text-lime/55">
            {d}
          </span>
        ))}
        {Array.from({ length: blanks }, (_, i) => (
          <span key={i} />
        ))}
        {Array.from({ length: days }, (_, i) => {
          const day = iso(new Date(year, month, i + 1));
          const end = day === range.from || day === range.to;
          const inside = range.to && day > range.from && day < range.to;
          return (
            <span key={day} className={`${inside ? "bg-lime/10" : ""} ${range.to && day === range.from ? "rounded-l-full bg-lime/10" : ""} ${day === range.to ? "rounded-r-full bg-lime/10" : ""}`}>
              <button type="button" disabled={day < today} aria-pressed={end} aria-label={show(day)} onClick={() => pick(day)} className="mx-auto flex size-9 cursor-pointer items-center justify-center rounded-full text-sm tabular-nums transition-colors hover:bg-lime/20 disabled:cursor-default disabled:text-lime/25 disabled:hover:bg-transparent aria-pressed:bg-gold aria-pressed:text-ink">
                {i + 1}
              </button>
            </span>
          );
        })}
      </div>
    </div>
  );
}

// One calendar for both dates: the first click is arrival, the second departure.
// `single` asks for one day only, kept in `range.from`.
export function DateRange({ range, onChange, single }: { range: Range; onChange: (r: Range) => void; single?: boolean }) {
  const [open, setOpen] = useState(false);
  const [offset, setOffset] = useState(0);
  const { box, openerRef } = useDismiss(open, useCallback(() => setOpen(false), []));

  const pop = useRef<HTMLDivElement>(null);
  // Focus moves into the calendar when it opens; it scrolls into view as it opens and grows.
  useEffect(() => {
    if (open) pop.current?.focus({ preventScroll: true });
  }, [open]);
  useEffect(() => {
    if (open) pop.current?.scrollIntoView({ block: "nearest" });
  }, [open, range.from]);

  const pick = (day: string) => {
    if (single) onChange({ from: day, to: "" });
    else {
      const next = pickDate(range, day, openerRef.current?.dataset.date);
      onChange(next);
      // Stay open until the departure is chosen.
      if (!next.to) return;
    }
    openerRef.current?.focus();
    setOpen(false);
  };
  const month = (n: number) => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth() + offset + n, 1);
  };
  const trigger = (key: keyof Range, label: string, value: string) => (
    <button type="button" data-date={key} aria-expanded={open} onClick={(e) => { openerRef.current = e.currentTarget; setOpen(true); }} className={`block cursor-pointer ${single ? "col-span-2" : ""} rounded-md border bg-white px-4 pb-1.5 pt-2 text-left text-xs text-green/70 transition-colors hover:border-green/40 focus-visible:border-green ${open ? "border-green" : "border-green/15"}`}>
      {label}
      <span className={`flex h-7 items-center justify-between text-base ${value ? "text-green" : "text-green/60"}`}>
        {value ? show(value) : "Add date"}
        <svg aria-hidden viewBox="0 0 24 24" className="size-5 text-ink" fill="none" stroke="currentColor" strokeWidth="1.25">
          <path d="M4 6h16v14H4zM4 10h16M8 3v5M16 3v5" />
        </svg>
      </span>
    </button>
  );
  const arrow = "flex size-9 cursor-pointer items-center justify-center text-xl transition-colors hover:text-gold disabled:invisible";
  return (
    <div ref={box} className="relative col-span-2 grid grid-cols-2 gap-2">
      <input type="hidden" name={single ? "date" : "check-in"} value={range.from} />
      {!single && <input type="hidden" name="check-out" value={range.to} />}
      {trigger("from", single ? "Date (optional)" : "Check-in", range.from)}
      {!single && trigger("to", "Check-out", range.to)}
      {open && (
        <div ref={pop} tabIndex={-1} role="dialog" aria-label="Choose your dates" className={`absolute inset-x-0 ${single ? "max-w-sm" : ""} top-full z-20 mt-2 rounded-md bg-ink p-6 text-lime shadow-2xl`}>
          <div className="absolute inset-x-4 top-5 flex justify-between">
            <button type="button" aria-label="Previous month" disabled={offset === 0} onClick={() => setOffset(offset - 1)} className={arrow}>
              ‹
            </button>
            <button type="button" aria-label="Next month" onClick={() => setOffset(offset + 1)} className={arrow}>
              ›
            </button>
          </div>
          <div className={`grid gap-10 ${single ? "" : "md:grid-cols-2 max-md:[&>div:nth-child(2)]:hidden"}`}>
            {(single ? [0] : [0, 1]).map((n) => (
              <Month key={n} first={month(n)} range={range} today={iso(new Date())} pick={pick} />
            ))}
          </div>
          {range.from && (
            <button type="button" onClick={() => { onChange({ from: "", to: "" }); openerRef.current?.focus(); }} className="mx-auto mt-4 flex min-h-11 cursor-pointer items-center px-4 text-sm underline underline-offset-4">
              Clear {single ? "date" : "dates"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
