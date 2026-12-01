/** Public configuration only. No secret values are exported from this module. */

function env(name: string): string {
  return process.env[name]?.trim() ?? "";
}

export function getSupabaseUrl(): string {
  return env("NEXT_PUBLIC_SUPABASE_URL");
}

export function getSupabaseAnonKey(): string {
  return env("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY") || env("NEXT_PUBLIC_SUPABASE_ANON_KEY");
}

export function isSupabaseConfigured(): boolean {
  return Boolean(getSupabaseUrl() && getSupabaseAnonKey());
}

export function hasServiceRoleKey(): boolean {
  if (typeof window !== "undefined") return false;
  return Boolean(env("SUPABASE_SERVICE_ROLE_KEY"));
}
