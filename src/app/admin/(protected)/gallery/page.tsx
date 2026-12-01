import { AdminPageHeader } from "@/components/admin/page-header";
import {
  GalleryImageRow,
  MediaUploader,
  type AdminGalleryCategory,
  type AdminGalleryImage,
} from "@/components/admin/gallery-manager";
import { EmptyState } from "@/components/shared/empty-state";
import { createClient } from "@/lib/supabase/server";
import { isSafeStoragePath } from "@/lib/validations/common";

export const dynamic = "force-dynamic";

export default async function AdminGalleryPage() {
  const supabase = await createClient();
  const [{ data: categories }, { data: images }] = await Promise.all([
    supabase
      .from("gallery_categories")
      .select("id, name, slug")
      .order("sort_order", { ascending: true }),
    supabase
      .from("gallery_images")
      .select("id, category_id, storage_path, alt_text, caption, sort_order, is_published")
      .order("sort_order", { ascending: true }),
  ]);

  const adminCategories: AdminGalleryCategory[] = (categories ?? []).map((category) => ({
    id: category.id,
    name: category.name,
    slug: category.slug,
  }));

  const adminImages: AdminGalleryImage[] = (images ?? []).flatMap((image) => {
    if (!isSafeStoragePath(image.storage_path)) return [];
    const { data } = supabase.storage.from("school-media").getPublicUrl(image.storage_path);
    return [
      {
        id: image.id,
        categoryId: image.category_id,
        storagePath: image.storage_path,
        altText: image.alt_text,
        caption: image.caption,
        sortOrder: image.sort_order,
        isPublished: image.is_published,
        thumbnailUrl: data.publicUrl,
      },
    ];
  });

  return (
    <>
      <AdminPageHeader
        title="Gallery"
        description="Upload approved photographs into the five categories. Published images replace the public placeholders."
      />

      <MediaUploader categories={adminCategories} />

      <section className="mt-8">
        <h2 className="heading-display mb-4 text-xl">Uploaded images</h2>
        {adminImages.length > 0 ? (
          <ul className="space-y-4">
            {adminImages.map((image) => (
              <GalleryImageRow key={image.id} image={image} />
            ))}
          </ul>
        ) : (
          <EmptyState
            title="No images uploaded"
            description="The public gallery currently displays designed placeholders."
          />
        )}
      </section>
    </>
  );
}
