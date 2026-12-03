import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ImagePlaceholder } from "@/components/shared/image-placeholder";
import { hasSchoolPhotos } from "@/lib/content/photos";
import { cn } from "@/lib/utils";
import type { PublicSettings } from "@/features/content/settings-queries";

function enterDelay(ms: number) {
  return { "--hero-delay": `${ms}ms` } as CSSProperties;
}

export function Hero({ settings }: { settings: PublicSettings }) {
  return (
    <section className="relative overflow-hidden bg-brand-deep text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "radial-gradient(circle at 85% 10%, rgba(18,75,131,0.75), transparent 55%), radial-gradient(circle at 10% 90%, rgba(22,134,77,0.28), transparent 45%)",
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="float-slow absolute -left-16 top-24 h-56 w-56 rounded-full bg-brand-gold/10 blur-2xl" />
        <span className="float-slower absolute right-[18%] top-10 h-32 w-32 rounded-full bg-white/10 blur-xl" />
        <span className="float-slow absolute bottom-8 right-[42%] h-24 w-24 rounded-full bg-brand-green/20 blur-2xl" />
      </div>
      <div
        className={cn(
          "container-site relative grid items-center gap-10 py-14 lg:gap-14 lg:py-20",
          hasSchoolPhotos && "lg:grid-cols-[1.05fr_1fr]",
        )}
      >
        <div>
          <div className="hero-enter mb-5 flex flex-wrap items-center gap-3" style={enterDelay(40)}>
            <span className="hero-glass inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-brand-soft">
              <MapPin className="h-3.5 w-3.5 text-brand-gold" aria-hidden="true" />
              {settings.location}
            </span>
            <span className="rounded-full bg-brand-green px-3 py-1 text-xs font-semibold shadow-md">
              {settings.admissions ?? "Admissions Ongoing"}
            </span>
          </div>

          <div className="hero-enter" style={enterDelay(80)}>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">
              {settings.slogan ?? "Excellence in Learning. Success for Life."}
            </p>
            <h1 className="hero-heading heading-display mt-4 max-w-2xl text-[2.6rem] leading-[1.08] sm:text-5xl lg:text-[3.6rem] [text-shadow:0_10px_30px_rgba(0,0,0,0.25)]">
              {settings.tagline ?? "Nurturing Bright Minds, Building Confident Futures."}
            </h1>
            <p className="hero-supporting mt-5 max-w-xl text-base leading-relaxed sm:text-lg">
              {settings.welcomeLead ?? "Give Your Child a Brighter Tomorrow."} {settings.welcomeSub ?? "Your Child's Future Starts Here!"} From Playgroup through Grade
              9, we nurture bright minds and build confident futures.
            </p>
          </div>

          <div className="hero-enter mt-8 flex flex-wrap gap-3" style={enterDelay(120)}>
            <Button asChild variant="gold" size="lg">
              <Link href="/about">
                Explore Our School
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              className="hero-glass border-white/30 text-white hover:bg-white/20"
            >
              <Link href="/admissions">{settings.admissionsCta ?? "Enquire Today"}</Link>
            </Button>
          </div>

          <div className="hero-enter hero-glass mt-10 inline-flex items-center gap-4 rounded-full px-4 py-3" style={enterDelay(160)}>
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

        <div className="hero-enter relative" style={enterDelay(140)}>
          <div className="image-zoom relative">
            <div className="absolute -inset-3 rounded-2xl border border-white/10" aria-hidden="true" />
            <ImagePlaceholder
              category="campus"
              title="Our school campus"
              description="School buildings and compound — authentic photographs will be added here."
              aspectRatio="16:9"
              className="shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
