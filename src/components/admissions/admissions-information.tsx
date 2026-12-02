import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  admissionsInfo,
  admissionsInfoFallback,
  type AdmissionsInfoPart,
} from "@/lib/content/admissions-info";
import { school } from "@/lib/content/school";
import { whatsappHref } from "@/lib/utils";

const linkText = "send us a WhatsApp message";
const [fallbackBefore, fallbackAfter = ""] = admissionsInfoFallback.split(linkText);

function EnquireMessage() {
  return (
    <p className="text-sm leading-relaxed text-slate-600">
      {fallbackBefore}
      <a
        href={whatsappHref(school.whatsapp.number, school.whatsapp.message)}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-brand-navy underline decoration-brand-navy/30 underline-offset-2 hover:decoration-brand-navy"
      >
        {linkText}
      </a>
      {fallbackAfter}
    </p>
  );
}

export function AdmissionsInformation() {
  const parts: AdmissionsInfoPart[] = Object.values(admissionsInfo);
  const hasContent = parts.some((part) => part.body.trim() || part.pdfPath?.trim());

  return (
    <section className="section-padding bg-brand-soft">
      <div className="container-site">
        <h2 className="heading-display text-2xl sm:text-3xl">Admissions information</h2>
        {!hasContent ? (
          <div className="surface-card mt-6 max-w-2xl p-6">
            <EnquireMessage />
          </div>
        ) : (
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {parts.map((part) => (
              <div key={part.title} className="surface-card p-6">
                <h3 className="text-lg font-semibold text-brand-deep">{part.title}</h3>
                {part.body.trim() ? (
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{part.body}</p>
                ) : (
                  <div className="mt-3">
                    <EnquireMessage />
                  </div>
                )}
                {part.pdfPath?.trim() ? (
                  <Button asChild variant="outline" size="sm" className="mt-4">
                    <a href={part.pdfPath} download>
                      <Download className="h-4 w-4" aria-hidden="true" />
                      Download fee structure (PDF)
                    </a>
                  </Button>
                ) : null}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
