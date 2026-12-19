import "server-only";

import { verifyPassword } from "@/lib/auth/password";
import { findStaffByEmail } from "@/modules/users/user.queries";
import type { LoginInput } from "./auth.validation";

// A valid bcrypt hash used only to keep unknown-email sign-ins comparable in time.
const DUMMY_PASSWORD_HASH =
  "$2b$12$XbcrPM66D77l2VnWfk3yfu1XpNL.nEzgYJ/9Xl4VusNj2Oh3/r20K";

export type StaffAuthResult =
  | {
      status: "authenticated";
      user: {
        id: string;
        name: string;
        email: string;
      };
    }
  | { status: "invalid" }
  | { status: "inactive" };

export async function authenticateStaff(
  input: LoginInput,
): Promise<StaffAuthResult> {
  const user = await findStaffByEmail(input.email);

  if (!user) {
    await verifyPassword(input.password, DUMMY_PASSWORD_HASH);
    return { status: "invalid" };
  }

  const passwordMatches = await verifyPassword(
    input.password,
    user.passwordHash,
  );

  if (!passwordMatches) {
    return { status: "invalid" };
  }

  if (!user.isActive) {
    return { status: "inactive" };
  }

  return {
    status: "authenticated",
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
  };
}
