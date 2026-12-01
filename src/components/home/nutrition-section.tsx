import Link from "next/link";
import { Apple } from "lucide-react";
import { school } from "@/lib/content/school";

export function NutritionSection() {
  return (
    <section className="section-padding bg-brand-green/8">
      <div className="container-site">
        <div className="surface-card flex flex-col gap-6 p-6 md:flex-row md:items-center md:p-10">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-green/10 text-brand-green">
            <Apple className="h-7 w-7" aria-hidden="true" />
          </span>
          <div className="flex-1">
            <p className="eyebrow">Learner wellbeing</p>
            <h2 className="heading-display mt-2 text-2xl sm:text-3xl">
              {school.nutrition.title}
            </h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-slate-600">
              {school.nutrition.description}
            </p>
          </div>
          <Link
            href="/school-meals"
            className="inline-flex shrink-0 text-sm font-semibold text-brand-navy hover:text-brand-green"
          >
            Learn more →
          </Link>
        </div>
      </div>
    </section>
  );
}
