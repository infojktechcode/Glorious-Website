import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Info } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { CtaBanner } from "@/components/shared/cta-banner";
import { CurriculumPlaceholder } from "@/components/academics/curriculum-placeholder";
import { Button } from "@/components/ui/button";
import { hasSchoolPhotos } from "@/lib/content/photos";
import { cn } from "@/lib/utils";
import type { AcademicProgrammeView } from "@/features/content/curriculum-queries";

interface ProgrammePageProps {
  programme: AcademicProgrammeView;
  related: { href: string; label: string }[];
}

export function ProgrammePage({ programme, related }: ProgrammePageProps) {
  return (
    <>
      <PageHero
        eyebrow={programme.eyebrow}
        title={programme.title}
        description={programme.description}
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/academics", label: "Academics" },
          { label: programme.title },
        ]}
      />

      <section className="bg-brand-green py-4">
        <div className="container-site text-center text-sm font-semibold text-white sm:text-base">
          {programme.statement}
        </div>
      </section>

      <section className="section-padding bg-white">
        <div
          className={cn(
            "container-site grid gap-10",
            hasSchoolPhotos && "lg:grid-cols-[1.05fr_0.95fr] lg:gap-16",
          )}
        >
          <div>
            <h2 className="heading-display text-2xl sm:text-3xl">Programme overview</h2>
            <p className="mt-4 leading-relaxed text-slate-600">{programme.description}</p>

            <h3 className="mt-9 text-lg font-semibold text-brand-deep">Learning objectives</h3>
            <ul className="mt-4 space-y-3">
              {programme.objectives.map((objective) => (
                <li key={objective} className="flex gap-3 text-sm text-slate-600">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />
                  <span>{objective}</span>
                </li>
              ))}
            </ul>

            <h3 className="mt-9 text-lg font-semibold text-brand-deep">Learning approach</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{programme.approach}</p>
          </div>

          {programme.imageUrl ? (
            <Image
              src={programme.imageUrl}
              alt={`${programme.title} at Glorious Group of Schools`}
              width={1200}
              height={900}
              sizes="(max-width: 1024px) 100vw, 600px"
              className="aspect-[4/3] h-auto w-full rounded-xl border border-brand-line object-cover"
            />
          ) : (
            <CurriculumPlaceholder
              kind={programme.placeholder}
              title={`${programme.title} lessons`}
              description="Approved photograph to be added."
              aspectRatio="4:3"
            />
          )}
        </div>
      </section>

      <section className="section-padding bg-brand-soft">
        <div className="container-site grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow">In practice</p>
            <h2 className="heading-display mt-2 text-2xl sm:text-3xl">
              Age-appropriate activities
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {programme.activities.map((activity) => (
                <li key={activity} className="surface-card p-4 text-sm text-brand-deep">
                  {activity}
                </li>
              ))}
            </ul>
          </div>
          <div className="surface-card p-6">
            <p className="flex items-center gap-2 text-sm font-semibold text-brand-deep">
              <Info className="h-4 w-4 text-brand-navy" aria-hidden="true" />
              Official curriculum status
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {programme.officialStatus}
            </p>
            <Link
              href="/academics#official-references"
              className="mt-4 inline-flex text-sm font-semibold text-brand-navy hover:text-brand-green"
            >
              View official KICD references →
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-site">
          <h2 className="heading-display text-xl">Related programmes</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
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
          <Button asChild variant="outline" className="mt-7">
            <Link href="/academics">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to academics
            </Link>
          </Button>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
