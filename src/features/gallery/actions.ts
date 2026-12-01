"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/guards";
import { galleryCategories } from "@/lib/content/gallery-categories";
import { assertSameOrigin } from "@/lib/security/request";
import { createClient } from "@/lib/supabase/server";
import { isSafeStoragePath, safeImageFilename } from "@/lib/validations/common";
import {
  galleryMetadataSchema,
  galleryUploadSchema,
  imageFileSchema,
} from "@/lib/validations/content";

export type ActionResult = { ok: true; message: string } | { ok: false; message: string };

const uuid = z.uuid();

function storageFolderForSlug(slug: string): string | null {
  return galleryCategories.find((category) => category.slug === slug)?.storageFolder ?? null;
}

export async function uploadGalleryImage(formData: FormData): Promise<ActionResult> {
  await assertSameOrigin();
  const session = await requireAdmin();

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return { ok: false, message: "Choose an image to upload." };
  }

  const metadata = galleryUploadSchema.safeParse({
    categoryId: formData.get("categoryId"),
    altText: formData.get("altText"),
    caption: formData.get("caption") ?? "",
    sortOrder: Number(formData.get("sortOrder") ?? 0),
  });
  const fileCheck = imageFileSchema.safeParse({
    mimeType: file.type,
    size: file.size,
  });

  if (!metadata.success || !fileCheck.success) {
    return {
      ok: false,
      message: "Use a JPEG, PNG or WebP image of 5 MB or less, and provide alt text.",
    };
  }

  const supabase = await createClient();
  const { data: category, error: categoryError } = await supabase
    .from("gallery_categories")
    .select("id, slug")
    .eq("id", metadata.data.categoryId)
    .maybeSingle();
  if (categoryError || !category) return { ok: false, message: "Invalid gallery category." };

  const folder = storageFolderForSlug(category.slug);
  if (!folder) return { ok: false, message: "Invalid gallery category mapping." };

  const path = `${folder}/${safeImageFilename(fileCheck.data.mimeType)}`;
  const { error: uploadError } = await supabase.storage
    .from("school-media")
    .upload(path, await file.arrayBuffer(), {
      contentType: fileCheck.data.mimeType,
      upsert: false,
    });
  if (uploadError) return { ok: false, message: "The image could not be uploaded." };

  const { error: insertError } = await supabase.from("gallery_images").insert({
    category_id: category.id,
    storage_path: path,
    alt_text: metadata.data.altText,
    caption: metadata.data.caption || null,
    sort_order: metadata.data.sortOrder,
    is_published: formData.get("publish") === "on",
    created_by: session.userId,
  });

  if (insertError) {
    await supabase.storage.from("school-media").remove([path]);
    return { ok: false, message: "The image was uploaded but could not be recorded." };
  }

  revalidatePath("/gallery");
  revalidatePath("/admin/gallery");
  return { ok: true, message: "Image uploaded." };
}

export async function updateGalleryImage(
  id: string,
  input: { altText: string; caption: string; sortOrder: number; isPublished: boolean },
): Promise<ActionResult> {
  await assertSameOrigin();
  await requireAdmin();
  if (!uuid.safeParse(id).success) return { ok: false, message: "Invalid image ID." };

  const parsed = galleryMetadataSchema.safeParse({
    altText: input.altText,
    caption: input.caption,
    sortOrder: input.sortOrder,
  });
  if (!parsed.success) return { ok: false, message: "Check the image details." };

  const supabase = await createClient();
  const { error } = await supabase
    .from("gallery_images")
    .update({
      alt_text: parsed.data.altText,
      caption: parsed.data.caption || null,
      sort_order: parsed.data.sortOrder,
      is_published: input.isPublished,
    })
    .eq("id", id);

  if (error) return { ok: false, message: "The image could not be updated." };
  revalidatePath("/gallery");
  revalidatePath("/admin/gallery");
  return { ok: true, message: "Image updated." };
}

export async function deleteGalleryImage(id: string): Promise<ActionResult> {
  await assertSameOrigin();
  await requireAdmin();
  if (!uuid.safeParse(id).success) return { ok: false, message: "Invalid image ID." };

  const supabase = await createClient();
  const { data: image } = await supabase
    .from("gallery_images")
    .select("storage_path")
    .eq("id", id)
    .maybeSingle();
  if (!image || !isSafeStoragePath(image.storage_path)) {
    return { ok: false, message: "Image not found." };
  }

  const { error: deleteError } = await supabase.from("gallery_images").delete().eq("id", id);
  if (deleteError) return { ok: false, message: "The image could not be removed." };

  await supabase.storage.from("school-media").remove([image.storage_path]);
  revalidatePath("/gallery");
  revalidatePath("/admin/gallery");
  return { ok: true, message: "Image removed." };
}
