import type { Metadata } from "next";
import { Apple, HeartPulse } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { school } from "@/lib/content/school";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createMetadata({
  title: "Balanced Diet & Learner Wellbeing",
  description: `${school.name} offers learners a balanced diet as part of supporting their health and wellbeing.`,
  path: "/school-meals",
});

export default function SchoolMealsPage() {
  return (
    <>
      <PageHero
        eyebrow="Learner wellbeing"
        title="Balanced diet for learners"
        description="Nutrition is part of how we care for our learners during the school day."
        crumbs={[{ href: "/", label: "Home" }, { label: "Learner Wellbeing" }]}
      />

      <section className="section-padding bg-white">
        <div className="container-site grid gap-6 lg:grid-cols-2">
          <article className="surface-card p-7">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-green/10 text-brand-green">
              <Apple className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="mt-5 heading-display text-2xl">
              {school.nutrition.title}
            </h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              {school.nutrition.description}
            </p>
          </article>
          <article className="surface-card p-7">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-navy/10 text-brand-navy">
              <HeartPulse className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="mt-5 heading-display text-2xl">Health and care</h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              A nurse station and first aid kit support learners&apos; health, while
              guiding and counselling services are available to support them.
            </p>
          </article>
        </div>
        <p className="container-site mt-8 text-sm text-slate-500">
          Detailed meal information is not published here. Contact the school if
          you have questions about your child&apos;s dietary needs.
        </p>
      </section>
    </>
  );
}
