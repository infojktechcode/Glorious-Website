import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { Alert } from "@/components/ui/alert";
import { school } from "@/lib/content/school";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createMetadata({
  title: "Privacy Notice",
  description: `How ${school.name} handles information submitted through the admissions enquiry form.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy"
        title="Privacy notice"
        description="How information submitted through this website is handled."
        crumbs={[{ href: "/", label: "Home" }, { label: "Privacy Notice" }]}
      />

      <section className="section-padding bg-white">
        <div className="container-site max-w-3xl space-y-8">
          <Alert tone="warning" title="Draft for school review">
            {school.privacyNoticeStatus}. The school must approve this wording
            and its consent statement before launch, having regard to
            applicable Kenyan data-protection requirements for children.
          </Alert>

          <section>
            <h2 className="heading-display text-xl">Information we collect</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              The admissions enquiry form collects the parent or guardian&apos;s
              name, phone number, an optional email address, the intended
              level, an optional preferred contact method, an optional message,
              and consent to be contacted. We do not ask for a child&apos;s full
              name, date of birth, medical information or assessment data in
              this form.
            </p>
          </section>

          <section>
            <h2 className="heading-display text-xl">Why we collect it</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              We use these details only to respond to your enquiry and to
              discuss admissions next steps. We do not sell enquiry details.
            </p>
          </section>

          <section>
            <h2 className="heading-display text-xl">Who can see it</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Enquiries are stored securely and are accessible only to
              authorised school staff. They are not visible to public visitors
              of the website.
            </p>
          </section>

          <section>
            <h2 className="heading-display text-xl">Retention and your choices</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              <span className="font-semibold text-brand-deep">To be confirmed by the school:</span>{" "}
              how long enquiry records are kept, and how to request access to
              or deletion of your details. Until these are confirmed, please
              contact the school using the details on the{" "}
              <a href="/contact" className="text-brand-navy underline">
                contact page
              </a>
              .
            </p>
          </section>

          <section className="rounded-xl border border-brand-line bg-brand-soft p-5">
            <h2 className="flex items-center gap-2 font-semibold text-brand-deep">
              <AlertTriangle className="h-4 w-4 text-brand-gold" aria-hidden="true" />
              Photographs of learners
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              The website currently shows designed placeholders rather than
              photographs. Before any identifiable learner photograph is
              published, the school must obtain the appropriate permission and
              ensure a suitable alt text description is supplied.
            </p>
          </section>
        </div>
      </section>
    </>
  );
}
