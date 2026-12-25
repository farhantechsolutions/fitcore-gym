import "server-only";

import { db } from "@/src/prisma/db";
import {
  insertAuditLog,
  type AuditDbClient,
  type AuditLogEntry,
} from "./audit.repository";

export type AuditEntry = AuditLogEntry;

/**
 * Append-only audit logging. Pass a transaction client when the audit entry
 * must commit together with the change it records.
 */
export async function recordAuditLog(
  entry: AuditEntry,
  client?: AuditDbClient,
): Promise<void> {
  await insertAuditLog(client ?? db, entry);
}
