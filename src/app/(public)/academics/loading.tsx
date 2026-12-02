import { SkeletonCard, SkeletonImage } from "@/components/shared/skeleton";

export default function AcademicsLoading() {
  return (
    <>
      <section className="section-padding bg-brand-soft">
        <div className="container-site grid gap-5 sm:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </div>
      </section>
      <section className="section-padding bg-white">
        <div className="container-site grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 5 }).map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </div>
      </section>
      <section className="section-padding bg-brand-soft">
        <div className="container-site">
          <SkeletonImage />
        </div>
      </section>
    </>
  );
}
