import Link from "next/link";
import { ImagePlaceholder } from "@/components/shared/image-placeholder";
import { galleryCategories } from "@/lib/content/gallery-categories";
import { hasSchoolPhotos } from "@/lib/content/photos";

export function GalleryPreview() {
  // The five-tile strip is only meaningful once real photographs exist.
  if (!hasSchoolPhotos) return null;

  return (
    <section className="section-padding bg-brand-soft">
      <div className="container-site">
        <div className="mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">A glimpse of Glorious</p>
            <h2 className="heading-display mt-2 text-2xl sm:text-3xl">
              Five photo categories to be filled
            </h2>
            <p className="mt-3 max-w-2xl text-slate-600">
              These designed placeholders will be replaced by approved school
              photographs as they become available.
            </p>
          </div>
          <Link
            href="/gallery"
            className="text-sm font-semibold text-brand-navy hover:text-brand-green"
          >
            Visit the gallery →
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {galleryCategories.map((category) => (
            <ImagePlaceholder
              key={category.key}
              category={category.key}
              variant="compact"
              aspectRatio={category.aspectRatio}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
