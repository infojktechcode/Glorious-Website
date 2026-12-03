import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { ImagePlaceholder } from "@/components/shared/image-placeholder";
import { CtaBanner } from "@/components/shared/cta-banner";
import { Button } from "@/components/ui/button";
import { hasSchoolPhotos } from "@/lib/content/photos";
import { school } from "@/lib/content/school";
import { cn } from "@/lib/utils";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createMetadata({
  title: "About the School",
  description: `Learn about ${school.name} in ${school.location}, our motto and our learning levels from Playgroup to Grade 9.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="A school committed to brighter tomorrows"
        description={`${school.name} is located in ${school.location}. ${school.slogan}`}
        crumbs={[{ href: "/", label: "Home" }, { label: "About" }]}
      />

      <section className="section-padding bg-white">
        <div
          className={cn(
            "container-site grid items-center gap-10",
            hasSchoolPhotos && "lg:grid-cols-2 lg:gap-16",
          )}
        >
          <div>
            <p className="eyebrow">Who we are</p>
            <h2 className="heading-display mt-2 text-2xl sm:text-3xl">
              {school.welcomeLead}
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              At {school.name}, we welcome learners from Playgroup, PP1 and PP2
              through Lower Primary, Upper Primary and Junior School. We are
              guided by the motto on our official logo: {" "}
              <strong className="font-semibold text-brand-deep">
                {school.motto}
              </strong>
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              Computer lessons and German lessons are offered to all learners
              from Grade 1 to Grade 9, alongside school-life activities and
              learner support services.
            </p>
            <div className="mt-7 flex items-center gap-4 rounded-xl border border-brand-line bg-brand-soft p-4">
              <Image
                src="/images/branding/school-logo.jpg"
                alt=""
                width={48}
                height={48}
                className="h-12 w-12 rounded-full bg-white object-contain"
              />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Our motto
                </p>
                <p className="font-display text-base text-brand-deep">
                  {school.motto}
                </p>
              </div>
            </div>
          </div>
          <ImagePlaceholder
            category="teachers"
            title="Teachers interacting with learners"
            description="An approved school photograph will be placed here."
            aspectRatio="4:3"
          />
        </div>
      </section>

      <section className="section-padding bg-brand-soft">
        <div className="container-site">
          <SectionHeading
            eyebrow="Our identity"
            title="What guides us"
            description="Our stated identity and commitments, drawn from the school's official information."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              { label: "Main slogan", value: school.slogan },
              { label: "Supporting tagline", value: school.tagline },
              { label: "Our motto", value: school.motto },
            ].map((item) => (
              <div key={item.label} className="surface-card p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-green">
                  {item.label}
                </p>
                <p className="heading-display mt-3 text-xl">{item.value}</p>
              </div>
            ))}
          </div>
          {hasSchoolPhotos ? (
            <div className="mt-10">
              <ImagePlaceholder
                category="campus"
                title="School buildings and compound"
                description="Campus photograph to be added after school approval."
                aspectRatio="16:9"
              />
            </div>
          ) : null}
          <div className="mt-8 text-center">
            <Button asChild variant="outline">
              <Link href="/academics">Explore our academics</Link>
            </Button>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
