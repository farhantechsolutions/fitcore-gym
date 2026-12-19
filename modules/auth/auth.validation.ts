import { z } from "zod";
import { PASSWORD_MAX_BYTES, passwordByteLength } from "@/lib/auth/password-limits";
import type { LoginFieldErrors } from "./auth.types";

export const staffEmailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(1, { error: "Enter your email address." })
  .pipe(
    z
      .email({ error: "Enter a valid email address." })
      .max(160, { error: "Keep the email under 160 characters." }),
  );

export const loginSchema = z.object({
  email: staffEmailSchema,
  password: z
    .string()
    .min(1, { error: "Enter your password." })
    .refine((value) => passwordByteLength(value) <= PASSWORD_MAX_BYTES, {
      error: "Password is too long.",
    }),
});

export type LoginInput = z.infer<typeof loginSchema>;

export function loginFieldErrors(error: z.ZodError): LoginFieldErrors {
  const fieldErrors: LoginFieldErrors = {};

  for (const issue of error.issues) {
    const key = issue.path[0];

    if (key === "email" && !fieldErrors.email) {
      fieldErrors.email = issue.message;
    }

    if (key === "password" && !fieldErrors.password) {
      fieldErrors.password = issue.message;
    }
  }

  return fieldErrors;
}

/**
 * Only allow same-site dashboard paths as post-login destinations.
 */
export function safeCallbackUrl(value: unknown): string {
  if (typeof value !== "string") {
    return "/dashboard";
  }

  if (!value.startsWith("/") || value.startsWith("//")) {
    return "/dashboard";
  }

  if (value.startsWith("/login") || value.startsWith("/api/")) {
    return "/dashboard";
  }

  return value;
}
