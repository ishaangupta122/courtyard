import assert from "node:assert/strict";
import { test } from "node:test";
import { pickDate } from "./date-pick.ts";

const both = { from: "2027-01-05", to: "2027-01-08" };

test("first pick is arrival, the next is departure", () => {
  assert.deepEqual(pickDate({ from: "", to: "" }, "2027-01-05", "from"), { from: "2027-01-05", to: "" });
  assert.deepEqual(pickDate({ from: "2027-01-05", to: "" }, "2027-01-08", "from"), { from: "2027-01-05", to: "2027-01-08" });
});

test("Check-out changes only the departure", () => {
  assert.deepEqual(pickDate(both, "2027-01-10", "to"), { from: "2027-01-05", to: "2027-01-10" });
});

test("Check-in, or a day not after arrival, starts over", () => {
  assert.deepEqual(pickDate(both, "2027-01-10", "from"), { from: "2027-01-10", to: "" });
  assert.deepEqual(pickDate(both, "2027-01-02", "to"), { from: "2027-01-02", to: "" });
  assert.deepEqual(pickDate(both, "2027-01-05", "to"), { from: "2027-01-05", to: "" });
});
