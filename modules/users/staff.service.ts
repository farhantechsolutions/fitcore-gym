import "server-only";

import { hashPassword } from "@/lib/auth/password";
import type { Role } from "@/lib/auth/types";
import { AppError, isAppError } from "@/lib/errors";
import { recordAuditLog } from "@/modules/audit/audit.service";
import {
  createStaffRow,
  findStaffForUpdate,
  findStaffIdByEmail,
  inStaffTransaction,
  lockActiveOwners,
  updateStaffRow,
} from "./staff.repository";

type CreateStaffInput = {
  name: string;
  email: string;
  role: Role;
  password: string;
};

type UpdateStaffInput = {
  staffId: string;
  name: string;
  role: Role;
};

type SetStaffActiveInput = {
  staffId: string;
  isActive: boolean;
};

type ResetStaffPasswordInput = {
  staffId: string;
  password: string;
};

function isUniqueViolation(error: unknown): boolean {
  if (!error || typeof error !== "object") {
    return false;
  }

  const candidate = error as {
    sqlState?: unknown;
    code?: unknown;
    cause?: unknown;
  };

  if (candidate.sqlState === "23505" || candidate.code === "23505") {
    return true;
  }

  return candidate.cause ? isUniqueViolation(candidate.cause) : false;
}

function conflictEmailError(): AppError {
  return new AppError(
    "CONFLICT",
    "A staff account with this email already exists.",
  );
}

export async function createStaff(
  actorId: string,
  input: CreateStaffInput,
): Promise<{ id: string }> {
  const passwordHash = await hashPassword(input.password);

  try {
    return await inStaffTransaction(async (tx) => {
      const existing = await findStaffIdByEmail(tx, input.email);

      if (existing) {
        throw conflictEmailError();
      }

      const created = await createStaffRow(tx, {
        name: input.name,
        email: input.email,
        passwordHash,
        role: input.role,
      });

      await recordAuditLog(
        {
          userId: actorId,
          action: "staff.created",
          entityType: "User",
          entityId: created.id,
          metadata: {
            name: input.name,
            email: input.email,
            role: input.role,
          },
        },
        tx,
      );

      return { id: created.id };
    });
  } catch (error) {
    if (isAppError(error)) {
      throw error;
    }

    if (isUniqueViolation(error)) {
      throw conflictEmailError();
    }

    throw error;
  }
}

export async function updateStaff(
  actorId: string,
  input: UpdateStaffInput,
): Promise<{ id: string }> {
  return inStaffTransaction(async (tx) => {
    const activeOwners = await lockActiveOwners(tx);
    const target = await findStaffForUpdate(tx, input.staffId);

    if (!target) {
      throw new AppError("NOT_FOUND", "Staff member not found.");
    }

    const nameChanged = target.name !== input.name;
    const roleChanged = target.role !== input.role;

    if (!nameChanged && !roleChanged) {
      return { id: target.id };
    }

    const isRemovingActiveOwner =
      target.role === "OWNER" &&
      target.isActive &&
      input.role !== "OWNER";

    if (isRemovingActiveOwner) {
      const otherActiveOwners = activeOwners.filter(
        (owner) => owner.id !== target.id,
      );

      if (otherActiveOwners.length === 0) {
        throw new AppError(
          "BUSINESS_RULE_VIOLATION",
          "You cannot remove the owner role from the last active owner.",
        );
      }
    }

    const changes: { name?: string; role?: Role } = {};

    if (nameChanged) {
      changes.name = input.name;
    }

    if (roleChanged) {
      changes.role = input.role;
    }

    await updateStaffRow(tx, target.id, changes);

    const changeMetadata: Record<string, { from: string; to: string }> = {};

    if (nameChanged) {
      changeMetadata.name = { from: target.name, to: input.name };
    }

    if (roleChanged) {
      changeMetadata.role = { from: target.role, to: input.role };
    }

    await recordAuditLog(
      {
        userId: actorId,
        action: "staff.updated",
        entityType: "User",
        entityId: target.id,
        metadata: {
          changes: changeMetadata,
        },
      },
      tx,
    );

    return { id: target.id };
  });
}

export async function setStaffActive(
  actorId: string,
  input: SetStaffActiveInput,
): Promise<{ id: string }> {
  if (!input.isActive && input.staffId === actorId) {
    throw new AppError(
      "BUSINESS_RULE_VIOLATION",
      "You cannot deactivate your own account.",
    );
  }

  return inStaffTransaction(async (tx) => {
    const activeOwners = await lockActiveOwners(tx);
    const target = await findStaffForUpdate(tx, input.staffId);

    if (!target) {
      throw new AppError("NOT_FOUND", "Staff member not found.");
    }

    if (target.isActive === input.isActive) {
      return { id: target.id };
    }

    const isDeactivatingLastActiveOwner =
      target.role === "OWNER" &&
      target.isActive &&
      !input.isActive &&
      activeOwners.filter((owner) => owner.id !== target.id).length === 0;

    if (isDeactivatingLastActiveOwner) {
      throw new AppError(
        "BUSINESS_RULE_VIOLATION",
        "You cannot deactivate the last active owner.",
      );
    }

    await updateStaffRow(tx, target.id, { isActive: input.isActive });

    await recordAuditLog(
      {
        userId: actorId,
        action: input.isActive ? "staff.reactivated" : "staff.deactivated",
        entityType: "User",
        entityId: target.id,
        metadata: {
          email: target.email,
          role: target.role,
        },
      },
      tx,
    );

    return { id: target.id };
  });
}

export async function resetStaffPassword(
  actorId: string,
  input: ResetStaffPasswordInput,
): Promise<{ id: string }> {
  const passwordHash = await hashPassword(input.password);

  return inStaffTransaction(async (tx) => {
    const target = await findStaffForUpdate(tx, input.staffId);

    if (!target) {
      throw new AppError("NOT_FOUND", "Staff member not found.");
    }

    await updateStaffRow(tx, target.id, { passwordHash });

    await recordAuditLog(
      {
        userId: actorId,
        action: "staff.password_reset",
        entityType: "User",
        entityId: target.id,
        metadata: {
          email: target.email,
        },
      },
      tx,
    );

    return { id: target.id };
  });
}
