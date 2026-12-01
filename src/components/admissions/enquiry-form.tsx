"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitEnquiry } from "@/features/enquiries/actions";
import {
  contactMethods,
  intendedLevels,
  type EnquiryInput,
} from "@/lib/validations/enquiry";
import { enquirySchema } from "@/lib/validations/enquiry";
import { cn } from "@/lib/utils";

const selectClass =
  "h-11 w-full rounded-lg border border-brand-line bg-white px-3 text-sm text-brand-ink focus:border-brand-navy focus:outline-none aria-[invalid=true]:border-red-500";

export function EnquiryForm() {
  const [submitted, setSubmitted] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {},
    mode: "onBlur",
  });

  async function onSubmit(data: EnquiryInput) {
    setSubmitted(null);
    const result = await submitEnquiry(data);
    if (result.ok) {
      setSubmitted(result.message);
      reset();
      return;
    }
    setSubmitted(null);
    if (result.fieldErrors) {
      for (const [field, messages] of Object.entries(result.fieldErrors)) {
        if (messages?.[0]) {
          setError(field as keyof EnquiryInput, { type: "server", message: messages[0] });
        }
      }
    }
    setFormError(result.message);
  }

  if (submitted) {
    return (
      <Alert tone="success" title="Enquiry received">
        {submitted}
      </Alert>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {formError ? <Alert tone="error">{formError}</Alert> : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="parentName">
            Parent / guardian name <span className="text-brand-green">*</span>
          </Label>
          <Input
            id="parentName"
            autoComplete="name"
            aria-invalid={Boolean(errors.parentName)}
            aria-describedby={errors.parentName ? "parentName-error" : undefined}
            {...register("parentName")}
          />
          {errors.parentName ? (
            <p id="parentName-error" className="text-sm text-red-700" role="alert">
              {errors.parentName.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="phone">
            Phone number <span className="text-brand-green">*</span>
          </Label>
          <Input
            id="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            {...register("phone")}
          />
          {errors.phone ? (
            <p id="phone-error" className="text-sm text-red-700" role="alert">
              {errors.phone.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="email">Email (optional)</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
          {errors.email ? (
            <p id="email-error" className="text-sm text-red-700" role="alert">
              {errors.email.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="intendedLevel">
            Intended level <span className="text-brand-green">*</span>
          </Label>
          <select
            id="intendedLevel"
            className={selectClass}
            aria-invalid={Boolean(errors.intendedLevel)}
            aria-describedby={errors.intendedLevel ? "intendedLevel-error" : undefined}
            {...register("intendedLevel")}
          >
            <option value="">Select a level</option>
            {intendedLevels.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
          {errors.intendedLevel ? (
            <p id="intendedLevel-error" className="text-sm text-red-700" role="alert">
              {errors.intendedLevel.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="preferredContactMethod">Preferred contact method (optional)</Label>
        <select
          id="preferredContactMethod"
          className={selectClass}
          {...register("preferredContactMethod")}
        >
          <option value="">No preference</option>
          {contactMethods.map((method) => (
            <option key={method} value={method}>
              {method}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="message">Message (optional)</Label>
        <Textarea
          id="message"
          rows={4}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          {...register("message")}
        />
        {errors.message ? (
          <p id="message-error" className="text-sm text-red-700" role="alert">
            {errors.message.message}
          </p>
        ) : null}
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-0 w-0 overflow-hidden">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div className="space-y-2">
        <div className="flex items-start gap-3">
          <input
            id="consentToContact"
            type="checkbox"
            className={cn(
              "mt-1 h-4 w-4 rounded border-brand-line accent-brand-green",
              errors.consentToContact && "border-red-500",
            )}
            aria-invalid={Boolean(errors.consentToContact)}
            aria-describedby={errors.consentToContact ? "consent-error" : undefined}
            {...register("consentToContact")}
          />
          <Label htmlFor="consentToContact" className="font-normal leading-relaxed">
            I agree to be contacted by Glorious Group of Schools about my
            enquiry. <span className="text-brand-green">*</span>
          </Label>
        </div>
        {errors.consentToContact ? (
          <p id="consent-error" className="text-sm text-red-700" role="alert">
            {errors.consentToContact.message}
          </p>
        ) : null}
      </div>

      <p className="text-xs text-slate-500">
        We only use these details to respond to your enquiry. See our{" "}
        <Link href="/privacy" className="underline hover:text-brand-navy">
          privacy notice
        </Link>
        . Do not include unnecessary personal information about your child.
      </p>

      <Button type="submit" variant="green" size="lg" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending…
          </>
        ) : (
          "Send enquiry"
        )}
      </Button>
    </form>
  );
}
