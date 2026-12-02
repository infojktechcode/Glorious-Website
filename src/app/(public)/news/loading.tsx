import { SkeletonCard } from "@/components/shared/skeleton";

export default function NewsLoading() {
  return (
    <section className="section-padding bg-white">
      <div className="container-site">
        <div className="skeleton h-10 w-64" aria-hidden="true" />
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
