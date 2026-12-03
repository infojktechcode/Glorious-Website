import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Laptop, Languages } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { CtaBanner } from "@/components/shared/cta-banner";
import { CurriculumProgression } from "@/components/academics/curriculum-progression";
import { CurriculumPlaceholder } from "@/components/academics/curriculum-placeholder";
import { getAcademicLevels, getAcademicProgrammes } from "@/features/content/curriculum-queries";
import {
  coreCompetencies,
  curriculumReviewedOn,
  learningAreaGroups,
  officialSources,
  schoolValues,
} from "@/lib/content/curriculum";
import { levels as staticLevels } from "@/lib/content/levels";
import { hasSchoolPhotos } from "@/lib/content/photos";
import { school } from "@/lib/content/school";
import { cn } from "@/lib/utils";
import { createMetadata } from "@/lib/seo/metadata";

export const revalidate = 300;

export const metadata: Metadata = createMetadata({
  title: "Academics & Curriculum",
  description: `Explore the Kenyan competency-based learning journey at ${school.name}: Playgroup, PP1, PP2, Lower Primary, Upper Primary and Junior School (Grades 7–9), plus computer and German lessons.`,
  path: "/academics",
});

const enrichmentStatement =
  "Computer and German lessons are offered to all learners from Grade 1 to Grade 9.";

