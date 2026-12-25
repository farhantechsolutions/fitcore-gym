import "server-only";

import type { Role } from "@/lib/auth/types";
import { db } from "@/src/prisma/db";

export type StaffDbClient = Pick<typeof db, "orm">;

export async function inStaffTransaction<T>(
  fn: (tx: StaffDbClient) => Promise<T>,
): Promise<T> {
  return db.transaction(async (tx) => fn(tx));
}

export async function findStaffIdByEmail(
  client: StaffDbClient,
  email: string,
): Promise<{ id: string } | null> {
  return client.orm.public.User
    .select("id")
    .where({ email })
    .first();
}

export async function createStaffRow(
  client: StaffDbClient,
  data: {
    name: string;
    email: string;
    passwordHash: string;
    role: Role;
  },
): Promise<{ id: string }> {
  return client.orm.public.User
    .select("id")
    .create({
      name: data.name,
      email: data.email,
      passwordHash: data.passwordHash,
      role: data.role,
      isActive: true,
    });
}

/**
 * Locks all active owner rows in a stable order so concurrent role changes
 * and deactivations cannot remove the last active owner.
 */
export async function lockActiveOwners(
  client: StaffDbClient,
): Promise<Array<{ id: string }>> {
  return client.orm.public.User
    .select("id")
    .where({ role: "OWNER", isActive: true })
    .orderBy((user) => user.id.asc())
    .forUpdate()
    .all();
}

export async function findStaffForUpdate(
  client: StaffDbClient,
  id: string,
): Promise<{
  id: string;
  name: string;
  email: string;
  role: Role;
  isActive: boolean;
} | null> {
  return client.orm.public.User
    .select("id", "name", "email", "role", "isActive")
    .where({ id })
    .forUpdate()
    .first();
}

export async function updateStaffRow(
  client: StaffDbClient,
  id: string,
  changes: {
    name?: string;
    role?: Role;
    isActive?: boolean;
    passwordHash?: string;
  },
): Promise<{ id: string } | null> {
  return client.orm.public.User
    .where({ id })
    .select("id")
    .update(changes);
}
