import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { levels } from "@/lib/content/levels";

export function LearningJourney() {
  return (
    <section className="section-padding bg-white">
      <div className="container-site">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Our learning journey</p>
            <h2 className="heading-display mt-2 text-2xl sm:text-3xl lg:text-[2.35rem]">
              From Playgroup to Grade 9
            </h2>
            <p className="mt-3 max-w-2xl text-slate-600">
              A continuous path through the early years, primary school and
              junior school.
            </p>
          </div>
          <Link
            href="/academics"
            className="inline-flex items-center gap-1 text-sm font-semibold text-brand-navy hover:text-brand-green"
          >
            View academic overview <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {levels.map((level, index) => (
            <li key={level.slug}>
              <Reveal delay={index * 70}>
              <Link
                href={`/academics/${level.slug}`}
                className="surface-card group flex h-full flex-col p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-green">
                    {level.stage}
                  </span>
                  <span className="font-display text-2xl text-brand-navy/25">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-semibold text-brand-deep">
                  {level.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-brand-navy">
                  {level.grades}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                  {level.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-green">
                  Learn more
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
