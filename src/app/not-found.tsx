import Link from "next/link";
import { Compass } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-site flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-brand-navy shadow-soft">
        <Compass className="h-6 w-6" aria-hidden="true" />
      </span>
      <p className="eyebrow mt-6">404 — Page not found</p>
      <h1 className="heading-display mt-2 text-3xl sm:text-4xl">
        This page could not be found
      </h1>
      <p className="mt-3 max-w-md text-slate-600">
        The link may have changed. You can return to the homepage or explore our
        school pages.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Button asChild variant="primary">
          <Link href="/">Go to homepage</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/contact">Contact the school</Link>
        </Button>
      </div>
    </div>
  );
}
