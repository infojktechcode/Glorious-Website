import Link from "next/link";
import { AdminPageHeader } from "@/components/admin/page-header";
import { EnquiryStatusSelect } from "@/components/admin/enquiry-status-select";
import { EmptyState } from "@/components/shared/empty-state";
import { Badge } from "@/components/ui/badge";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

function formatDate(value: string): string {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleString("en-KE", { dateStyle: "medium", timeStyle: "short" });
}

export default async function AdminEnquiriesPage() {
  const supabase = await createClient();
  const { data: enquiries } = await supabase
    .from("admissions_enquiries")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <>
      <AdminPageHeader
        title="Admissions enquiries"
        description="Review enquiries and update their status. Personal details are visible only to authorised staff."
      />

      {enquiries && enquiries.length > 0 ? (
        <div className="surface-card overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-brand-soft text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-4 py-3">Parent / guardian</th>
                <th className="px-4 py-3">Contact</th>
                <th className="px-4 py-3">Level</th>
                <th className="px-4 py-3">Received</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-line">
              {enquiries.map((item) => (
                <tr key={item.id}>
                  <td className="px-4 py-3 font-medium text-brand-deep">
                    {item.parent_name}
                    {item.message ? (
                      <p className="mt-1 max-w-xs truncate text-xs font-normal text-slate-500">
                        {item.message}
                      </p>
                    ) : null}
                  </td>
                  <td className="px-4 py-3">
                    <a href={`tel:${item.phone}`} className="text-brand-navy hover:underline">
                      {item.phone}
                    </a>
                    {item.email ? (
                      <a href={`mailto:${item.email}`} className="mt-1 block break-all text-xs text-brand-navy hover:underline">
                        {item.email}
                      </a>
                    ) : null}
                  </td>
                  <td className="px-4 py-3">{item.intended_level}</td>
                  <td className="px-4 py-3 text-slate-500">{formatDate(item.created_at)}</td>
                  <td className="px-4 py-3">
                    <EnquiryStatusSelect id={item.id} status={item.status} />
                    <Badge variant="neutral" className="mt-2">
                      Consent given
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <EmptyState
          title="No enquiries yet"
          description="Submitted enquiries will appear here for staff review."
        />
      )}

      <p className="mt-5 text-xs text-slate-500">
        <Link href="/privacy" className="underline">
          Privacy notice
        </Link>{" "}
        — consent wording requires school approval before launch.
      </p>
    </>
  );
}
