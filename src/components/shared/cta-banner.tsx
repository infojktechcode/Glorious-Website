import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { school } from "@/lib/content/school";

interface CtaBannerProps {
  title?: string;
  description?: string;
  admissionsCta?: string;
}

export function CtaBanner({
  title = school.welcomeLead,
  description = school.welcomeSub,
  admissionsCta,
}: CtaBannerProps) {
  return (
    <section className="bg-brand-navy">
      <div className="container-site flex flex-col items-start justify-between gap-6 py-10 md:flex-row md:items-center md:py-14">
        <div>
          <h2 className="heading-display text-2xl text-white sm:text-3xl">
            {title}
          </h2>
          {description ? (
            <p className="mt-2 text-brand-soft/85">{description}</p>
          ) : null}
        </div>
        <Button asChild variant="gold" size="lg">
          <Link href="/admissions">
            {admissionsCta ?? school.admissionsCta}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
