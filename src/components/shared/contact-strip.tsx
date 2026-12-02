import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { MapCard } from "@/components/shared/map-card";
import { toTelHref } from "@/lib/utils";

export function ContactStrip({ settings }: { settings: import("@/features/content/settings-queries").PublicSettings }) {
  return (
    <section className="bg-white">
      <div className="container-site grid gap-6 py-10 sm:grid-cols-3 sm:py-12">
        <div className="flex items-start gap-3">
          <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-green" aria-hidden="true" />
          <div>
            <h2 className="text-sm font-bold text-brand-deep">Find us</h2>
            <p className="mt-1 text-sm text-slate-600">{settings.location}</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-green" aria-hidden="true" />
          <div>
            <h2 className="text-sm font-bold text-brand-deep">Call us</h2>
            <p className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-sm">
              {settings.phones.map((phone) => (
                <a
                  key={phone}
                  href={toTelHref(phone)}
                  className="text-brand-navy underline decoration-brand-navy/30 underline-offset-2 hover:decoration-brand-navy"
                >
                  {phone}
                </a>
              ))}
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand-green" aria-hidden="true" />
          <div>
            <h2 className="text-sm font-bold text-brand-deep">Email us</h2>
            <a
              href={`mailto:${settings.email}`}
              className="mt-1 block break-all text-sm text-brand-navy underline decoration-brand-navy/30 underline-offset-2 hover:decoration-brand-navy"
            >
              {settings.email}
            </a>
          </div>
        </div>
        <div className="mt-2 space-y-3 sm:col-span-3">
          <h3 className="text-sm font-bold text-brand-deep">Find us on the map</h3>
          <MapCard aspect="16:9" />
        </div>
        <Link
          href="/contact"
          className="text-sm font-semibold text-brand-green hover:underline sm:col-span-3"
        >
          View full contact details →
        </Link>
      </div>
    </section>
  );
}
