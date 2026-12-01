import type { Metadata } from "next";
import { Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { school } from "@/lib/content/school";
import { toTelHref } from "@/lib/utils";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createMetadata({
  title: "Contact",
  description: `Contact ${school.name} in ${school.location} by phone or email.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Get in touch with the school"
        description="We welcome enquiries from parents and guardians."
        crumbs={[{ href: "/", label: "Home" }, { label: "Contact" }]}
      />

      <section className="section-padding bg-white">
        <div className="container-site grid gap-8 lg:grid-cols-2 lg:gap-14">
          <div className="space-y-4">
            <div className="surface-card flex gap-4 p-6">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-green" aria-hidden="true" />
              <div>
                <h2 className="font-semibold text-brand-deep">Location</h2>
                <p className="mt-1 text-sm text-slate-600">{school.location}</p>
              </div>
            </div>

            <div className="surface-card p-6">
              <div className="flex gap-4">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-green" aria-hidden="true" />
                <div>
                  <h2 className="font-semibold text-brand-deep">Phone</h2>
                  <ul className="mt-2 space-y-2 text-sm">
                    {school.phones.map((phone) => (
                      <li key={phone}>
                        <a
                          href={toTelHref(phone)}
                          className="text-brand-navy underline decoration-brand-navy/30 underline-offset-2 hover:decoration-brand-navy"
                        >
                          {phone}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="mt-4 flex items-start gap-2 border-t border-brand-line pt-4 text-xs text-slate-500">
                <MessageSquare className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                WhatsApp links will be added once the school confirms which
                numbers are WhatsApp-enabled.
              </p>
            </div>

            <div className="surface-card flex gap-4 p-6">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand-green" aria-hidden="true" />
              <div className="min-w-0">
                <h2 className="font-semibold text-brand-deep">Email</h2>
                <a
                  href={`mailto:${school.email}`}
                  className="mt-1 block break-all text-sm text-brand-navy underline decoration-brand-navy/30 underline-offset-2 hover:decoration-brand-navy"
                >
                  {school.email}
                </a>
              </div>
            </div>
          </div>

          <div>
            <div
              className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-brand-navy/20 bg-white p-6 text-center"
              role="img"
              aria-label="Map placeholder. No verified map coordinates have been configured."
            >
              <MapPin className="h-8 w-8 text-brand-navy" aria-hidden="true" />
              <p className="font-semibold text-brand-deep">Map placeholder</p>
              <p className="max-w-xs text-sm text-slate-500">
                No verified map coordinates are configured. The school is in{" "}
                {school.location}.
              </p>
            </div>
            <p className="mt-4 text-sm text-slate-600">
              For admissions, use the{" "}
              <a href="/admissions" className="font-semibold text-brand-navy underline">
                enquiry form
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
