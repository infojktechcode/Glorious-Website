import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/shared/page-hero";
import { ImagePlaceholder } from "@/components/shared/image-placeholder";
import { getPublishedGalleryImages } from "@/features/gallery/queries";
import { galleryCategories } from "@/lib/content/gallery-categories";
import { hasSchoolPhotos } from "@/lib/content/photos";
import { createMetadata } from "@/lib/seo/metadata";

export const revalidate = 60;

const comingSoon = "Photos from school life are coming soon.";

export const metadata: Metadata = createMetadata({
  title: "Gallery",
  description: hasSchoolPhotos
    ? "Photo categories for Glorious Group of Schools, ready for approved school photographs."
    : comingSoon,
  path: "/gallery",
});

export default async function GalleryPage() {
  const images = await getPublishedGalleryImages();

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Our school in pictures"
        description={comingSoon}
        crumbs={[{ href: "/", label: "Home" }, { label: "Gallery" }]}
      />

      {hasSchoolPhotos ? (
        <section className="section-padding bg-white">
          <div className="container-site space-y-12">
            {galleryCategories.map((category) => {
              const categoryImages = images.filter(
                (image) => image.categorySlug === category.slug,
              );
              const primary = categoryImages[0];

              return (
                <section key={category.key} aria-labelledby={`gallery-${category.key}`}>
                  <div className="mb-4 flex items-center gap-3">
                    <category.icon className="h-5 w-5 text-brand-green" aria-hidden="true" />
                    <h2
                      id={`gallery-${category.key}`}
                      className="heading-display text-xl sm:text-2xl"
                    >
                      {category.name}
                    </h2>
                  </div>

                  {primary ? (
                    <figure className="space-y-3">
                      <div className="overflow-hidden rounded-xl border border-brand-line">
                        <Image
                          src={primary.url}
                          alt={primary.altText}
                          width={1200}
                          height={675}
                          className="h-auto w-full object-cover"
                          sizes="(max-width: 1024px) 100vw, 1200px"
                        />
                      </div>
                      {primary.caption ? (
                        <figcaption className="text-sm text-slate-500">
                          {primary.caption}
                        </figcaption>
                      ) : null}
                      {categoryImages.length > 1 ? (
                        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                          {categoryImages.slice(1).map((image) => (
                            <li key={image.id}>
                              <Image
                                src={image.url}
                                alt={image.altText}
                                width={400}
                                height={300}
                                className="aspect-[4/3] w-full rounded-lg border border-brand-line object-cover"
                                sizes="(max-width: 640px) 50vw, 400px"
                              />
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </figure>
                  ) : (
                    <ImagePlaceholder
                      category={category.key}
                      title={category.name}
                      description={category.description}
                      aspectRatio={category.aspectRatio}
                    />
                  )}
                </section>
              );
            })}
          </div>
        </section>
      ) : null}
    </>
  );
}
