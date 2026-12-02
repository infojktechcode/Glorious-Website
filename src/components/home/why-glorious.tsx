import { HeartHandshake, Lightbulb, Sparkles, TrendingUp } from "lucide-react";
import { school } from "@/lib/content/school";
import type { PublicSettings } from "@/features/content/settings-queries";

const pillars = [
  {
    icon: Lightbulb,
    title: "Learning",
    text: "A focus on learning across every stage from Playgroup to Grade 9.",
  },
  {
    icon: HeartHandshake,
    title: "Character development",
    text: "Guiding learners as they grow in confidence and responsibility.",
  },
  {
    icon: Sparkles,
    title: "Creativity",
    text: "Space for creativity through enrichment and school-life activities.",
  },
  {
    icon: TrendingUp,
    title: "Personal growth",
    text: "Supporting each learner's journey with care and encouragement.",
  },
];

export function WhyGlorious({ settings }: { settings: PublicSettings }) {
  return (
    <section className="section-padding bg-brand-soft">
      <div className="container-site">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Why Glorious</p>
          <h2 className="heading-display mt-2 text-2xl sm:text-3xl lg:text-[2.35rem]">
            Nurturing the whole learner
          </h2>
          <p className="mt-3 text-slate-600">
            {settings.slogan ?? school.slogan} We are committed to a well-rounded school experience.
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="surface-card p-5">
              <span data-card-icon="" className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-navy/10 text-brand-navy">
                <pillar.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-semibold text-brand-deep">{pillar.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {pillar.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
