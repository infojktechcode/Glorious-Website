import { AdminPageHeader } from "@/components/admin/page-header";
import { InviteAdminForm } from "@/components/admin/invite-admin-form";
import { AdminUserActions } from "@/components/admin/admin-user-actions";
import { Badge } from "@/components/ui/badge";
import { requireSuperAdmin } from "@/lib/auth/guards";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  const session = await requireSuperAdmin();
  const supabase = await createClient();
  const { data: profiles } = await supabase
    .from("admin_profiles")
    .select("id, display_name, role, created_at")
    .order("created_at", { ascending: false });

  const admin = createAdminClient();
  const { data: users } = await admin.auth.admin.listUsers({ perPage: 1000 });
  const emailById = new Map((users?.users ?? []).map((user) => [user.id, user.email ?? ""]));
  const isInvited = (id: string) => {
    const user = (users?.users ?? []).find((item) => item.id === id);
    return Boolean(user?.invited_at && !user.last_sign_in_at);
  };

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
            <li key={profile.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
              <div>
                <p className="text-sm font-medium text-brand-deep">{profile.display_name}</p>
                <p className="break-all text-xs text-slate-500">{emailById.get(profile.id) ?? profile.id}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={profile.role === "super_admin" ? "navy" : "neutral"}>
                  {profile.role.replace("_", " ")}
                </Badge>
                <Badge variant={isInvited(profile.id) ? "gold" : "green"}>
                  {isInvited(profile.id) ? "Invited" : "Active"}
                </Badge>
                <AdminUserActions
                  id={profile.id}
                  name={profile.display_name}
                  email={emailById.get(profile.id) ?? ""}
                  isInvited={isInvited(profile.id)}
                  isSelf={profile.id === session.userId}
                />
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
