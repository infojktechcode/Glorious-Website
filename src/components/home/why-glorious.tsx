import { HeartHandshake, Lightbulb, Sparkles, TrendingUp, type LucideIcon } from "lucide-react";
import { school } from "@/lib/content/school";
import { wholeLearner, type WholeLearnerPillar } from "@/lib/content/whole-learner";
import type { PublicSettings } from "@/features/content/settings-queries";

const icons: Record<WholeLearnerPillar["id"], LucideIcon> = {
  learning: Lightbulb,
  character: HeartHandshake,
  creativity: Sparkles,
  growth: TrendingUp,
};

export function WhyGlorious({ settings }: { settings: PublicSettings }) {
  const { pillars, quote } = wholeLearner;
  const showQuote = quote.text.trim() && quote.name.trim() && quote.role.trim();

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
          {pillars.map((pillar) => {
            const Icon = icons[pillar.id];
            return (
              <div key={pillar.id} className="surface-card flex h-full flex-col p-5">
                <span data-card-icon="" className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-navy/10 text-brand-navy">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-semibold text-brand-deep">{pillar.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {pillar.detail.trim() || pillar.fallback}
                </p>
                {pillar.stat.trim() ? (
                  <span className="mt-4 inline-flex w-fit rounded-full bg-brand-green/10 px-2.5 py-1 text-xs font-semibold text-brand-green-dark">
                    {pillar.stat}
                  </span>
                ) : null}
              </div>
            );
          })}
        </div>
        {showQuote ? (
          <figure className="surface-card mx-auto mt-6 max-w-3xl p-6 text-center sm:p-8">
            <blockquote className="font-display text-lg text-brand-deep sm:text-xl">
              “{quote.text}”
            </blockquote>
            <figcaption className="mt-3 text-sm text-slate-600">
              <strong className="text-brand-deep">{quote.name}</strong>
              {" · "}
              {quote.role}
            </figcaption>
          </figure>
        ) : null}
      </div>
    </section>
  );
}
