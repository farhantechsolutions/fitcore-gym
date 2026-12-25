"use server";

import { revalidatePath } from "next/cache";
import { requirePermission } from "@/lib/auth/authorization";
import { isAppError } from "@/lib/errors";
import {
  createStaff,
  resetStaffPassword,
  setStaffActive,
  updateStaff,
} from "./staff.service";
import type { StaffActionResult } from "./staff.types";
import {
  createStaffSchema,
  fieldErrorsFromZod,
  resetStaffPasswordSchema,
  setStaffActiveSchema,
  updateStaffSchema,
} from "./staff.validation";

function validationFailure(
  fieldErrors: Record<string, string[]>,
): StaffActionResult<never> {
  return {
    success: false,
    error: {
      code: "VALIDATION_ERROR",
      message: "Check the highlighted fields and try again.",
      fieldErrors,
    },
  };
}

function actionFailure(
  error: unknown,
  context: string,
): StaffActionResult<never> {
  if (isAppError(error)) {
    return {
      success: false,
      error: {
        code: error.code,
        message: error.message,
      },
    };
  }

  console.error(`${context} failed`, error);

  return {
    success: false,
    error: {
      code: "INTERNAL_ERROR",
      message: "Something went wrong. Please try again.",
    },
  };
}

export async function createStaffAction(
  input: unknown,
): Promise<StaffActionResult<{ id: string }>> {
  try {
    const actor = await requirePermission("staff.manage");
    const parsed = createStaffSchema.safeParse(input);

    if (!parsed.success) {
      return validationFailure(fieldErrorsFromZod(parsed.error));
    }

    const data = await createStaff(actor.id, parsed.data);
    revalidatePath("/dashboard/staff");

    return { success: true, data };
  } catch (error) {
    return actionFailure(error, "createStaffAction");
  }
}

export async function updateStaffAction(
  input: unknown,
): Promise<StaffActionResult<{ id: string }>> {
  try {
    const actor = await requirePermission("staff.manage");
    const parsed = updateStaffSchema.safeParse(input);

    if (!parsed.success) {
      return validationFailure(fieldErrorsFromZod(parsed.error));
    }

    const data = await updateStaff(actor.id, parsed.data);
    revalidatePath("/dashboard/staff");

    return { success: true, data };
  } catch (error) {
    return actionFailure(error, "updateStaffAction");
  }
}

export async function setStaffActiveAction(
  input: unknown,
): Promise<StaffActionResult<{ id: string }>> {
  try {
    const actor = await requirePermission("staff.manage");
    const parsed = setStaffActiveSchema.safeParse(input);

    if (!parsed.success) {
      return validationFailure(fieldErrorsFromZod(parsed.error));
    }

    const data = await setStaffActive(actor.id, parsed.data);
    revalidatePath("/dashboard/staff");

    return { success: true, data };
  } catch (error) {
    return actionFailure(error, "setStaffActiveAction");
  }
}

export async function resetStaffPasswordAction(
  input: unknown,
): Promise<StaffActionResult<{ id: string }>> {
  try {
    const actor = await requirePermission("staff.manage");
    const parsed = resetStaffPasswordSchema.safeParse(input);

    if (!parsed.success) {
      return validationFailure(fieldErrorsFromZod(parsed.error));
    }

    const data = await resetStaffPassword(actor.id, parsed.data);
    revalidatePath("/dashboard/staff");

    return { success: true, data };
  } catch (error) {
    return actionFailure(error, "resetStaffPasswordAction");
  }
}
