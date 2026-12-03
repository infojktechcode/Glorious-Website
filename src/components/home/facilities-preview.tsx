import Link from "next/link";
import { facilities } from "@/lib/content/facilities";
import { ImagePlaceholder } from "@/components/shared/image-placeholder";
import { hasSchoolPhotos } from "@/lib/content/photos";
import { cn } from "@/lib/utils";

export function FacilitiesPreview() {
  return (
    <section className="section-padding bg-white">
      <div
        className={cn(
          "container-site grid gap-10",
          hasSchoolPhotos && "lg:grid-cols-2 lg:items-center lg:gap-16",
        )}
      >
        <div>
          <p className="eyebrow">Facilities & learner welfare</p>
          <h2 className="heading-display mt-2 text-2xl sm:text-3xl lg:text-[2.35rem]">
            Spaces and services that support our learners
          </h2>
          <p className="mt-3 text-slate-600">
            The school provides facilities and learner support services for a
            safe and caring environment.
          </p>
          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {facilities.map((facility) => (
              <li
                key={facility.id}
                className="flex items-start gap-3 rounded-lg border border-brand-line p-4"
              >
                <facility.icon
                  className="mt-0.5 h-5 w-5 shrink-0 text-brand-green"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-semibold text-brand-deep">
                    {facility.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {facility.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <Link
            href="/facilities"
            className="mt-6 inline-flex text-sm font-semibold text-brand-navy hover:text-brand-green"
          >
            See all facilities →
          </Link>
        </div>
        <ImagePlaceholder
          category="teachers"
          title="Teachers & learner interaction"
          description="Approved photographs of our teachers and learners will appear here."
          aspectRatio="4:3"
        />
      </div>
    </section>
  );
}
