import { z } from "zod";

export const intendedLevels = [
  "Playgroup",
  "PP1",
  "PP2",
  "Grade 1",
  "Grade 2",
  "Grade 3",
  "Grade 4",
  "Grade 5",
  "Grade 6",
  "Grade 7",
  "Grade 8",
  "Grade 9",
  "Not sure",
] as const;

export const contactMethods = ["Phone", "Email", "Either"] as const;

export const enquirySchema = z.object({
  parentName: z
    .string()
    .trim()
    .min(2, "Enter the parent or guardian's name")
    .max(120, "Name must be 120 characters or fewer"),
  phone: z
    .string()
    .trim()
    .min(1, "Phone number is required")
    .max(30, "Phone number is too long")
    .refine(
      (value) => /^\+?[0-9][0-9\s()-]{7,28}$/.test(value),
      "Enter a valid phone number",
    )
    .refine(
      (value) => {
        const digits = value.replace(/\D/g, "");
        return digits.length >= 9 && digits.length <= 15;
      },
      "Enter a valid phone number",
    ),
  email: z.union([z.literal(""), z.email("Enter a valid email address")]),
  intendedLevel: z.enum(intendedLevels, {
    error: "Select the intended level",
  }),
  preferredContactMethod: z.union([z.literal(""), z.enum(contactMethods)]),
  message: z
    .string()
    .trim()
    .max(2000, "Message must be 2000 characters or fewer")
    .refine((value) => !/<[^>]*>/.test(value), "HTML is not allowed"),
  consentToContact: z.literal(true, {
    error: "Please agree to be contacted about your enquiry",
  }),
  // Honeypot: real users leave this hidden field empty; bots often fill it.
  website: z.string().max(200).optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

/** Maps validated form input to the exact database column shape. */
export function toEnquiryRow(input: EnquiryInput) {
  return {
    parent_name: input.parentName,
    phone: input.phone.trim(),
    email: input.email === "" ? null : input.email,
    intended_level: input.intendedLevel,
    preferred_contact_method:
      input.preferredContactMethod === "" ? null : input.preferredContactMethod,
    message: input.message === "" ? null : input.message,
    consent_to_contact: true,
  };
}
