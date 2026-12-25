"use client";

import Link from "next/link";
import { useId, useState, useSyncExternalStore } from "react";
import { tel } from "@/components/contact-links";
import { useParam } from "@/components/use-param";
import { hotel } from "@/content/site";
import type { Range } from "./date-pick";
import { DateRange } from "./date-range";
import { sendEnquiry } from "./send-enquiry";
import { fieldErrors, type Errors } from "./enquiry";

const phone = hotel.phones[0];

type Sent = { name: string; phone: string };

// Takes the form's place once the hotel has the enquiry. It takes focus, so it is read out and scrolled to.
function SentPanel({ sent, onAgain }: { sent: Sent; onAgain: () => void }) {
  return (
    <div className="rounded-md bg-green px-6 py-14 text-center text-lime md:py-16">
      {/* A concierge bell, drawn in one fine gold line. */}
      <svg aria-hidden viewBox="0 0 64 48" className="mx-auto h-16 w-auto text-gold" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 37a22 22 0 0 1 44 0zM4 37h56M8 43h48M32 15v-5M27 9.5h10M17 33a15 15 0 0 1 10-11" />
      </svg>
      <h2 ref={(el) => el?.focus()} tabIndex={-1} className="mt-7 wrap-break-word font-display text-4xl font-light outline-none">
        Thank you, {sent.name.split(" ")[0]}
      </h2>
      <p className="mt-3 text-balance text-lg text-lime/80">
        We will call you on <span className="whitespace-nowrap text-lime">{sent.phone}</span>.
      </p>
      <button type="button" onClick={onAgain} className="mt-8 h-12 cursor-pointer rounded-full border border-lime/40 px-7 transition-colors hover:bg-lime hover:text-ink">
        Send another enquiry
      </button>
    </div>
  );
}

function FailedNote() {
  const link = "inline-flex min-h-11 items-center underline underline-offset-4 transition-colors hover:text-terracotta";
  return (
    <div role="alert" className="mt-2 rounded-md bg-terracotta/8 px-4 pb-1 pt-4">
      {/* Only the heading sits beside the icon, so the link below starts at the box's own edge. */}
      <p className="flex items-center gap-2">
        <svg aria-hidden viewBox="0 0 24 24" className="size-5 shrink-0 text-terracotta" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <circle cx="12" cy="12" r="9.25" />
          <path d="M12 7.5v5.5M12 16.5h.01" />
        </svg>
        We couldn’t send your enquiry
      </p>
      <a href={tel(phone)} className={`text-sm ${link}`}>Call {phone}</a>
    </div>
  );
}

// One field: a small label over the value, in a white box, rounded as the photograph is.
const input = "block w-full bg-transparent text-base text-green outline-none placeholder:text-green/60";
function Field({ label, wide, required, error, errorId, children }: { label: string; wide?: boolean; required?: boolean; error?: string; errorId?: string; children: React.ReactNode }) {
  return (
    <div className={wide ? "col-span-2" : ""}>
      <label className={`block rounded-md border bg-white px-4 pb-1.5 pt-2 text-xs text-green/70 transition-colors ${error ? "border-terracotta" : "border-green/15 focus-within:border-green"}`}>
        {label}
        {required && <span aria-hidden className="text-terracotta"> *</span>}
        {children}
      </label>
      {error && <p id={errorId} className="mt-1.5 px-1 text-xs text-terracotta">{error}</p>}
    </div>
  );
}

const types = ["Stay", "Celebration", "Dining"] as const;

// An example of what to write, for each kind of enquiry.
const hints = { Stay: "For example, two rooms for 4 people…", Celebration: "For example, a wedding for about 200 guests…", Dining: "For example, a table for 4 at 8 pm…" };

type Status = "idle" | "sending" | "sent" | "failed";

