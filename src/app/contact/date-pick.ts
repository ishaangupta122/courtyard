export type Range = { from: string; to: string };

// The range after a day is picked. `field` is the date field that opened the calendar.
// With both dates set, a pick starts over, unless it was opened from "Check-out".
export function pickDate({ from, to }: Range, day: string, field?: string): Range {
  const restart = !from || day <= from || (to !== "" && field !== "to");
  return restart ? { from: day, to: "" } : { from, to: day };
}
