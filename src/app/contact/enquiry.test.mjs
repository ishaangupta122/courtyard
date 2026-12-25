import assert from "node:assert/strict";
import { test } from "node:test";
import { readEnquiry } from "./enquiry.ts";

const form = (changes = {}) => {
  const data = new FormData();
  const fields = { type: "Stay", name: "Asha Rao", phone: "96929-00002", "check-in": "2027-01-05", "check-out": "2027-01-08", ...changes };
  for (const [k, v] of Object.entries(fields)) data.set(k, v);
  return data;
};

test("a full enquiry becomes an email", () => {
  const mail = readEnquiry(form());
  assert.equal(mail.subject, "Stay enquiry from Asha Rao");
  assert.match(mail.text, /Check-in: 2027-01-05\nCheck-out: 2027-01-08/);
});

test("bad values are refused", () => {
  for (const changes of [{ name: "  " }, { phone: "12345" }, { type: "Other" }, { "check-in": "soon" }, { message: "x".repeat(2001) }])
    assert.equal(readEnquiry(form(changes)), null);
});

test("a name cannot add lines to the subject", () => {
  assert.equal(readEnquiry(form({ name: "Asha\r\nRao" })).subject, "Stay enquiry from Asha Rao");
});

test("line breaks count once, and a phone may have brackets", () => {
  const message = `${"a".repeat(999)}${"\r\n".repeat(5)}${"a".repeat(996)}`;
  assert.ok(readEnquiry(form({ message, phone: "(969) 290-0002" })));
});
