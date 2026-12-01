"use client";

import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "@/types/database";
import { getSupabaseAnonKey, getSupabaseUrl } from "./config";

/** Browser client. Only the public anon/publishable key is used here. */
export function createClient() {
  return createBrowserClient<Database>(
    getSupabaseUrl(),
    getSupabaseAnonKey(),
    { cookieOptions: { sameSite: "lax", secure: process.env.NODE_ENV === "production" } },
  );
}
