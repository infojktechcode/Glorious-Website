import Link from "next/link";
import { ArrowUpRight, Languages, Laptop } from "lucide-react";
import { ImagePlaceholder } from "@/components/shared/image-placeholder";
import { hasSchoolPhotos } from "@/lib/content/photos";
import { school } from "@/lib/content/school";
import { cn } from "@/lib/utils";

const enrichmentItems = [
  {
    icon: Laptop,
    title: "Computer Lessons",
    text: "Computer fundamentals, digital literacy, word processing, presentations and internet safety.",
    href: "/academics/computer-studies",
  },
  {
    icon: Languages,
    title: "German Lessons",
    text: "Vocabulary, greetings, listening, speaking, pronunciation, reading and basic writing.",
    href: "/academics/german-language",
  },
];

export function EnrichmentSection({ settings }: { settings: import("@/features/content/settings-queries").PublicSettings }) {
  return (
    <section className="section-padding bg-brand-navy">
      <div
        className={cn(
          "container-site grid items-center gap-10",
          hasSchoolPhotos && "lg:grid-cols-2 lg:gap-16",
        )}
      >
        <div>
          <p className="eyebrow !text-brand-gold">Learning enrichment</p>
          <h2 className="heading-display mt-2 text-2xl text-white sm:text-3xl lg:text-[2.35rem]">
            {settings.enrichment?.title ?? school.enrichment.title}
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed text-brand-soft/85">
            {settings.enrichment?.description ?? school.enrichment.description}
          </p>
          <p className="mt-4 text-base font-semibold text-brand-gold">
            Computer and German lessons are offered to all learners from Grade 1
            to Grade 9.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {enrichmentItems.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="rounded-xl border border-white/15 bg-white/5 p-5 hover:border-brand-gold/60"
              >
                <item.icon className="h-6 w-6 text-brand-gold" aria-hidden="true" />
                <h3 className="mt-3 flex items-center gap-1 font-semibold text-white">
                  {item.title}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-brand-soft/75">
                  {item.text}
                </p>
              </Link>
            ))}
          </div>
          <p className="mt-5 text-xs text-brand-soft/70">
            School enrichment programmes — not compulsory official CBC learning areas.
          </p>
        </div>
        <ImagePlaceholder
          category="classrooms"
          title="Classrooms & computer laboratory"
          description="Approved photographs of our learning spaces will appear here."
          aspectRatio="4:3"
        />
      </div>
    </section>
  );
}
