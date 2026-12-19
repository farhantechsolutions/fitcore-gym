import "server-only";

import { cache } from "react";
import { auth } from "@/auth";
import { AppError } from "@/lib/errors";
import { findStaffById } from "@/modules/users/user.queries";
import type { Actor } from "./types";

/**
 * Reloads the staff user from PostgreSQL on every protected request/action.
 * Never trust role or active status from the JWT alone.
 */
export const getCurrentActor = cache(async (): Promise<Actor | null> => {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) {
    return null;
  }

  const user = await findStaffById(userId);

  if (!user || !user.isActive) {
    return null;
  }

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
});

export async function requireActor(): Promise<Actor> {
  const actor = await getCurrentActor();

  if (!actor) {
    throw new AppError(
      "UNAUTHENTICATED",
      "You must be signed in to continue.",
    );
  }

  return actor;
}
