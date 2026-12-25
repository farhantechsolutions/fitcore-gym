import "server-only";

import { db } from "@/src/prisma/db";

export type AuditDbClient = Pick<typeof db, "orm">;

export type AuditMetadataValue =
  | string
  | number
  | boolean
  | null
  | { readonly [key: string]: AuditMetadataValue }
  | readonly AuditMetadataValue[];

export type AuditMetadata = {
  readonly [key: string]: AuditMetadataValue;
};

export type AuditLogEntry = {
  userId: string | null;
  action: string;
  entityType: string;
  entityId?: string | null;
  metadata?: AuditMetadata;
};

export async function insertAuditLog(
  client: AuditDbClient,
  entry: AuditLogEntry,
): Promise<void> {
  await client.orm.public.AuditLog.create({
    userId: entry.userId,
    action: entry.action,
    entityType: entry.entityType,
    entityId: entry.entityId ?? null,
    metadata: entry.metadata ?? null,
  });
}
