export type Errors = { name?: string; phone?: string };

// What the visitor has to put right, in words for them. Used by the form and by the server.
export function fieldErrors(name: string, phone: string): Errors {
  const errors: Errors = {};
  if (!name.trim()) errors.name = "Enter your name.";
  else if (name.trim().length > 100) errors.name = "Use a shorter name.";
  if (!/^\+?([ -]*[0-9]){10,13}[ -]*$/.test(phone.replace(/[().]/g, " ").trim())) errors.phone = "Enter at least 10 digits.";
  return errors;
}

// The form is checked again here, because anyone can send the server any values.
export function readEnquiry(data: FormData) {
  const get = (name: string) => String(data.get(name) ?? "").trim();
  const type = get("type");
  const name = get("name").replace(/\s+/g, " ");
  const phone = get("phone");
  // A form sends each line break as two characters; the box counted one.
  const message = get("message").replace(/\r\n/g, "\n");
  const [from, to, date] = ["check-in", "check-out", "date"].map(get);
  const valid =
    ["Stay", "Celebration", "Dining"].includes(type) &&
    Object.keys(fieldErrors(name, phone)).length === 0 &&
    message.length <= 2000 &&
    [from, to, date].every((d) => d === "" || /^\d{4}-\d{2}-\d{2}$/.test(d));
  if (!valid) return null;
  const lines = [`Enquiry for: ${type}`, `Name: ${name}`, `Phone: ${phone}`];
  if (type === "Stay") lines.push(`Check-in: ${from || "not given"}`, `Check-out: ${to || "not given"}`);
  else lines.push(`Date: ${date || "not given"}`);
  lines.push(`Message: ${message || "none"}`);
  return { subject: `${type} enquiry from ${name}`, text: lines.join("\n"), details: { type, name, phone, from, to, date, message } };
}
