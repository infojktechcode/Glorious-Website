import { describe, expect, it, vi, beforeEach } from "vitest";

const mocks = vi.hoisted(() => ({
  requireSuperAdmin: vi.fn(),
  requireAdmin: vi.fn(),
  listUsers: vi.fn(),
  inviteUserByEmail: vi.fn(),
  deleteUser: vi.fn(),
  getUserById: vi.fn(),
  from: vi.fn(),
  assertSameOrigin: vi.fn(),
}));

vi.mock("@/lib/auth/guards", () => ({
  requireSuperAdmin: mocks.requireSuperAdmin,
  requireAdmin: mocks.requireAdmin,
}));
vi.mock("@/lib/auth/roles", () => ({ canManageUsers: () => true }));
vi.mock("@/lib/security/request", () => ({ assertSameOrigin: mocks.assertSameOrigin }));
vi.mock("@/lib/supabase/admin", () => ({
  createAdminClient: () => ({
    auth: {
      admin: {
        listUsers: mocks.listUsers,
        inviteUserByEmail: mocks.inviteUserByEmail,
        deleteUser: mocks.deleteUser,
        getUserById: mocks.getUserById,
      },
    },
    from: mocks.from,
  }),
}));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));

describe("admin permission enforcement", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.assertSameOrigin.mockResolvedValue(undefined);
    mocks.requireSuperAdmin.mockResolvedValue({ userId: "caller-id", role: "super_admin" });
  });

  it("a content admin cannot invite (guard rejects before action body)", async () => {
    mocks.requireSuperAdmin.mockImplementation(() => { throw new Error("forbidden"); });
    const { inviteAdminUser } = await import("@/features/content/actions");
    await expect(inviteAdminUser({ email: "a@b.com", displayName: "Name", role: "content_admin" })).rejects.toThrow();
    expect(mocks.inviteUserByEmail).not.toHaveBeenCalled();
  });

  it("a content admin cannot delete", async () => {
    mocks.requireSuperAdmin.mockImplementation(() => { throw new Error("forbidden"); });
    const { deleteAdminUser } = await import("@/features/content/actions");
    await expect(deleteAdminUser("00000000-0000-4000-8000-000000000001")).rejects.toThrow();
    expect(mocks.deleteUser).not.toHaveBeenCalled();
  });

  it("super admin cannot delete themselves", async () => {
    const { deleteAdminUser } = await import("@/features/content/actions");
    const result = await deleteAdminUser("caller-id");
    expect(result.ok).toBe(false);
    expect(mocks.deleteUser).not.toHaveBeenCalled();
  });

  it("invite rejects a duplicate email", async () => {
    mocks.listUsers.mockResolvedValue({ data: { users: [{ id: "x", email: "taken@example.com" }] }, error: null });
    const { inviteAdminUser } = await import("@/features/content/actions");
    const result = await inviteAdminUser({ email: "taken@example.com", displayName: "Name", role: "content_admin" });
    expect(result.ok).toBe(false);
    expect(mocks.inviteUserByEmail).not.toHaveBeenCalled();
  });

  it("invite rejects an invalid role", async () => {
    const { inviteAdminUser } = await import("@/features/content/actions");
    const result = await inviteAdminUser({ email: "a@b.com", displayName: "Name", role: "owner" as never });
    expect(result.ok).toBe(false);
    expect(mocks.inviteUserByEmail).not.toHaveBeenCalled();
  });
});
