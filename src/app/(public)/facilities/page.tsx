import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/shared/page-hero";
import { ImagePlaceholder } from "@/components/shared/image-placeholder";
import { CtaBanner } from "@/components/shared/cta-banner";
import { facilities } from "@/lib/content/facilities";
import { hasSchoolPhotos } from "@/lib/content/photos";
import { school } from "@/lib/content/school";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createMetadata({
  title: "Facilities",
  description: `Facilities at ${school.name}: CCTV surveillance and guidance and counselling.`,
  path: "/facilities",
});

export default function FacilitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Facilities"
        title="Facilities and learner support"
        description="Facilities and services stated by the school. Descriptions may be updated by authorised staff."
        crumbs={[{ href: "/", label: "Home" }, { label: "Facilities" }]}
      />

      <section className="section-padding bg-white">
        <div className="container-site grid gap-4 sm:grid-cols-2">
          {facilities.map((facility) => (
            <article key={facility.id} className="surface-card p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-green/10 text-brand-green">
                <facility.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-xl font-semibold text-brand-deep">
                {facility.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {facility.description}
              </p>
            </article>
          ))}
        </div>

        {hasSchoolPhotos ? (
          <div className="container-site mt-10 grid gap-5 lg:grid-cols-2">
            <ImagePlaceholder
              category="classrooms"
              title="Classrooms & computer laboratory"
              description="Approved photograph to be added."
              aspectRatio="4:3"
            />
            <ImagePlaceholder
              category="campus"
              title="School buildings and compound"
              description="Approved photograph to be added."
              aspectRatio="4:3"
            />
          </div>
        ) : null}

        <div className="container-site mt-8 text-center">
          <Link
            href="/school-life"
            className="text-sm font-semibold text-brand-navy hover:text-brand-green"
          >
            Discover school life →
          </Link>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
