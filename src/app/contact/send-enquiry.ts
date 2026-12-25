"use server";

import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { hotel } from "@/content/site";
import { readEnquiry } from "./enquiry";
import { enquiryEmail } from "./enquiry-email";

// Emails one enquiry to the hotel through Resend. True means Resend accepted it.
// shortcut: no rate limit, only a trap field. Add one if spam uses up Resend's daily quota.
export async function sendEnquiry(data: FormData) {
  // A field people never see. A bot that fills it is told it worked.
  if (data.get("referral_code")) return true;
  const mail = readEnquiry(data);
  const key = process.env.RESEND_API_KEY;
  if (!mail || !key) {
    console.error(mail ? "Enquiry not sent: RESEND_API_KEY is not set." : "Enquiry not sent: invalid fields.");
    return false;
  }
  const { details, ...message } = mail;
  try {
    const logo = await readFile(join(process.cwd(), "public/brand/logo.png"), "base64");
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        // Resend's test sender until the hotel's domain is verified.
        from: process.env.ENQUIRY_FROM || "Website enquiries <onboarding@resend.dev>",
        to: process.env.ENQUIRY_TO || hotel.email,
        ...message,
        html: enquiryEmail(details),
        attachments: [{ filename: "logo.png", content: logo, content_id: "logo" }],
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) console.error("Enquiry not sent:", res.status, await res.text());
    return res.ok;
  } catch (error) {
    console.error("Enquiry not sent:", error);
    return false;
  }
}
