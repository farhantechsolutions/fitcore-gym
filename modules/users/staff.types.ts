import type { Role } from "@/lib/auth/types";
import type { ErrorCode } from "@/lib/errors";

export const STAFF_ROLES = [
  "OWNER",
  "MANAGER",
  "RECEPTIONIST",
  "TRAINER",
] as const satisfies readonly Role[];

export const ROLE_LABELS: Record<Role, string> = {
  OWNER: "Owner",
  MANAGER: "Manager",
  RECEPTIONIST: "Receptionist",
  TRAINER: "Trainer",
};

export type StaffRoleFilter = Role | "ALL";
export type StaffStatusFilter = "ALL" | "ACTIVE" | "INACTIVE";

export type StaffListParams = {
  page: number;
  pageSize: number;
  search: string;
  role?: Role;
  status?: "ACTIVE" | "INACTIVE";
};

export type StaffListItem = {
  id: string;
  name: string;
  email: string;
  role: Role;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

export type StaffActionError = {
  code: ErrorCode;
  message: string;
  fieldErrors?: Record<string, string[]>;
};

export type StaffActionResult<T = null> =
  | { success: true; data: T }
  | { success: false; error: StaffActionError };
