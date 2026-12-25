import { z } from "zod";
import {
  getPasswordPolicyError,
  PASSWORD_MAX_BYTES,
  passwordByteLength,
} from "@/lib/auth/password-limits";
import { STAFF_ROLES, type StaffListParams } from "./staff.types";

const staffNameSchema = z
  .string()
  .trim()
  .min(2, { error: "Enter the staff member's name." })
  .max(100, { error: "Keep the name under 100 characters." });

const staffEmailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(1, { error: "Enter an email address." })
  .pipe(
    z
      .email({ error: "Enter a valid email address." })
      .max(160, { error: "Keep the email under 160 characters." }),
  );

const staffRoleSchema = z.enum(STAFF_ROLES, {
  error: "Select a valid role.",
});

const staffPasswordSchema = z
  .string()
  .min(1, { error: "Enter a password." })
  .superRefine((value, ctx) => {
    const policyError = getPasswordPolicyError(value);

    if (policyError) {
      ctx.addIssue({ code: "custom", message: policyError });
    }
  });

const newPasswordSchema = z
  .string()
  .min(1, { error: "Enter a new password." })
  .superRefine((value, ctx) => {
    const policyError = getPasswordPolicyError(value);

    if (policyError) {
      ctx.addIssue({ code: "custom", message: policyError });
    }
  });

const staffIdSchema = z.uuid({ error: "Invalid staff member." });

const confirmPasswordSchema = z
  .string()
  .min(1, { error: "Confirm the password." })
  .refine((value) => passwordByteLength(value) <= PASSWORD_MAX_BYTES, {
    error: `Password must be at most ${PASSWORD_MAX_BYTES} bytes.`,
  });

export const createStaffSchema = z.object({
  name: staffNameSchema,
  email: staffEmailSchema,
  role: staffRoleSchema,
  password: staffPasswordSchema,
});

export const createStaffFormSchema = createStaffSchema
  .extend({
    confirmPassword: confirmPasswordSchema,
  })
  .refine((values) => values.password === values.confirmPassword, {
    path: ["confirmPassword"],
    error: "Passwords do not match.",
  });

export const updateStaffSchema = z.object({
  staffId: staffIdSchema,
  name: staffNameSchema,
  role: staffRoleSchema,
});

export const updateStaffFormSchema = z.object({
  name: staffNameSchema,
  role: staffRoleSchema,
});

export type CreateStaffFormValues = z.infer<typeof createStaffFormSchema>;
export type UpdateStaffFormValues = z.infer<typeof updateStaffFormSchema>;
export type ResetStaffPasswordFormValues = z.infer<
  typeof resetStaffPasswordFormSchema
>;

export const setStaffActiveSchema = z.object({
  staffId: staffIdSchema,
  isActive: z.boolean({ error: "Choose whether the account is active." }),
});

export const resetStaffPasswordSchema = z.object({
  staffId: staffIdSchema,
  password: newPasswordSchema,
});

export const resetStaffPasswordFormSchema = z
  .object({
    password: newPasswordSchema,
    confirmPassword: confirmPasswordSchema,
  })
  .refine((values) => values.password === values.confirmPassword, {
    path: ["confirmPassword"],
    error: "Passwords do not match.",
  });

function firstValue(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

const pageSchema = z.coerce.number().int().min(1);
const pageSizeSchema = z.coerce.number().int().min(1).max(100);
const statusFilterSchema = z.enum(["ACTIVE", "INACTIVE"]);

export function parseStaffListParams(
  params: Record<string, string | string[] | undefined>,
): StaffListParams {
  const rawPage = firstValue(params.page);
  const rawPageSize = firstValue(params.pageSize);
  const rawSearch = firstValue(params.q);
  const rawRole = firstValue(params.role);
  const rawStatus = firstValue(params.status);

  const parsedPage = pageSchema.safeParse(rawPage);
  const parsedPageSize = pageSizeSchema.safeParse(rawPageSize);
  const parsedRole = staffRoleSchema.safeParse(rawRole);
  const parsedStatus = statusFilterSchema.safeParse(rawStatus);

  return {
    page: parsedPage.success ? parsedPage.data : 1,
    pageSize: parsedPageSize.success ? parsedPageSize.data : 20,
    search: rawSearch ? rawSearch.trim().slice(0, 100) : "",
    role: parsedRole.success ? parsedRole.data : undefined,
    status: parsedStatus.success ? parsedStatus.data : undefined,
  };
}

export function fieldErrorsFromZod(
  error: z.ZodError,
): Record<string, string[]> {
  const fieldErrors: Record<string, string[]> = {};

  for (const issue of error.issues) {
    const key = issue.path.join(".") || "form";
    const existing = fieldErrors[key];

    if (existing) {
      existing.push(issue.message);
    } else {
      fieldErrors[key] = [issue.message];
    }
  }

  return fieldErrors;
}
