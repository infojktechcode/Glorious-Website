"use server";

import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";
import { hasServiceRoleKey, isSupabaseConfigured } from "@/lib/supabase/config";
import { assertSameOrigin } from "@/lib/security/request";
import { enquirySchema, toEnquiryRow, type EnquiryInput } from "@/lib/validations/enquiry";

export type EnquiryFieldErrors = Partial<Record<keyof EnquiryInput, string[]>>;

export type EnquiryResult =
  | { ok: true; message: string }
  | { ok: false; message: string; fieldErrors?: EnquiryFieldErrors };

/**
 * Public enquiry submission. Runs Zod validation again on the server even
 * though the client validates, and writes with the server-only service role.
 */
export async function submitEnquiry(input: unknown): Promise<EnquiryResult> {
  await assertSameOrigin();

  const parsed = enquirySchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      message: "Please correct the highlighted fields.",
      fieldErrors: z.flattenError(parsed.error).fieldErrors as EnquiryFieldErrors,
    };
  }

  // Honeypot hit: acknowledge without storing anything.
  if (parsed.data.website && parsed.data.website !== "") {
    return { ok: true, message: "Thank you. Your enquiry has been received." };
  }

  if (!isSupabaseConfigured() || !hasServiceRoleKey()) {
    return {
      ok: false,
      message:
        "Online enquiries are temporarily unavailable. Please call or email the school using the details on this page.",
    };
  }

  try {
    const supabase = createAdminClient();
    const { error } = await supabase
      .from("admissions_enquiries")
      .insert(toEnquiryRow(parsed.data));

    if (error) {
      console.error("Enquiry insert failed", { code: error.code });
      return {
        ok: false,
        message: "We could not send your enquiry. Please try again or call the school.",
      };
    }

    return {
      ok: true,
      message:
        "Thank you. Your enquiry has been received and the school will be in touch.",
    };
  } catch (caught) {
    console.error("Enquiry submission error", {
      name: caught instanceof Error ? caught.name : "unknown",
    });
    return {
      ok: false,
      message: "We could not send your enquiry. Please try again or call the school.",
    };
  }
}
