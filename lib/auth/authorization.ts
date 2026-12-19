import { AppError } from "@/lib/errors";
import { requireActor } from "@/lib/auth/session";
import type { Actor, Role } from "@/lib/auth/types";

export const PERMISSIONS = [
  // Staff, dashboard, and audit
  "staff.read",
  "staff.manage",
  "audit.read",
  "dashboard.view",
  "reports.view",
  "reports.financial.view",
  "data.export",
  // Members and memberships
  "members.read",
  "members.create",
  "members.update",
  "members.status.update",
  "plans.read",
  "plans.manage",
  "memberships.read",
  "memberships.create",
  "memberships.freeze",
  "memberships.cancel",
  // Payments and attendance
  "payments.read",
  "payments.create",
  "payments.void",
  "payments.refund",
  "attendance.read",
  "attendance.checkin",
  "attendance.checkout",
  "attendance.correct",
  // Enquiries and expenses
  "enquiries.read",
  "enquiries.create",
  "enquiries.update",
  "enquiries.convert",
  "expenses.read",
  "expenses.create",
  "expenses.update",
] as const;

export type Permission = (typeof PERMISSIONS)[number];

const OWNER_PERMISSIONS = new Set<Permission>(PERMISSIONS);

const MANAGER_PERMISSIONS = new Set<Permission>(
  PERMISSIONS.filter(
    (permission) =>
      permission !== "staff.manage" &&
      permission !== "audit.read" &&
      permission !== "payments.refund",
  ),
);

const RECEPTIONIST_PERMISSIONS = new Set<Permission>([
  "dashboard.view",
  "members.read",
  "members.create",
  "members.update",
  "plans.read",
  "memberships.read",
  "memberships.create",
  "payments.read",
  "payments.create",
  "attendance.read",
  "attendance.checkin",
  "attendance.checkout",
  "enquiries.read",
  "enquiries.create",
  "enquiries.update",
  "enquiries.convert",
]);

const TRAINER_PERMISSIONS = new Set<Permission>(["dashboard.view"]);

export const ROLE_PERMISSIONS: Record<Role, ReadonlySet<Permission>> = {
  OWNER: OWNER_PERMISSIONS,
  MANAGER: MANAGER_PERMISSIONS,
  RECEPTIONIST: RECEPTIONIST_PERMISSIONS,
  TRAINER: TRAINER_PERMISSIONS,
};

export function hasPermission(role: Role, permission: Permission): boolean {
  return ROLE_PERMISSIONS[role].has(permission);
}

export function assertPermission(actor: Actor, permission: Permission): void {
  if (!hasPermission(actor.role, permission)) {
    throw new AppError(
      "FORBIDDEN",
      "You do not have permission to perform this action.",
    );
  }
}

export async function requirePermission(
  permission: Permission,
): Promise<Actor> {
  const actor = await requireActor();
  assertPermission(actor, permission);
  return actor;
}
