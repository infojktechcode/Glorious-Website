import { NextResponse } from "next/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const runtime = "nodejs";

export function GET() {
  return NextResponse.json({
    status: "ok",
    backend: isSupabaseConfigured() ? "supabase-configured" : "static-content-only",
  });
}
