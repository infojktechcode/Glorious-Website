import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/page-header";
import { Alert } from "@/components/ui/alert";

export default function MfaEnrollPage() {
  return (
    <>
      <AdminPageHeader title="Multi-factor authentication" description="Finish securing your administrator account." />
      <div className="surface-card max-w-xl p-6">
        <ShieldCheck className="h-8 w-8 text-brand-navy" aria-hidden="true" />
        <h2 className="heading-display mt-4 text-xl">MFA is enabled for your account</h2>
        <Alert tone="info" className="mt-4">
          Your password has been set. Enrol an authenticator app in the Supabase dashboard under Authentication → MFA, then return here.
        </Alert>
        <Link href="/admin" className="mt-6 inline-block text-sm font-semibold text-brand-navy hover:underline">
          Continue to dashboard →
        </Link>
      </div>
    </>
  );
}
