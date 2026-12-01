import { z } from "zod";
import {
  imageMimeTypes,
  MAX_IMAGE_BYTES,
  optionalPlainText,
  plainText,
  slug,
} from "./common";

export const contentStatusSchema = z.enum(["draft", "published"]);

export const newsSchema = z.object({
  title: plainText("Title", 200),
  slug,
  excerpt: plainText("Excerpt", 300),
  body: plainText("Body", 20000),
  status: contentStatusSchema,
});

export const eventSchema = z.object({
  title: plainText("Title", 200),
  slug,
  description: plainText("Description", 2000),
  eventDate: z.union([
    z.literal(""),
    z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD"),
  ]),
  status: contentStatusSchema,
});

export const galleryMetadataSchema = z.object({
  altText: plainText("Alt text", 200).refine(
    (value) => value.length >= 5,
    "Describe the photograph in at least 5 characters",
  ),
  caption: optionalPlainText(300),
  sortOrder: z.number().int().min(0).max(9999).default(0),
});

export const galleryUploadSchema = galleryMetadataSchema.extend({
  categoryId: z.uuid("Invalid gallery category"),
});

export const imageFileSchema = z.object({
  mimeType: z.enum(imageMimeTypes, { error: "Only JPEG, PNG and WebP images are allowed" }),
  size: z.number().int().positive().max(MAX_IMAGE_BYTES, "Images must be 5 MB or smaller"),
});

export const facilitySchema = z.object({
  title: plainText("Title", 150),
  description: plainText("Description", 1000),
  iconKey: z.enum(["tv", "cctv", "health", "counselling"]),
  sortOrder: z.number().int().min(0).max(999),
  isPublished: z.boolean(),
});

export const academicLevelSchema = z.object({
  name: plainText("Name", 150),
  description: plainText("Description", 2000),
  sortOrder: z.number().int().min(0).max(999),
  isPublished: z.boolean(),
});

export const enquiryStatusSchema = z.enum(["new", "contacted", "follow_up", "closed"]);

export const settingsKeys = [
  "contact_phones",
  "contact_email",
  "school_location",
  "school_motto",
  "school_slogan",
  "announcement",
] as const;

export const settingsSchema = z.object({
  key: z.enum(settingsKeys),
  value: z.union([
    z
      .string()
      .trim()
      .max(500, "Value must be 500 characters or fewer")
      .refine((value) => !/<[^>]*>/.test(value), "HTML is not allowed"),
    z
      .array(z.string().max(200))
      .max(10)
      .refine((values) => values.every((value) => !/<[^>]*>/.test(value)), "HTML is not allowed"),
  ]),
});

const lines = z
  .string()
  .max(4000, "Too much text")
  .refine((value) => !/<[^>]*>/.test(value), "HTML is not allowed")
  .transform((value) =>
    value
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean)
      .slice(0, 30),
  );

export const academicLevelDetailSchema = z.object({
  id: z.uuid(),
  name: plainText("Name", 150),
  gradesLabel: z.string().trim().max(60).refine((v) => !/<[^>]*>/.test(v), "HTML is not allowed"),
  description: plainText("Description", 2000),
  objectives: lines,
  activities: lines,
  approach: z
    .string()
    .trim()
    .max(2000)
    .refine((value) => !/<[^>]*>/.test(value), "HTML is not allowed"),
  learningAreas: lines,
  officialReference: z
    .string()
    .trim()
    .max(500)
    .refine((value) => !/<[^>]*>/.test(value), "HTML is not allowed"),
  reviewDate: z.union([z.literal(""), z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD")]),
  imagePath: z
    .string()
    .trim()
    .max(300)
    .refine((value) => value === "" || /^academics\/[a-zA-Z0-9-]{20,64}\.(jpg|png|webp)$/.test(value), "Invalid academic image path"),
  sortOrder: z.number().int().min(0).max(999),
  isPublished: z.boolean(),
});

export const academicProgrammeSchema = z.object({
  slug: z.enum(["computer-studies", "german-language"]),
  title: plainText("Title", 150),
  description: plainText("Description", 5000),
  objectives: lines,
  activities: lines,
  approach: z
    .string()
    .trim()
    .max(2000)
    .refine((value) => !/<[^>]*>/.test(value), "HTML is not allowed"),
  officialStatus: z
    .string()
    .trim()
    .max(1000)
    .refine((value) => !/<[^>]*>/.test(value), "HTML is not allowed"),
  imagePath: z
    .string()
    .trim()
    .max(300)
    .refine((value) => value === "" || /^academics\/[a-zA-Z0-9-]{20,64}\.(jpg|png|webp)$/.test(value), "Invalid academic image path"),
  sortOrder: z.number().int().min(0).max(999),
  isPublished: z.boolean(),
});

export type NewsInput = z.infer<typeof newsSchema>;
export type EventInput = z.infer<typeof eventSchema>;
export type GalleryUploadInput = z.infer<typeof galleryUploadSchema>;
