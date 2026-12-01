import "server-only";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database";
import { getSupabaseUrl, hasServiceRoleKey } from "./config";

/**
 * Privileged server-only client. Bypasses RLS by design and must never be
 * called from a browser bundle or exposed through a client component.
 */
export function createAdminClient() {
  if (typeof window !== "undefined") {
    throw new Error("Service-role client cannot be used in the browser");
  }
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!hasServiceRoleKey() || !key) {
    throw new Error("SUPABASE_SERVICE_ROLE_KEY is not configured");
  }

  return createSupabaseClient<Database>(getSupabaseUrl(), key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { headers: { "x-application-name": "glorious-school-cms" } },
  });
}
