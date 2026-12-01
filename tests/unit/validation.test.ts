import { describe, expect, it } from "vitest";
import {
  imageMimeTypes,
  isSafeStoragePath,
  MAX_IMAGE_BYTES,
  safeImageFilename,
  slugify,
} from "@/lib/validations/common";
import {
  galleryMetadataSchema,
  imageFileSchema,
  settingsSchema,
} from "@/lib/validations/content";

describe("common validation helpers", () => {
  it("slugifies titles", () => {
    expect(slugify("Hello, Glorious School!")).toBe("hello-glorious-school");
  });

  it("generates opaque filenames with safe extensions only", () => {
    expect(safeImageFilename("image/png")).toMatch(/^[a-f0-9-]+\.png$/);
    expect(safeImageFilename("application/pdf")).toMatch(/\.jpg$/);
  });

  it("rejects unsafe storage paths including traversal", () => {
    expect(isSafeStoragePath("campus/12345678-1234-4234-8234-123456789012.jpg")).toBe(true);
    expect(isSafeStoragePath("../secret.jpg")).toBe(false);
    expect(isSafeStoragePath("unknown/filename.jpg")).toBe(false);
    expect(isSafeStoragePath("campus/file.jpg/extra")).toBe(false);
    expect(isSafeStoragePath("campus/file.exe")).toBe(false);
  });

  it("limits image MIME types and size", () => {
    expect(imageMimeTypes).toEqual(["image/jpeg", "image/png", "image/webp"]);
    expect(imageFileSchema.safeParse({ mimeType: "image/png", size: 1024 }).success).toBe(true);
    expect(
      imageFileSchema.safeParse({ mimeType: "text/html", size: 1024 }).success,
    ).toBe(false);
    expect(
      imageFileSchema.safeParse({ mimeType: "image/png", size: MAX_IMAGE_BYTES + 1 }).success,
    ).toBe(false);
  });
});

describe("CMS validation", () => {
  it("rejects HTML in alt text and settings", () => {
    expect(
      galleryMetadataSchema.safeParse({
        altText: "<img src=x onerror=alert(1)>",
        caption: "",
        sortOrder: 0,
      }).success,
    ).toBe(false);
    expect(
      settingsSchema.safeParse({ key: "school_motto", value: "<b>fake</b>" }).success,
    ).toBe(false);
  });

  it("requires descriptive alt text", () => {
    expect(
      galleryMetadataSchema.safeParse({ altText: "img", caption: "", sortOrder: 0 }).success,
    ).toBe(false);
  });

  it("accepts a plain-text setting", () => {
    expect(
      settingsSchema.safeParse({ key: "school_motto", value: "Education is the key" }).success,
    ).toBe(true);
  });
});
