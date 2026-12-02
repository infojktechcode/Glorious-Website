import Image from "next/image";
import Link from "next/link";
import { Alert } from "@/components/ui/alert";
import { LoginForm } from "@/components/admin/login-form";
import { school } from "@/lib/content/school";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const configured = isSupabaseConfigured();
  const { error } = await searchParams;

  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-deep px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-7 flex flex-col items-center text-center">
          <Image
            src="/images/branding/school-logo.jpg"
            alt=""
            width={64}
            height={64}
            className="h-16 w-16 rounded-full bg-white object-contain"
          />
          <h1 className="heading-display mt-4 text-2xl text-white">Staff sign in</h1>
          <p className="mt-1 text-sm text-brand-soft/80">{school.name}</p>
        </div>

        <div className="surface-card p-6 sm:p-8">
          {error === "invite_expired" ? (
            <Alert tone="error" title="Invitation expired">
              This invitation link is invalid or has expired. Ask an administrator to resend your invitation.
            </Alert>
          ) : null}
          {configured ? (
            <LoginForm />
          ) : (
            <Alert tone="warning" title="Backend not configured">
              Set the Supabase environment variables to enable staff sign-in.
              See the README for setup steps.
            </Alert>
          )}
          <p className="mt-6 text-center text-xs text-slate-500">
            <Link href="/" className="text-brand-navy underline">
              Return to the public website
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
