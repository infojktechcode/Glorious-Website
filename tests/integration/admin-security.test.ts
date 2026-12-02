import { describe, expect, it, vi, beforeEach } from "vitest";

const mocks = vi.hoisted(() => ({
  getUser: vi.fn(),
  updateUser: vi.fn(),
  requireSuperAdmin: vi.fn(),
  deleteUser: vi.fn(),
  from: vi.fn(),
  assertSameOrigin: vi.fn(),
  isSupabaseConfigured: vi.fn(() => true),
}));

vi.mock("@/lib/security/request", () => ({ assertSameOrigin: mocks.assertSameOrigin }));
vi.mock("@/lib/supabase/config", () => ({ isSupabaseConfigured: mocks.isSupabaseConfigured }));
vi.mock("@/lib/supabase/server", () => ({
  createClient: () => ({ auth: { getUser: mocks.getUser, updateUser: mocks.updateUser } }),
}));
vi.mock("@/lib/auth/guards", () => ({
  requireSuperAdmin: mocks.requireSuperAdmin,
  requireAdmin: vi.fn(),
}));
vi.mock("@/lib/auth/roles", () => ({ canManageUsers: () => true }));
vi.mock("@/lib/supabase/admin", () => ({
  createAdminClient: () => ({
    auth: { admin: { deleteUser: mocks.deleteUser } },
    from: mocks.from,
  }),
}));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));

describe("setAdminPassword", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.assertSameOrigin.mockResolvedValue(undefined);
    mocks.getUser.mockResolvedValue({ data: { user: { id: "u", factors: [] } }, error: null });
    mocks.updateUser.mockResolvedValue({ error: null });
  });

  it("rejects a weak password", async () => {
    const { setAdminPassword } = await import("@/features/auth/actions");
    const result = await setAdminPassword({ password: "weak", confirmPassword: "weak" });
    expect(result.ok).toBe(false);
    expect(mocks.updateUser).not.toHaveBeenCalled();
  });

  it("rejects mismatched confirmation", async () => {
    const { setAdminPassword } = await import("@/features/auth/actions");
    const result = await setAdminPassword({ password: "StrongPass123", confirmPassword: "OtherPass123" });
    expect(result.ok).toBe(false);
    expect(mocks.updateUser).not.toHaveBeenCalled();
  });

  it("sends MFA users to enrolment", async () => {
    mocks.getUser.mockResolvedValue({ data: { user: { id: "u", factors: [{ factor_type: "totp" }] } }, error: null });
    const { setAdminPassword } = await import("@/features/auth/actions");
    const result = await setAdminPassword({ password: "StrongPass123", confirmPassword: "StrongPass123" });
    expect(result).toEqual({ ok: true, next: "/admin/mfa-enroll" });
  });
});

describe("deleteAdminUser last super admin", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.assertSameOrigin.mockResolvedValue(undefined);
    mocks.requireSuperAdmin.mockResolvedValue({ userId: "caller", role: "super_admin" });
  });

  it("refuses to delete the last super admin", async () => {
    const eqTarget = vi.fn().mockReturnValue({
      maybeSingle: vi.fn().mockResolvedValue({ data: { role: "super_admin" }, error: null }),
      then: (resolve: (v: unknown) => unknown) => Promise.resolve({ count: 1, error: null }).then(resolve),
    });
    mocks.from.mockReturnValue({ select: () => ({ eq: eqTarget }), delete: () => ({ eq: vi.fn() }) });
    const { deleteAdminUser } = await import("@/features/content/actions");
    const result = await deleteAdminUser("00000000-0000-4000-8000-000000000001");
    expect(result.ok).toBe(false);
    expect(mocks.deleteUser).not.toHaveBeenCalled();
  });
});
