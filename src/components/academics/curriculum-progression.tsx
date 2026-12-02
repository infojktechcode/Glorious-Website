"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { cn } from "@/lib/utils";

export interface ProgressionStage {
  slug: string;
  label: string;
  grades: string;
  description: string;
  href: string;
}

export function CurriculumProgression({ stages }: { stages: ProgressionStage[] }) {
  const [selected, setSelected] = useState(0);
  const active = stages[selected] ?? stages[0];

  if (!active) return null;

  return (
    <section aria-labelledby="progression-heading" className="section-padding bg-brand-soft">
      <div className="container-site">
        <div className="mb-7">
          <p className="eyebrow">Academic progression</p>
          <h2 id="progression-heading" className="heading-display mt-2 text-2xl sm:text-3xl">
            From Playgroup to Grade 9
          </h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            Choose a stage to see how learning develops across the school.
          </p>
        </div>

        <ol className="flex gap-3 overflow-x-auto pb-3 sm:grid sm:grid-cols-2 sm:overflow-visible lg:grid-cols-3 xl:grid-cols-6">
          {stages.map((stage, index) => {
            const isActive = index === selected;
            return (
              <li key={stage.slug} className="min-w-[11rem] flex-1 sm:min-w-0">
                <Reveal delay={index * 60}>
                <button
                  type="button"
                  onClick={() => setSelected(index)}
                  aria-pressed={isActive}
                  aria-controls="progression-detail"
                  className={cn(
                    "flex h-full w-full flex-col rounded-xl border-2 px-4 py-4 text-left transition-colors",
                    isActive
                      ? "border-brand-navy bg-brand-navy text-white shadow-lift"
                      : "border-brand-line bg-white text-brand-deep hover:border-brand-green",
                  )}
                >
                  <span
                    className={cn(
                      "text-[0.65rem] font-bold uppercase tracking-wider",
                      isActive ? "text-brand-gold" : "text-brand-green",
                    )}
                  >
                    Stage {index + 1}
                  </span>
                  <span className="mt-2 text-sm font-semibold">{stage.label}</span>
                  <span
                    className={cn(
                      "mt-1 text-xs",
                      isActive ? "text-brand-soft/85" : "text-slate-500",
                    )}
                  >
                    {stage.grades}
                  </span>
                  <span
                    className={cn(
                      "mt-3 inline-flex items-center gap-1 text-xs font-semibold",
                      isActive ? "text-white" : "text-brand-navy",
                    )}
                  >
                    {isActive ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" /> Selected
                      </>
                    ) : (
                      "View stage"
                    )}
                  </span>
                </button>
                </Reveal>
              </li>
            );
          })}
        </ol>

        <div
          id="progression-detail"
          aria-live="polite"
          className="surface-card mt-5 flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <p className="eyebrow">{active.grades}</p>
            <h3 className="heading-display mt-1 text-xl">{active.label}</h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
              {active.description}
            </p>
          </div>
          <Link
            href={active.href}
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-brand-navy hover:text-brand-green"
          >
            Explore this stage
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
