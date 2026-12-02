import { NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { getSupabaseAnonKey, getSupabaseUrl, isSupabaseConfigured } from "@/lib/supabase/config";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const token_hash = searchParams.get("token_hash");
  const type = searchParams.get("type");

  if (!isSupabaseConfigured() || !token_hash || type !== "invite") {
    const loginUrl = new URL("/admin/login", request.url);
    loginUrl.searchParams.set("error", "invite_expired");
    return NextResponse.redirect(loginUrl);
  }

  const cookieStore = await cookies();
  const supabase = createServerClient(
    getSupabaseUrl(),
    getSupabaseAnonKey(),
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, {
              ...options,
              httpOnly: true,
              sameSite: "lax",
              secure: process.env.NODE_ENV === "production",
              path: "/",
            });
          }
        },
      },
    }
  );

  const { error } = await supabase.auth.verifyOtp({
    type: "invite",
    token_hash,
  });

  if (error) {
    const loginUrl = new URL("/admin/login", request.url);
    loginUrl.searchParams.set("error", "invite_expired");
    return NextResponse.redirect(loginUrl);
  }

  const setPasswordUrl = new URL("/admin/set-password", request.url);
  return NextResponse.redirect(setPasswordUrl);
}