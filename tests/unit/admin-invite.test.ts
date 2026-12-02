import { describe, expect, it } from "vitest";
import { inviteAdminSchema, setPasswordSchema } from "@/lib/validations/admin-invite";

describe("inviteAdminSchema", () => {
  it("accepts a valid invite and lowercases the email", () => {
    const result = inviteAdminSchema.safeParse({
      email: "New.Admin@Example.com",
      displayName: "New Admin",
      role: "content_admin",
    });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.email).toBe("new.admin@example.com");
  });

  it("rejects an invalid email", () => {
    expect(inviteAdminSchema.safeParse({ email: "bad", displayName: "Name", role: "content_admin" }).success).toBe(false);
  });

  it("rejects a display name outside 2–60 characters", () => {
    expect(inviteAdminSchema.safeParse({ email: "a@b.com", displayName: "A", role: "content_admin" }).success).toBe(false);
    expect(inviteAdminSchema.safeParse({ email: "a@b.com", displayName: "x".repeat(61), role: "content_admin" }).success).toBe(false);
  });

  it("rejects an invalid role", () => {
    expect(inviteAdminSchema.safeParse({ email: "a@b.com", displayName: "Name", role: "owner" }).success).toBe(false);
  });
});

describe("setPasswordSchema", () => {
  const strong = "StrongPass123";
  it("accepts a strong matching password", () => {
    expect(setPasswordSchema.safeParse({ password: strong, confirmPassword: strong }).success).toBe(true);
  });

  it("rejects a weak password", () => {
    expect(setPasswordSchema.safeParse({ password: "short", confirmPassword: "short" }).success).toBe(false);
    expect(setPasswordSchema.safeParse({ password: "nouppercase123", confirmPassword: "nouppercase123" }).success).toBe(false);
    expect(setPasswordSchema.safeParse({ password: "NOLOWERCASE123", confirmPassword: "NOLOWERCASE123" }).success).toBe(false);
    expect(setPasswordSchema.safeParse({ password: "NoNumbersHere", confirmPassword: "NoNumbersHere" }).success).toBe(false);
  });

  it("rejects mismatched confirmation", () => {
    expect(setPasswordSchema.safeParse({ password: strong, confirmPassword: "Different123" }).success).toBe(false);
  });
});
