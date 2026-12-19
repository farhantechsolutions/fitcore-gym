import "server-only";

import { db } from "@/src/prisma/db";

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
