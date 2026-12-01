import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface Crumb {
  href?: string;
  label: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  crumbs?: Crumb[];
  className?: string;
}

export function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
  className,
}: PageHeroProps) {
  return (
    <section className={cn("bg-white", className)}>
      <div className="container-site py-10 sm:py-14 lg:py-16">
        {crumbs && crumbs.length > 0 ? (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500">
              {crumbs.map((crumb, index) => (
                <li key={`${crumb.label}-${index}`} className="flex items-center gap-1.5">
                  {crumb.href ? (
                    <Link href={crumb.href} className="hover:text-brand-navy">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-brand-navy">
                      {crumb.label}
                    </span>
                  )}
                  {index < crumbs.length - 1 ? (
                    <ChevronRight className="h-3 w-3" aria-hidden="true" />
                  ) : null}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="heading-display mt-2 max-w-3xl text-3xl leading-[1.15] sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
          {description}
        </p>
      </div>
    </section>
  );
}
