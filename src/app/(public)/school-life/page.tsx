import type { Metadata } from "next";
import Link from "next/link";
import { Globe2, PartyPopper, Trophy } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { ImagePlaceholder } from "@/components/shared/image-placeholder";
import { CtaBanner } from "@/components/shared/cta-banner";
import { hasSchoolPhotos } from "@/lib/content/photos";
import { school } from "@/lib/content/school";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createMetadata({
  title: "School Life",
  description: `School life at ${school.name}: the Glorious German Trip, Free Fun Day, sport and extracurricular activities.`,
  path: "/school-life",
});

const activities = [
  {
    icon: Globe2,
    title: "Glorious German Trip",
    text: "An enrichment experience linked to the German lessons offered to learners in Grades 1–9.",
  },
  {
    icon: PartyPopper,
    title: "Free Fun Day",
    text: "A fun day for all learners at Glorious Group of Schools.",
  },
  {
    icon: Trophy,
    title: "Sports & Activities",
    text: "Opportunities for learners to participate in sport and activities beyond the classroom.",
  },
];

export default function SchoolLifePage() {
  return (
    <>
      <PageHero
        eyebrow="School life"
        title="Learning beyond the classroom"
        description="Programmes and activities that are part of life at Glorious Group of Schools."
        crumbs={[{ href: "/", label: "Home" }, { label: "School Life" }]}
      />

      <section className="section-padding bg-white">
        <div className="container-site grid gap-4 md:grid-cols-3">
          {activities.map((activity) => (
            <article key={activity.title} className="surface-card p-6">
              <activity.icon className="h-7 w-7 text-brand-green" aria-hidden="true" />
              <h2 className="mt-5 text-lg font-semibold text-brand-deep">
                {activity.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {activity.text}
              </p>
            </article>
          ))}
        </div>

        {hasSchoolPhotos ? (
          <div className="container-site mt-10">
            <ImagePlaceholder
              category="sports-events"
              title="Sports, events and extracurricular activities"
              description="Authorised event photographs will replace this placeholder."
              aspectRatio="16:9"
            />
          </div>
        ) : null}

        {hasSchoolPhotos ? (
          <div className="container-site mt-10 grid gap-5 lg:grid-cols-2">
            <ImagePlaceholder
              category="learners"
              title="Learners in their school uniforms"
              description="Approved photograph to be added."
              aspectRatio="4:3"
            />
            <ImagePlaceholder
              category="teachers"
              title="Teachers interacting with learners"
              description="Approved photograph to be added."
              aspectRatio="4:3"
            />
          </div>
        ) : null}

        <div className="container-site mt-8 space-y-2 text-sm text-slate-600">
          <p>
            Computer lessons and German lessons are offered to every learner
            from Grade 1 to Grade 9.
          </p>
          <p>
            Looking for admissions?{" "}
            <Link href="/admissions" className="font-semibold text-brand-navy underline">
              Enquire today
            </Link>
            .
          </p>
        </div>
      </section>

      <CtaBanner title={school.welcomeLead} description={school.welcomeSub} />
    </>
  );
}
