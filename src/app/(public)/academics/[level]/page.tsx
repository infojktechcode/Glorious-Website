import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, Laptop, Languages } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { CtaBanner } from "@/components/shared/cta-banner";
import { CurriculumPlaceholder } from "@/components/academics/curriculum-placeholder";
import { getAcademicLevels } from "@/features/content/curriculum-queries";
import { learningAreaGroups, schoolProgrammes } from "@/lib/content/curriculum";
import { findLevel, levels } from "@/lib/content/levels";
import { createMetadata } from "@/lib/seo/metadata";

export const revalidate = 300;

interface PageProps {
  params: Promise<{ level: string }>;
}

export function generateStaticParams() {
  return levels.map((level) => ({ level: level.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { level: slug } = await params;
  const level = findLevel(slug);
  if (!level) return {};
  return createMetadata({
    title: level.name,
    description: `${level.description} At Glorious Group of Schools.`,
    path: `/academics/${level.slug}`,
  });
}

export default async function AcademicLevelPage({ params }: PageProps) {
  const { level: slug } = await params;
  const allLevels = await getAcademicLevels();
  const level = allLevels.find((item) => item.slug === slug);
  if (!level) notFound();

  const groups = learningAreaGroups[slug as keyof typeof learningAreaGroups] ?? [];
  const relatedLevels = allLevels.filter((item) => item.slug !== level.slug);
  const relatedLinks = [
    ...relatedLevels.map((item) => ({
      href: `/academics/${item.slug}`,
      label: item.name,
    })),
    ...schoolProgrammes.map((programme) => ({
      href: `/academics/${programme.slug}`,
      label: programme.title,
    })),
  ];

  return (
    <>
      <PageHero
        eyebrow={`${level.stage} · ${level.grades}`}
        title={level.name}
        description={level.description}
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/academics", label: "Academics" },
          { label: level.shortName },
        ]}
      />

      <section className="bg-brand-green py-4">
        <div className="container-site text-center text-sm font-semibold text-white sm:text-base">
          Computer and German lessons are offered to all learners from Grade 1 to Grade 9.
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-site grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <h2 className="heading-display text-2xl sm:text-3xl">Programme overview</h2>
            <p className="mt-4 leading-relaxed text-slate-600">{level.description}</p>

            <h3 className="mt-9 text-lg font-semibold text-brand-deep">Learning objectives</h3>
            <ul className="mt-4 space-y-3">
              {(level.objectives.length > 0 ? level.objectives : level.detail).map((item) => (
                <li key={item} className="flex gap-3 text-sm text-slate-600">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h3 className="mt-9 text-lg font-semibold text-brand-deep">Learning approach</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{level.approach}</p>

            <h3 className="mt-9 text-lg font-semibold text-brand-deep">
              Age-appropriate activities
            </h3>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {level.activities.map((activity) => (
                <li key={activity} className="surface-card p-4 text-sm text-brand-deep">
                  {activity}
                </li>
              ))}
            </ul>

            <Link
              href="/academics"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-navy hover:text-brand-green"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All academic levels
            </Link>
          </div>

          <div className="space-y-5">
            <CurriculumPlaceholder
              kind={level.placeholder}
              title={level.placeholderTitle}
              description={level.placeholderDescription}
              aspectRatio="4:3"
            />
            <div className="surface-card p-5">
              <p className="text-sm font-semibold text-brand-deep">
                Glorious additional learning programmes
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Computer and German lessons are offered to all learners from
                Grade 1 to Grade 9 as school enrichment programmes.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                {schoolProgrammes.map((programme) => (
                  <Link
                    key={programme.slug}
                    href={`/academics/${programme.slug}`}
                    className="inline-flex items-center gap-2 rounded-lg border border-brand-line px-3 py-2 text-sm font-semibold text-brand-navy hover:border-brand-navy"
                  >
                    {programme.slug === "computer-studies" ? (
                      <Laptop className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Languages className="h-4 w-4" aria-hidden="true" />
                    )}
                    {programme.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-brand-soft">
        <div className="container-site">
          <p className="eyebrow">Official learning areas</p>
          <h2 className="heading-display mt-2 text-2xl sm:text-3xl">
            Learning areas at this level
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-slate-600">
            Lists reflect the curriculum designs published by KICD. They are a
            guide to the learning areas, not a full syllabus or assessment guide.
          </p>
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            {groups.map((group) => (
              <div key={`${group.label}-${group.grades}`} className="surface-card p-5">
                <h3 className="text-lg font-semibold text-brand-deep">
                  {group.label}
                  <span className="ml-2 text-sm font-normal text-slate-500">
                    · {group.grades}
                  </span>
                </h3>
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
                  <p className="mt-3 text-sm text-slate-600">{group.note}</p>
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
          <Link
            href="/academics#official-references"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-navy hover:text-brand-green"
          >
            Official KICD references
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-site">
          <h2 className="heading-display text-xl">Continue the journey</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {relatedLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="surface-card flex items-center justify-between p-4 text-sm font-semibold text-brand-deep hover:border-brand-navy/30"
              >
                {item.label}
                <ArrowRight className="h-4 w-4 text-brand-navy" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
