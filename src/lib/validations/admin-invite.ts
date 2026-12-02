import { z } from "zod";

export const adminRoleSchema = z.enum(["super_admin", "content_admin"]);

export const inviteAdminSchema = z.object({
  email: z.email("Enter a valid email address").transform((value) => value.toLowerCase()),
  displayName: z
    .string()
    .trim()
    .min(2, "Display name must be at least 2 characters")
    .max(60, "Display name must be 60 characters or fewer"),
  role: adminRoleSchema,
});

export const setPasswordSchema = z
  .object({
    password: z
      .string()
      .min(10, "Password must be at least 10 characters")
      .regex(/[A-Z]/, "Password must include an uppercase letter")
      .regex(/[a-z]/, "Password must include a lowercase letter")
      .regex(/[0-9]/, "Password must include a number"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type InviteAdminInput = z.infer<typeof inviteAdminSchema>;
export type SetPasswordInput = z.infer<typeof setPasswordSchema>;
