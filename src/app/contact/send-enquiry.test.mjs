import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { registerHooks } from "node:module";
import { test } from "node:test";

// Node does not read "@/" or extensionless imports, which the app's own files use.
registerHooks({
  resolve(specifier, context, next) {
    const base = specifier.startsWith("@/") ? new URL(`../../${specifier.slice(2)}`, import.meta.url) : specifier.startsWith(".") ? new URL(specifier, context.parentURL) : null;
    const file = base && new URL(`${base.href}.ts`);
    return file && existsSync(file) ? next(file.href, context) : next(specifier, context);
  },
});
const { sendEnquiry } = await import("./send-enquiry.ts");

test("a refusal or a dropped connection is never reported as sent", async (t) => {
  process.env.RESEND_API_KEY = "test";
  t.mock.method(console, "error", () => {});
  const data = new FormData();
  for (const [k, v] of Object.entries({ type: "Dining", name: "Asha Rao", phone: "9692900002" })) data.set(k, v);
  const send = t.mock.method(globalThis, "fetch", async () => new Response("no", { status: 403 }));
  assert.equal(await sendEnquiry(data), false);
  send.mock.mockImplementation(async () => Promise.reject(new Error("offline")));
  assert.equal(await sendEnquiry(data), false);
  send.mock.mockImplementation(async () => new Response("{}"));
  assert.equal(await sendEnquiry(data), true);

  data.set("message", "<b>Hi</b>\nThere");
  await sendEnquiry(data);
  const sent = JSON.parse(send.mock.calls.at(-1).arguments[1].body);
  assert.match(sent.html, /&#60;b&#62;Hi&#60;\/b&#62;<br>There/);
  assert.equal(sent.attachments[0].content_id, "logo");
  assert.match(sent.html, /Not given/);
  assert.match(sent.html, /href="http[^"]+"/);
});
