"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { assertSameOrigin } from "@/lib/security/request";
import { setPasswordSchema } from "@/lib/validations/admin-invite";

const credentialsSchema = z.object({
  email: z.email("Enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters").max(128),
});

export type SignInResult = { ok: true } | { ok: false; error: string };

export async function signIn(input: unknown): Promise<SignInResult> {
  await assertSameOrigin();

  if (!isSupabaseConfigured()) {
    return { ok: false, error: "Supabase is not configured on this deployment." };
  }

  const parsed = credentialsSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Enter a valid email address and password." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) {
    return { ok: false, error: "Invalid email or password." };
  }

  return { ok: true };
}

export type SetPasswordResult =
  | { ok: true; next: string }
  | { ok: false; error: string };

/** Used only from the invite flow. The session cookie proves the invite. */
export async function setAdminPassword(input: unknown): Promise<SetPasswordResult> {
  await assertSameOrigin();
  if (!isSupabaseConfigured()) return { ok: false, error: "Supabase is not configured." };

  const parsed = setPasswordSchema.safeParse(input);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return { ok: false, error: first?.message ?? "Check your passwords." };
  }

  const supabase = await createClient();
  const { data: { user }, error: userError } = await supabase.auth.getUser();
  if (userError || !user) return { ok: false, error: "Your invitation is no longer valid. Request a new one." };

  const { error } = await supabase.auth.updateUser({ password: parsed.data.password });
  if (error) return { ok: false, error: "We could not set your password. Please request a new invitation." };

  const enrolled = user.factors?.some((factor) => factor.factor_type === "totp");
  return { ok: true, next: enrolled ? "/admin/mfa-enroll" : "/admin" };
}

export async function signOut(): Promise<void> {
  await assertSameOrigin();
  if (!isSupabaseConfigured()) redirect("/admin/login");
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}
