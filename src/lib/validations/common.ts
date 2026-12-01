import { z } from "zod";

/** CMS text is plain text only. Never accept or store HTML. */
export const plainText = (label: string, max = 5000) =>
  z
    .string()
    .trim()
    .min(1, `${label} is required`)
    .max(max, `${label} must be ${max} characters or fewer`)
    .refine((value) => !/<[^>]*>/.test(value), `${label} cannot contain HTML`);

export const optionalPlainText = (max = 2000) =>
  z
    .string()
    .trim()
    .max(max, `Must be ${max} characters or fewer`)
    .refine((value) => !/<[^>]*>/.test(value), "HTML is not allowed")
    .optional()
    .or(z.literal(""));

export const slug = z
  .string()
  .trim()
  .toLowerCase()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens")
  .max(120);

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
}

export const imageMimeTypes = [
  "image/jpeg",
  "image/png",
  "image/webp",
] as const;

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

/** Generate an opaque, collision-resistant storage name. User input is not used. */
export function safeImageFilename(mimeType: string): string {
  const extension =
    mimeType === "image/png" ? "png" : mimeType === "image/webp" ? "webp" : "jpg";
  const random = globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;
  return `${random}.${extension}`;
}

const allowedStorageFolders = [
  "branding",
  "campus",
  "learners",
  "classrooms",
  "teachers",
  "sports-events",
  "news",
  "academics",
] as const;

/** Reject any unexpected storage path before generating a public URL. */
export function isSafeStoragePath(path: string): boolean {
  const [folder, filename, ...rest] = path.split("/");
  if (rest.length > 0 || !folder || !filename) return false;
  if (!allowedStorageFolders.includes(folder as (typeof allowedStorageFolders)[number])) {
    return false;
  }
  return /^[a-zA-Z0-9-]{20,64}\.(jpg|png|webp)$/.test(filename);
}