export default async function AcademicsPage() {
  const [levels, programmes] = await Promise.all([
    getAcademicLevels(),
    getAcademicProgrammes(),
  ]);

  return (
    <>
      <PageHero
        eyebrow="Academics & curriculum"
        title="A Kenyan competency-based learning journey"
        description="From our school early-childhood programme to Junior School Grade 9, learners progress through stages that build knowledge, skills and confidence."
        crumbs={[{ href: "/", label: "Home" }, { label: "Academics" }]}
      />

      <CurriculumProgression
        stages={[
          {
            slug: "playgroup",
            label: "Playgroup",
            grades: "School early-childhood programme",
            description: staticLevels[0]?.description ?? "",
            href: "/academics/playgroup",
          },
          {
            slug: "pp1",
            label: "Pre-Primary 1 (PP1)",
            grades: "PP1",
            description:
              "PP1 is the first official pre-primary year at Glorious and builds foundational learning through play and practical activities.",
            href: "/academics/pre-primary",
          },
          {
            slug: "pp2",
            label: "Pre-Primary 2 (PP2)",
            grades: "PP2",
            description:
              "PP2 builds on PP1 and supports the transition to Grade 1, with growing independence and school readiness.",
            href: "/academics/pre-primary",
          },
          {
            slug: "lower-primary",
            label: "Lower Primary",
            grades: "Grades 1–3",
            description: staticLevels[2]?.description ?? "",
            href: "/academics/lower-primary",
          },
          {
            slug: "upper-primary",
            label: "Upper Primary",
            grades: "Grades 4–6",
            description: staticLevels[3]?.description ?? "",
            href: "/academics/upper-primary",
          },
          {
            slug: "junior-school",
            label: "Junior School",
            grades: "Grades 7–9",
            description: staticLevels[4]?.description ?? "",
            href: "/academics/junior-school",
          },
        ]}
      />

      <section className="section-padding bg-white">
        <div className="container-site">
          <p className="eyebrow">Our stages</p>
          <h2 className="heading-display mt-2 text-2xl sm:text-3xl">
            Explore each stage of the journey
          </h2>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {levels.map((level) => (
              <Link
                key={level.slug}
                href={`/academics/${level.slug}`}
                className="surface-card group p-6 transition-shadow hover:shadow-lift"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-brand-green">
                  {level.stage}
                </p>
                <h3 className="heading-display mt-2 text-xl">{level.name}</h3>
                <p className="mt-1 text-sm font-medium text-brand-navy">{level.grades}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {level.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-navy">
                  View programme <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-brand-soft">
        <div className="container-site">
          <p className="eyebrow">Official learning areas</p>
          <h2 className="heading-display mt-2 text-2xl sm:text-3xl">
            Learning areas by level
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600">
            Lists below reflect the curriculum designs published by the Kenya
            Institute of Curriculum Development (KICD). They are not a complete
            syllabus. Where KICD publishes designs by individual grade, each
            grade is shown separately.
          </p>

          <div className="mt-8 space-y-6">
            {levels.map((level) => (
              <div key={level.slug} className="surface-card p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="heading-display text-xl">{level.name}</h3>
                  <span className="text-xs font-semibold text-brand-navy">{level.grades}</span>
                </div>
                <div className="mt-4 grid gap-4 lg:grid-cols-2">
                  {learningAreaGroups[level.slug as keyof typeof learningAreaGroups].map((group) => (
                    <div key={`${group.label}-${group.grades}`} className="rounded-lg border border-brand-line p-4">
                      <p className="text-sm font-semibold text-brand-deep">
                        {group.label} <span className="font-normal text-slate-500">· {group.grades}</span>
                      </p>
                      {group.areas.length > 0 ? (
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {group.areas.map((area) => (
                            <li
                              key={area}
                              className="rounded-full bg-brand-soft px-2.5 py-1 text-xs font-medium text-brand-deep"
                            >
                              {area}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="mt-2 text-sm text-slate-600">{group.note}</p>
                      )}
                      {group.source ? (
                        <a
                          href={group.source.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-navy hover:underline"
                        >
                          {group.source.label}
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      ) : null}
                      {group.note && group.areas.length > 0 ? (
                        <p className="mt-3 text-xs text-slate-500">{group.note}</p>
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div
          className={cn(
            "container-site grid gap-10",
            hasSchoolPhotos && "lg:grid-cols-2 lg:gap-16",
          )}
        >
          <div>
            <p className="eyebrow">Competency-based education</p>
            <h2 className="heading-display mt-2 text-2xl sm:text-3xl">
              Core competencies and values
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Kenya&apos;s Basic Education Curriculum Framework identifies seven core
              competencies. Our school programme supports these through
              classroom learning, enrichment and school life.
            </p>
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {coreCompetencies.map((competency) => (
                <li key={competency.name} className="surface-card p-4">
                  <p className="text-sm font-semibold text-brand-deep">{competency.name}</p>
                  <p className="mt-1 text-xs text-slate-600">{competency.detail}</p>
                </li>
              ))}
            </ul>
            <h3 className="mt-8 text-lg font-semibold text-brand-deep">Values we nurture</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {schoolValues.map((value) => (
                <li
                  key={value}
                  className="rounded-full bg-brand-green/10 px-3 py-1.5 text-xs font-medium text-brand-green-dark"
                >
                  {value}
                </li>
              ))}
            </ul>
          </div>
          <CurriculumPlaceholder
            kind="computer-lab"
            title="Classrooms and computer laboratory"
            description="Approved photograph to be added."
            aspectRatio="4:3"
          />
        </div>
      </section>

      <section className="section-padding bg-brand-navy">
        <div className="container-site">
          <div className="text-center">
            <p className="eyebrow !text-brand-gold">Glorious additional learning programmes</p>
            <h2 className="heading-display mt-2 text-2xl text-white sm:text-3xl">
              Computer & German lessons
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base font-semibold text-brand-gold">
              {enrichmentStatement}
            </p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {programmes.map((programme) => (
              <Link
                key={programme.slug}
                href={`/academics/${programme.slug}`}
                className="rounded-xl border border-white/15 bg-white/5 p-6 transition-colors hover:border-brand-gold/60"
              >
                {programme.slug === "computer-studies" ? (
                  <Laptop className="h-7 w-7 text-brand-gold" aria-hidden="true" />
                ) : (
                  <Languages className="h-7 w-7 text-brand-gold" aria-hidden="true" />
                )}
                <h3 className="mt-4 text-lg font-semibold text-white">{programme.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-soft/80">
                  {programme.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-gold">
                  Explore programme <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-brand-soft/70">
            These are school enrichment programmes, not compulsory official CBC learning areas.
          </p>
        </div>
      </section>

      <section id="official-references" className="section-padding bg-white">
        <div className="container-site max-w-4xl">
          <p className="eyebrow">Official references</p>
          <h2 className="heading-display mt-2 text-2xl sm:text-3xl">
            KICD curriculum resources
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Curriculum information reviewed: <strong>{curriculumReviewedOn}</strong>.
            The official documents below are the authority for learning areas,
            competencies and progression. This page summarises relevant
            information in original wording and does not reproduce full KICD
            curriculum documents.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {officialSources.map((source) => (
              <li key={source.href}>
                <a
                  href={source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface-card flex h-full items-start gap-3 p-4 hover:border-brand-navy/30"
                >
                  <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />
                  <span>
                    <span className="block text-sm font-semibold text-brand-deep">
                      {source.label}
                    </span>
                    <span className="mt-1 block text-xs text-slate-600">{source.detail}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-xs text-slate-500">
            Playgroup is a Glorious school programme and is not an official CBC
            grade. PP1 and PP2 curriculum designs are published separately by
            KICD. Where KICD does not list learning areas on a public page, this
            website does not invent them.
          </p>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
