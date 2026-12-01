import { describe, expect, it } from "vitest";
import {
  canManageContent,
  canManageEnquiries,
  canManageSettings,
  canManageUsers,
  parseRole,
} from "@/lib/auth/roles";

describe("role parsing and permissions", () => {
  it("only accepts known roles", () => {
    expect(parseRole("super_admin")).toBe("super_admin");
    expect(parseRole("content_admin")).toBe("content_admin");
    expect(parseRole("admin")).toBeNull();
    expect(parseRole(null)).toBeNull();
    expect(parseRole({ role: "super_admin" })).toBeNull();
  });

  it("lets both roles manage content and enquiries", () => {
    expect(canManageContent("super_admin")).toBe(true);
    expect(canManageContent("content_admin")).toBe(true);
    expect(canManageEnquiries("content_admin")).toBe(true);
  });

  it("restricts user and settings management to super admins", () => {
    expect(canManageUsers("super_admin")).toBe(true);
    expect(canManageUsers("content_admin")).toBe(false);
    expect(canManageSettings("content_admin")).toBe(false);
  });
});
