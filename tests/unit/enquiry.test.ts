import { describe, expect, it } from "vitest";
import { enquirySchema, toEnquiryRow } from "@/lib/validations/enquiry";

const validInput = {
  parentName: "Mary Wanjiku",
  phone: "0708255641",
  email: "",
  intendedLevel: "Grade 3" as const,
  preferredContactMethod: "Phone" as const,
  message: "I would like to enquire about admissions.",
  consentToContact: true as const,
};

describe("enquirySchema", () => {
  it("accepts a valid enquiry", () => {
    expect(enquirySchema.safeParse(validInput).success).toBe(true);
  });

  it("rejects a missing parent name", () => {
    const result = enquirySchema.safeParse({ ...validInput, parentName: "" });
    expect(result.success).toBe(false);
  });

  it("rejects an invalid phone number", () => {
    const result = enquirySchema.safeParse({ ...validInput, phone: "abc" });
    expect(result.success).toBe(false);
  });

  it("requires consent to be true", () => {
    const result = enquirySchema.safeParse({ ...validInput, consentToContact: false });
    expect(result.success).toBe(false);
  });

  it("rejects HTML in the message (stored XSS defence)", () => {
    const result = enquirySchema.safeParse({
      ...validInput,
      message: "<script>alert(1)</script>",
    });
    expect(result.success).toBe(false);
  });

  it("accepts a valid optional email", () => {
    expect(enquirySchema.safeParse({ ...validInput, email: "parent@example.com" }).success).toBe(true);
  });

  it("rejects a malformed optional email", () => {
    expect(enquirySchema.safeParse({ ...validInput, email: "not-an-email" }).success).toBe(false);
  });

  it("allows the honeypot field through validation so the action can discard it", () => {
    const result = enquirySchema.safeParse({ ...validInput, website: "spam.example" });
    expect(result.success).toBe(true);
  });
});

describe("toEnquiryRow", () => {
  it("maps empty optional strings to null and never stores the honeypot", () => {
    const row = toEnquiryRow(validInput);
    expect(row).toEqual({
      parent_name: "Mary Wanjiku",
      phone: "0708255641",
      email: null,
      intended_level: "Grade 3",
      preferred_contact_method: "Phone",
      message: "I would like to enquire about admissions.",
      consent_to_contact: true,
    });
    expect(row).not.toHaveProperty("website");
  });
});
