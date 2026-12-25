import { siteUrl } from "@/content/seo";

// The enquiry as the hotel reads it. Email apps need tables and inline styles.
type Details = { type: string; name: string; phone: string; from: string; to: string; date: string; message: string };

// Email apps drop web fonts, so use one every device has.
const sans = "Helvetica, Arial, sans-serif";

// Everything a visitor typed is shown as text, never read as HTML.
const safe = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const day = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const time = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" });

// An empty field says so, and a date that does not exist is shown as typed.
const empty = '<span style="color:#5d7266">Not given</span>';
const show = (d: string) => (!d ? empty : Number.isNaN(Date.parse(d)) ? safe(d) : day.format(new Date(d)));

// Takes HTML: escape anything a visitor typed before passing it in.
const cell = (label: string, html: string, span = 2) =>
  `<td colspan="${span}" width="${span * 50}%" valign="top" style="padding:0 0 26px;color:#1f3d2f;word-break:break-word"><div style="margin-bottom:6px;font:14px/1.4 ${sans};color:#5d7266">${label}</div><div style="font:22px/1.4 ${sans}">${html}</div></td>`;

// The logo is attached to the message as "logo", so it shows without a public address.
export const enquiryEmail = (d: Details) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
</head>
<body style="margin:0;padding:0;background:#dfe1dd">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#dfe1dd"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:440px;background:#f5f6f4;text-align:left">
<tr><td align="center" bgcolor="#100e0b" style="background:#100e0b;padding:28px 32px"><img src="cid:logo" width="120" alt="The Courtyard by RSG" style="display:block;width:120px;height:auto;border:0;color:#dcae5f"></td></tr>
<tr><td style="padding:36px 32px 32px">
<div style="font:15px/1.5 ${sans};color:#5d7266">${d.type} enquiry</div>
<h1 style="margin:8px 0 0;font:400 30px/1.25 ${sans};color:#1f3d2f;word-break:break-word">${safe(d.name)}</h1>
<div style="margin:8px 0 32px;font:14px/1.5 ${sans};color:#5d7266">${time.format(new Date())}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">
<tr>${cell("Phone", safe(d.phone))}</tr>
<tr>${d.type === "Stay" ? cell("Check-in", show(d.from), 1) + cell("Check-out", show(d.to), 1) : cell("Date", show(d.date))}</tr>
<tr>${cell("Message", d.message ? safe(d.message).replaceAll("\n", "<br>") : empty)}</tr>
</table>
<a href="tel:${d.phone.replace(/[^+\d]/g, "")}" style="display:block;margin-top:10px;padding:14px;border-radius:6px;background:#100e0b;color:#f5f6f4;font:16px/1.5 ${sans};text-align:center;text-decoration:none">Call ${safe(d.name.split(" ")[0])}</a>
</td></tr>
<tr><td align="center" style="border-top:1px solid #dfe1dd;padding:18px 32px;font:13px/1.5 ${sans};color:#5d7266">Sent from <a href="${siteUrl}" style="color:#5d7266">${new URL(siteUrl).host}</a></td></tr>
</table>
</td></tr></table>
</body>
</html>`;
