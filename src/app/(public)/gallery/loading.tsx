import { SkeletonImage } from "@/components/shared/skeleton";

export default function GalleryLoading() {
  return (
    <section className="section-padding bg-white">
      <div className="container-site space-y-10">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="space-y-4">
            <div className="skeleton h-6 w-56" aria-hidden="true" />
            <SkeletonImage />
          </div>
        ))}
      </div>
    </section>
  );
}
