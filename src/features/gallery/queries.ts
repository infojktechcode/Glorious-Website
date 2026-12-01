import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { isSafeStoragePath } from "@/lib/validations/common";

export interface PublishedGalleryImage {
  id: string;
  categorySlug: string;
  url: string;
  altText: string;
  caption: string | null;
  sortOrder: number;
}

/**
 * Public read of approved media only. RLS enforces published/active filtering;
 * the application repeats the filter so an unapplied policy cannot leak drafts.
 */
export async function getPublishedGalleryImages(): Promise<PublishedGalleryImage[]> {
  if (!isSupabaseConfigured()) return [];

  const supabase = await createClient();
  const [{ data: categories, error: categoryError }, { data: images, error: imageError }] =
    await Promise.all([
      supabase
        .from("gallery_categories")
        .select("id, slug")
        .eq("is_active", true)
        .order("sort_order", { ascending: true }),
      supabase
        .from("gallery_images")
        .select("id, category_id, storage_path, alt_text, caption, sort_order")
        .eq("is_published", true)
        .order("sort_order", { ascending: true }),
    ]);

  if (categoryError || imageError || !categories || !images) return [];

  const slugs = new Map(categories.map((category) => [category.id, category.slug]));

  return images.flatMap((image) => {
    const categorySlug = slugs.get(image.category_id);
    if (!categorySlug || !isSafeStoragePath(image.storage_path)) return [];
    const { data } = supabase.storage
      .from("school-media")
      .getPublicUrl(image.storage_path);
    return [
      {
        id: image.id,
        categorySlug,
        url: data.publicUrl,
        altText: image.alt_text,
        caption: image.caption,
        sortOrder: image.sort_order,
      },
    ];
  });
}
