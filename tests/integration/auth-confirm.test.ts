import { describe, expect, it, vi, beforeEach } from "vitest";

const mocks = vi.hoisted(() => ({
  verifyOtp: vi.fn(),
  getUser: vi.fn(),
  getPublicSettings: vi.fn(),
  cookies: vi.fn(),
}));

vi.mock("@/lib/supabase/config", () => ({
  getSupabaseUrl: () => "https://example.supabase.co",
  getSupabaseAnonKey: () => "public-key",
  isSupabaseConfigured: () => true,
}));

vi.mock("@supabase/ssr", () => ({
  createServerClient: () => ({
    auth: {
      verifyOtp: mocks.verifyOtp,
      getUser: mocks.getUser,
    },
  }),
}));

vi.mock("next/headers", () => ({
  cookies: () => Promise.resolve({ getAll: () => [], set: () => {} }),
}));

describe("/auth/confirm route handler", () => {
  beforeEach(() => vi.clearAllMocks());

  it("redirects to set-password for a valid invite token", async () => {
    mocks.verifyOtp.mockResolvedValue({ error: null });
    const { GET } = await import("@/app/auth/confirm/route");
    const res = await GET(new Request("https://example.com/auth/confirm?token_hash=abc123&type=invite"));
    expect(res.status).toBe(307);
    expect(res.headers.get("location")).toContain("/admin/set-password");
    expect(mocks.verifyOtp).toHaveBeenCalledWith({ type: "invite", token_hash: "abc123" });
  });

  it("redirects to login for an invalid token", async () => {
    mocks.verifyOtp.mockResolvedValue({ error: new Error("expired") });
    const { GET } = await import("@/app/auth/confirm/route");
    const res = await GET(new Request("https://example.com/auth/confirm?token_hash=bad&type=invite"));
    expect(res.headers.get("location")).toContain("/admin/login?error=invite_expired");
  });

  it("redirects to login when type is not invite", async () => {
    const { GET } = await import("@/app/auth/confirm/route");
    const res = await GET(new Request("https://example.com/auth/confirm?token_hash=abc&type=signup"));
    expect(res.headers.get("location")).toContain("/admin/login?error=invite_expired");
    expect(mocks.verifyOtp).not.toHaveBeenCalled();
  });
});
