import { SkeletonStats, SkeletonTable } from "@/components/shared/skeleton";

export default function AdminLoading() {
  return (
    <div className="space-y-7" aria-busy="true" aria-label="Loading admin content">
      <div>
        <div className="skeleton h-8 w-56" aria-hidden="true" />
        <div className="skeleton mt-3 h-3 w-80 max-w-full" aria-hidden="true" />
      </div>
      <SkeletonStats />
      <SkeletonTable />
    </div>
  );
}
