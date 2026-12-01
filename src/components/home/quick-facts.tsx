import { GraduationCap, MapPin } from "lucide-react";
import { school } from "@/lib/content/school";
import type { PublicSettings } from "@/features/content/settings-queries";

export function QuickFacts({ settings }: { settings: PublicSettings }) {
  return (
    <section className="border-b border-brand-line bg-white">
      <div className="container-site grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-green/10 text-brand-green">
            <MapPin className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Location
            </h2>
            <p className="mt-1 text-sm font-semibold text-brand-deep">
              {settings.location}
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3 sm:col-span-2 lg:col-span-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-navy/10 text-brand-navy">
            <GraduationCap className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Education levels
            </h2>
            <p className="mt-1 text-sm font-semibold leading-relaxed text-brand-deep">
              {school.levels.join(" · ")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
