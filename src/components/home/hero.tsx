import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ImagePlaceholder } from "@/components/shared/image-placeholder";
import type { PublicSettings } from "@/features/content/settings-queries";

export function Hero({ settings }: { settings: PublicSettings }) {
  return (
    <section className="relative overflow-hidden bg-brand-deep text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 85% 10%, rgba(18,75,131,0.75), transparent 55%)",
        }}
      />
      <div className="container-site relative grid items-center gap-10 py-14 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:py-20">
        <div>
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-brand-soft ring-1 ring-white/15">
              <MapPin className="h-3.5 w-3.5 text-brand-gold" aria-hidden="true" />
              {settings.location}
            </span>
            <span className="rounded-full bg-brand-green px-3 py-1 text-xs font-semibold">
              {settings.admissions ?? "Admissions Ongoing"}
            </span>
          </div>

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">
            {settings.slogan ?? "Excellence in Learning. Success for Life."}
          </p>
          <h1 className="heading-display mt-4 max-w-2xl text-[2.6rem] leading-[1.08] text-white sm:text-5xl lg:text-[3.6rem]">
            {settings.tagline ?? "Nurturing Bright Minds, Building Confident Futures."}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {settings.welcomeLead ?? "Give Your Child a Brighter Tomorrow."} {settings.welcomeSub ?? "Your Child's Future Starts Here!"} From Playgroup through Grade
            9, we nurture bright minds and build confident futures.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="gold" size="lg">
              <Link href="/about">
                Explore Our School
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              className="border border-white/30 bg-white/10 text-white hover:bg-white/20"
            >
              <Link href="/admissions">{settings.admissionsCta ?? "Enquire Today"}</Link>
            </Button>
          </div>

          <div className="mt-10 flex items-center gap-4">
            <Image
              src="/images/branding/school-logo.jpg"
              alt=""
              width={44}
              height={44}
              className="h-11 w-11 rounded-full bg-white object-contain"
            />
            <p className="font-display text-sm text-brand-soft">{settings.motto}</p>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-3 rounded-2xl border border-white/10" aria-hidden="true" />
          <ImagePlaceholder
            category="campus"
            title="Our school campus"
            description="School buildings and compound — authentic photographs will be added here."
            aspectRatio="16:9"
          />
        </div>
      </div>
    </section>
  );
}
