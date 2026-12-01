import type { AdminRole } from "@/types/database";

/** Never trust a client-supplied role; normalize against a strict allowlist. */
export function parseRole(value: unknown): AdminRole | null {
  return value === "super_admin" || value === "content_admin" ? value : null;
}

export function canManageContent(role: AdminRole): boolean {
  return role === "super_admin" || role === "content_admin";
}

export function canManageEnquiries(role: AdminRole): boolean {
  return canManageContent(role);
}

export function canManageUsers(role: AdminRole): boolean {
  return role === "super_admin";
}

export function canManageSettings(role: AdminRole): boolean {
  return role === "super_admin";
}
