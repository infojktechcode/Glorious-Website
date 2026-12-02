import type { Metadata } from "next";
import { CheckCircle2, Mail, Phone } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { EnquiryForm } from "@/components/admissions/enquiry-form";
import { AdmissionsInformation } from "@/components/admissions/admissions-information";
import { school } from "@/lib/content/school";
import { toTelHref } from "@/lib/utils";
import { createMetadata } from "@/lib/seo/metadata";
import { getPublicSettings } from "@/features/content/settings-queries";

export const metadata: Metadata = createMetadata({
  title: "Admissions",
  description: `Admissions are ongoing at ${school.name}. Send an enquiry for Playgroup, PP1, PP2 or Grades 1–9.`,
  path: "/admissions",
});

export default async function AdmissionsPage() {
  const settings = await getPublicSettings();
  return (
    <>
      <PageHero
        eyebrow="Admissions"
        title="Admissions Ongoing — Enquire Today"
        description="Tell us which level you are interested in and how we can reach you. Our team will follow up with the next steps."
        crumbs={[{ href: "/", label: "Home" }, { label: "Admissions" }]}
      />

      <section className="section-padding bg-white">
        <div className="container-site grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div className="surface-card p-6 sm:p-8">
            <h2 className="heading-display text-2xl">Admissions enquiry</h2>
            <p className="mt-2 text-sm text-slate-600">
              Fields marked * are required. Please do not include sensitive
              personal information about your child at this stage.
            </p>
            <div className="mt-7">
              <EnquiryForm />
            </div>
          </div>

          <aside className="space-y-5">
            <div className="surface-card p-6">
              <h2 className="text-lg font-semibold text-brand-deep">
                What happens next
              </h2>
              <ol className="mt-4 space-y-3 text-sm text-slate-600">
                {[
                  "Submit the enquiry form with your contact details.",
                  "The school reviews your enquiry.",
                  "A member of the school team contacts you using your preferred method.",
                ].map((step, index) => (
                  <li key={step} className="flex gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-green"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="text-brand-deep">{index + 1}. </strong>
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="surface-card p-6">
              <h2 className="text-lg font-semibold text-brand-deep">
                Prefer to speak to us?
              </h2>
              <ul className="mt-4 space-y-3 text-sm">
                {settings.phones.map((phone) => (
                  <li key={phone} className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-brand-navy" aria-hidden="true" />
                    <a href={toTelHref(phone)} className="text-brand-navy underline underline-offset-2">
                      {phone}
                    </a>
                  </li>
                ))}
                <li className="flex items-start gap-3 break-all">
                  <Mail className="mt-0.5 h-4 w-4 text-brand-navy" aria-hidden="true" />
                  <a
                    href={`mailto:${settings.email}`}
                    className="text-brand-navy underline underline-offset-2"
                  >
                    {settings.email}
                  </a>
                </li>
              </ul>
              <p className="mt-5 text-xs text-slate-500">{settings.location}</p>
            </div>
          </aside>
        </div>
      </section>

      <AdmissionsInformation />
    </>
  );
}
