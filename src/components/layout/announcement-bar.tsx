import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function AnnouncementBar({ text }: { text: string }) {
  return (
    <div className="bg-brand-green text-white">
      <div className="container-site flex min-h-9 flex-wrap items-center justify-center gap-x-3 gap-y-1 py-1.5 text-center text-xs font-medium sm:text-sm">
        <span className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-brand-gold"
          />
          {text}
        </span>
        <Link
          href="/admissions"
          className="inline-flex items-center gap-1 underline decoration-white/50 underline-offset-2 hover:decoration-white"
        >
          Enquire now <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
