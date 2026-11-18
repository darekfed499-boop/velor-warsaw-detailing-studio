import { describe, expect, it } from "vitest";

import { contactSchema } from "@/lib/contact-schema";

const valid = {
  name: "Jan Kowalski",
  email: "jan@example.com",
  phone: "+48 600 100 200",
  vehicle: "Porsche 911",
  message: "Proszę o wycenę korekty lakieru.",
  consent: true as const,
};

describe("contact form validation", () => {
  it("accepts a complete enquiry", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects an invalid email", () => {
    expect(contactSchema.safeParse({ ...valid, email: "jan@" }).success).toBe(false);
  });

  it("rejects a phone number with fewer than 9 digits", () => {
    expect(contactSchema.safeParse({ ...valid, phone: "600 100" }).success).toBe(false);
  });

  it("requires a vehicle", () => {
    expect(contactSchema.safeParse({ ...valid, vehicle: "" }).success).toBe(false);
  });

  it("requires a message of at least 10 characters", () => {
    expect(contactSchema.safeParse({ ...valid, message: "Krótko" }).success).toBe(false);
  });

  it("requires privacy consent", () => {
    expect(contactSchema.safeParse({ ...valid, consent: false }).success).toBe(false);
  });
});
