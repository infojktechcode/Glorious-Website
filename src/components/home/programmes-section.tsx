import Link from "next/link";
import { Globe2, PartyPopper, Trophy } from "lucide-react";
import { ImagePlaceholder } from "@/components/shared/image-placeholder";
import { hasSchoolPhotos } from "@/lib/content/photos";
import { cn } from "@/lib/utils";

const programmes = [
  {
    icon: Globe2,
    title: "Glorious German Trip",
    text: "An enrichment experience connected to our German lessons programme.",
  },
  {
    icon: PartyPopper,
    title: "Free Fun Day",
    text: "A fun day for all learners at Glorious Group of Schools.",
  },
  {
    icon: Trophy,
    title: "Sports & Extracurricular",
    text: "Opportunities for learners to take part in sport and activities beyond the classroom.",
  },
];

export function ProgrammesSection() {
  return (
    <section className="section-padding bg-white">
      <div
        className={cn(
          "container-site grid gap-10",
          hasSchoolPhotos && "lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16",
        )}
      >
        <ImagePlaceholder
          category="sports-events"
          title="Sports, events & extracurricular activities"
          description="Photos from school life will be added here once approved."
          aspectRatio="16:9"
        />
        <div>
          <p className="eyebrow">School programmes</p>
          <h2 className="heading-display mt-2 text-2xl sm:text-3xl lg:text-[2.35rem]">
            More than classroom learning
          </h2>
          <p className="mt-3 text-slate-600">
            Our learners take part in enrichment activities that support
            confidence, creativity and community.
          </p>
          <div className="mt-7 space-y-3">
            {programmes.map((item) => (
              <div key={item.title} className="surface-card flex gap-4 p-4">
                <span data-card-icon="" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-green/10 text-brand-green">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-semibold text-brand-deep">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <Link
            href="/school-life"
            className="mt-6 inline-flex text-sm font-semibold text-brand-navy hover:text-brand-green"
          >
            Explore school life →
          </Link>
        </div>
      </div>
    </section>
  );
}
