import Link from "next/link";
import { Hero } from "@/components/home/hero";
import { QuickFacts } from "@/components/home/quick-facts";
import { LearningJourney } from "@/components/home/learning-journey";
import { WhyGlorious } from "@/components/home/why-glorious";
import { FacilitiesPreview } from "@/components/home/facilities-preview";
import { EnrichmentSection } from "@/components/home/enrichment-section";
import { ProgrammesSection } from "@/components/home/programmes-section";
import { NutritionSection } from "@/components/home/nutrition-section";
import { GalleryPreview } from "@/components/home/gallery-preview";
import { CtaBanner } from "@/components/shared/cta-banner";
import { ContactStrip } from "@/components/shared/contact-strip";
import { ImagePlaceholder } from "@/components/shared/image-placeholder";
import { Button } from "@/components/ui/button";
import { school } from "@/lib/content/school";
import { getPublicSettings } from "@/features/content/settings-queries";

export default async function HomePage() {
  const settings = await getPublicSettings();

  return (
    <>
      <Hero settings={settings} />
      <QuickFacts settings={settings} />

      <section className="section-padding bg-white">
        <div className="container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <ImagePlaceholder
            category="teachers"
            title="Welcome from Glorious Group of Schools"
            description="Teachers interacting with learners — photograph to be added."
            aspectRatio="4:3"
          />
          <div>
            <p className="eyebrow">Welcome</p>
            <h2 className="heading-display mt-2 text-2xl sm:text-3xl lg:text-[2.35rem]">
              {settings.welcomeLead ?? school.welcomeLead}
            </h2>
            <p className="mt-4 text-lg font-medium text-brand-navy">
              {settings.welcomeSub ?? school.welcomeSub}
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              {school.name} is a school in {settings.location}, welcoming learners
              from Playgroup through Grade 9. Our aim is expressed in our motto:
              {" "}
              <span className="font-semibold text-brand-deep">
                {settings.motto}
              </span>
            </p>
            <Button asChild variant="outline" className="mt-7">
              <Link href="/about">About our school</Link>
            </Button>
          </div>
        </div>
      </section>

      <LearningJourney />
      <WhyGlorious settings={settings} />
      <FacilitiesPreview />
      <EnrichmentSection settings={settings} />
      <ProgrammesSection />
      <NutritionSection />
      <GalleryPreview />
      <CtaBanner admissionsCta={settings.admissionsCta} />
      <ContactStrip settings={settings} />
    </>
  );
}
