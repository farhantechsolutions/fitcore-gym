import "server-only";

import { or } from "@prisma/orm-postgres/orm-client";
import type { Role } from "@/lib/auth/types";
import { db } from "@/src/prisma/db";
import type { StaffListItem, StaffListParams } from "./staff.types";

export async function findStaffByEmail(email: string) {
  return db.orm.public.User
    .select("id", "name", "email", "passwordHash", "role", "isActive")
    .where({ email })
    .first();
}

export async function findStaffById(id: string) {
  return db.orm.public.User
    .select("id", "name", "email", "role", "isActive")
    .where({ id })
    .first();
}

type StaffRow = {
  id: string;
  name: string;
  email: string;
  role: Role;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
};

function toStaffListItem(row: StaffRow): StaffListItem {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role,
    isActive: row.isActive,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

export async function listStaff(params: StaffListParams): Promise<{
  items: StaffListItem[];
  total: number;
}> {
  let filtered = db.orm.public.User;

  if (params.role) {
    filtered = filtered.where({ role: params.role });
  }

  if (params.status) {
    filtered = filtered.where({ isActive: params.status === "ACTIVE" });
  }

  if (params.search) {
    const pattern = `%${params.search}%`;
    filtered = filtered.where((user) =>
      or(user.name.ilike(pattern), user.email.ilike(pattern)),
    );
  }

  const offset = (params.page - 1) * params.pageSize;

  const [rows, totals] = await Promise.all([
    filtered
      .select(
        "id",
        "name",
        "email",
        "role",
        "isActive",
        "createdAt",
        "updatedAt",
      )
      .orderBy([(user) => user.name.asc(), (user) => user.id.asc()])
      .limit(params.pageSize)
      .offset(offset)
      .all(),
    filtered.aggregate((aggregate) => ({
      count: aggregate.count(),
    })),
  ]);

  return {
    items: rows.map(toStaffListItem),
    total: totals.count,
  };
}

export async function findStaffDetail(
  id: string,
): Promise<StaffListItem | null> {
  const row = await db.orm.public.User
    .select(
      "id",
      "name",
      "email",
      "role",
      "isActive",
      "createdAt",
      "updatedAt",
    )
    .where({ id })
    .first();

  return row ? toStaffListItem(row) : null;
}
