"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert } from "@/components/ui/alert";
import { school } from "@/lib/content/school";
import { setAdminPassword } from "@/features/auth/actions";

const passwordSchema = z
  .string()
  .min(10, "At least 10 characters")
  .regex(/[A-Z]/, "One uppercase letter")
  .regex(/[a-z]/, "One lowercase letter")
  .regex(/[0-9]/, "One number");

const schema = z
  .object({
    password: passwordSchema,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type FormData = z.infer<typeof schema>;

const checks = [
  { label: "At least 10 characters", test: (v: string) => v.length >= 10 },
  { label: "One uppercase letter", test: (v: string) => /[A-Z]/.test(v) },
  { label: "One lowercase letter", test: (v: string) => /[a-z]/.test(v) },
  { label: "One number", test: (v: string) => /[0-9]/.test(v) },
];

export function SetPasswordForm() {
  const router = useRouter();
  const [show, setShow] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema), mode: "onBlur" });
  const password = useWatch({ control, name: "password" }) ?? "";
  const score = checks.filter((c) => c.test(password)).length;

  async function onSubmit(data: FormData) {
    setError(null);
    const result = await setAdminPassword({ password: data.password, confirmPassword: data.confirmPassword });
    if (!result.ok) {
      setError(result.error);
      return;
    }
    router.push(result.next);
    router.refresh();
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-soft px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-7 flex flex-col items-center text-center">
          <Image src="/images/branding/school-logo.jpg" alt="" width={64} height={64} className="h-16 w-16 rounded-full bg-white object-contain" />
          <h1 className="heading-display mt-4 text-2xl text-brand-deep">{school.name}</h1>
        </div>
        <div className="surface-card p-6 sm:p-8">
          <div className="mb-7 text-center">
            <h2 className="heading-display text-2xl sm:text-3xl">Set your password</h2>
            <p className="mt-2 text-sm text-slate-600">
              You&apos;ve been invited to manage the Glorious Group of Schools website
            </p>
          </div>
          {error ? <Alert tone="error" className="mb-4">{error}</Alert> : null}
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
            <div className="space-y-1.5">
              <Label htmlFor="password">New password</Label>
              <div className="relative">
                <Input id="password" type={show ? "text" : "password"} autoComplete="new-password"
                  aria-invalid={!!errors.password} aria-describedby={errors.password ? "password-error" : "password-checks"}
                  {...register("password")} />
                <button type="button" onClick={() => setShow(!show)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-brand-navy"
                  aria-label={show ? "Hide password" : "Show password"}>
                  {show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              {errors.password ? <p id="password-error" className="text-sm text-red-700" role="alert">{errors.password.message}</p> : null}
              <ul id="password-checks" className="mt-2 space-y-1" aria-label="Password requirements">
                {checks.map((c) => (
                  <li key={c.label} className="flex items-center gap-2 text-xs">
                    <span aria-hidden="true" className={`h-2 w-2 rounded-full ${c.test(password) ? "bg-brand-green" : "bg-slate-300"}`} />
                    <span className={c.test(password) ? "text-brand-green-dark" : "text-slate-500"}>{c.label}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200" role="progressbar" aria-valuenow={score} aria-valuemin={0} aria-valuemax={4}>
                <div className={`h-full transition-all duration-300 ${score === 4 ? "bg-brand-green" : score >= 2 ? "bg-brand-gold" : "bg-red-500"}`}
                  style={{ width: `${(score / 4) * 100}%` }} />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="confirmPassword">Confirm password</Label>
              <Input id="confirmPassword" type={show ? "text" : "password"} autoComplete="new-password"
                aria-invalid={!!errors.confirmPassword} aria-describedby={errors.confirmPassword ? "confirm-error" : undefined}
                {...register("confirmPassword")} />
              {errors.confirmPassword ? <p id="confirm-error" className="text-sm text-red-700" role="alert">{errors.confirmPassword.message}</p> : null}
            </div>
            <Button type="submit" variant="green" size="lg" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? "Setting password…" : "Set password and continue"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