export function EnquiryForm({ rooms }: { rooms: string[] }) {
  const id = useId();
  // Until the script is running, a tap on Send would reload the page with the details in the address.
  const ready = useSyncExternalStore(() => () => {}, () => true, () => false);
  const [range, setRange] = useState<Range>({ from: "", to: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<Sent>({ name: "", phone: "" });
  // Kept in the address, so a link can open the form already set.
  const [asked] = useParam("room", ["", ...rooms], "");
  const [type, setType] = useParam("type", types, "Stay");
  const [day, setDay] = useState<Range>({ from: "", to: "" });
  const [typed, setTyped] = useState<string | null>(null);
  // Until the visitor types, a room's "Enquire" link fills the message in.
  const message = typed ?? (type === "Stay" && asked ? `I am interested in the ${asked}.` : "");
  const sending = status === "sending";
  // A change makes an earlier failure out of date.
  const edited = () => setStatus("idle");

  if (status === "sent")
    return (
      <SentPanel
        sent={sent}
        onAgain={() => {
          setTyped("");
          setRange({ from: "", to: "" });
          setDay({ from: "", to: "" });
          setStatus("idle");
        }}
      />
    );

  return (
    <form
      noValidate
      // Not `action`: React would empty the form even when sending fails.
      onSubmit={async (e) => {
        e.preventDefault();
        if (sending) return;
        const form = e.currentTarget;
        const data = new FormData(form);
        data.set("type", type);
        const get = (name: string) => String(data.get(name) ?? "").trim();
        const found = fieldErrors(get("name"), get("phone"));
        setErrors(found);
        const first = Object.keys(found)[0];
        if (first) return (form.elements.namedItem(first) as HTMLInputElement).focus();
        setStatus("sending");
        const ok = await sendEnquiry(data).catch(() => false);
        if (ok) setSent({ name: get("name"), phone: get("phone") });
        setStatus(ok ? "sent" : "failed");
      }}
      onChange={(e) => {
        const name = (e.target as Element).getAttribute("name") ?? "";
        setErrors((now) => ({ ...now, [name]: undefined }));
        edited();
      }}
    >
      <fieldset disabled={sending} className="transition-opacity disabled:opacity-60">
        {/* Heading first; the kind of enquiry is a plain choice on the same baseline. */}
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h2 className="font-display text-2xl font-light">Send an enquiry</h2>
          <fieldset className="flex gap-4 sm:gap-6">
            <legend className="sr-only">Enquiry for</legend>
            {types.map((t) => (
              <label key={t} className="flex min-h-11 cursor-pointer items-center gap-2 text-green/70 has-checked:text-green">
                <input type="radio" name="type" value={t} checked={t === type} onChange={() => setType(t)} className="size-4 accent-green" />
                {t}
              </label>
            ))}
          </fieldset>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {type === "Stay" ? (
            <DateRange range={range} onChange={(r) => { setRange(r); edited(); }} />
          ) : (
            <DateRange single range={day} onChange={(r) => { setDay(r); edited(); }} />
          )}
          <Field label="Name" required error={errors.name} errorId={`${id}name`}>
            <input name="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? `${id}name` : undefined} autoComplete="name" required maxLength={100} placeholder="Your full name…" className={`${input} h-7`} />
          </Field>
          <Field label="Phone" required error={errors.phone} errorId={`${id}phone`}>
            <input type="tel" name="phone" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? `${id}phone` : undefined} autoComplete="tel" required placeholder="10-digit number…" className={`${input} h-7`} />
          </Field>
          <Field label="Message (optional)" wide>
            <textarea name="message" rows={4} maxLength={2000} value={message} onChange={(e) => setTyped(e.target.value)} placeholder={hints[type]} className={`${input} mt-1 resize-none`} />
          </Field>
        </div>
        {/* Traps bots; people never see or reach it. */}
        <input name="referral_code" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
        {status === "failed" && <FailedNote />}
        {/* The promise sits above the button, so the form's last edge is the button's, level with the photograph. */}
        <p className="mt-2 text-sm text-green/70">
          We use your details only to reply.{" "}
          <Link href="/privacy" className="underline underline-offset-4 transition-colors hover:text-terracotta">Privacy</Link>
        </p>
        <button type="submit" disabled={!ready} className="mt-2 flex h-13 w-full cursor-pointer items-center justify-center gap-3 rounded-md bg-ink tracking-wide text-lime transition-opacity hover:opacity-85 disabled:cursor-wait">
          {sending && <span aria-hidden className="size-4 animate-spin rounded-full border-2 border-lime/30 border-t-lime motion-reduce:animate-none" />}
          {sending ? "Sending your enquiry…" : status === "failed" ? "Try again" : "Send enquiry"}
        </button>
      </fieldset>
      <p role="status" className="sr-only">{sending ? "Sending your enquiry" : ""}</p>
    </form>
  );
}
