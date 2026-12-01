import { AdminPageHeader } from "@/components/admin/page-header";
import { InviteAdminForm } from "@/components/admin/invite-admin-form";
import { Badge } from "@/components/ui/badge";
import { requireSuperAdmin } from "@/lib/auth/guards";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  await requireSuperAdmin();
  const supabase = await createClient();
  const { data: profiles } = await supabase
    .from("admin_profiles")
    .select("id, display_name, role, created_at")
    .order("created_at", { ascending: false });

  return (
    <>
      <AdminPageHeader
        title="Admin users"
        description="Invite staff and assign roles. There is no public admin registration."
      />
      <InviteAdminForm />

      <section className="surface-card mt-7 p-5">
        <h2 className="text-lg font-semibold text-brand-deep">Current administrators</h2>
        <ul className="mt-4 divide-y divide-brand-line">
          {(profiles ?? []).map((profile) => (
            <li key={profile.id} className="flex items-center justify-between gap-3 py-3">
              <div>
                <p className="text-sm font-medium text-brand-deep">{profile.display_name}</p>
                <p className="break-all text-xs text-slate-500">{profile.id}</p>
              </div>
              <Badge variant={profile.role === "super_admin" ? "navy" : "neutral"}>
                {profile.role.replace("_", " ")}
              </Badge>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
