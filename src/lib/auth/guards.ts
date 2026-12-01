import "server-only";
import { redirect } from "next/navigation";
import type { AdminRole } from "@/types/database";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";
import { canManageUsers, parseRole } from "./roles";

export interface AdminSession {
  userId: string;
  email: string;
  role: AdminRole;
  displayName: string;
}

/** Server-side session + role lookup. UI state is never an authorization input. */
export async function getAdminSession(): Promise<AdminSession | null> {
  if (!isSupabaseConfigured()) return null;

  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) return null;

  const { data: profile, error: profileError } = await supabase
    .from("admin_profiles")
    .select("id, display_name, role")
    .eq("id", data.user.id)
    .maybeSingle();

  const role = parseRole(profile?.role);
  if (profileError || !profile || !role) return null;

  return {
    userId: data.user.id,
    email: data.user.email ?? "",
    role,
    displayName: profile.display_name,
  };
}

export async function requireAdmin(): Promise<AdminSession> {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login?reason=unauthorized");
  return session;
}

export async function requireSuperAdmin(): Promise<AdminSession> {
  const session = await requireAdmin();
  if (!canManageUsers(session.role)) redirect("/admin?reason=forbidden");
  return session;
}
