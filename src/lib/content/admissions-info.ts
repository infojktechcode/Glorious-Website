/**
 * Admissions information placeholders. No fees, term dates or packing lists
 * are published until the school supplies approved content.
 */
export interface AdmissionsInfoPart {
  title: string;
  /** Approved copy. Leave empty to show the shared enquire message. */
  body: string;
  /** Optional PDF path in /public, e.g. "/documents/fee-structure-2026.pdf". */
  pdfPath?: string;
}

export const admissionsInfo = {
  fees: {
    title: "Fees",
    body: "",
    // TODO(school): set this path only when an approved PDF is uploaded.
    pdfPath: "",
  },
  termDates: {
    title: "Term dates",
    body: "",
  },
  whatToBring: {
    title: "What to bring",
    body: "",
  },
} satisfies Record<string, AdmissionsInfoPart>;

export const admissionsInfoFallback =
  "For the current fee structure and term dates, call 0708255641 or send us a WhatsApp message.";
