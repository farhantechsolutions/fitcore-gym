import { db } from "@/src/prisma/db";
import { hashPassword } from "@/lib/auth/password";
import { getPasswordPolicyError } from "@/lib/auth/password-limits";
import { staffEmailSchema } from "@/modules/auth/auth.validation";

async function main() {
  const name = process.env.OWNER_NAME?.trim() ?? "";
  const emailResult = staffEmailSchema.safeParse(process.env.OWNER_EMAIL ?? "");
  const password = process.env.OWNER_PASSWORD ?? "";

  if (name.length < 2 || name.length > 100) {
    throw new Error(
      "Set OWNER_NAME to the owner's full name (2–100 characters).",
    );
  }

  if (!emailResult.success) {
    throw new Error("Set OWNER_EMAIL to a valid email address.");
  }

  const passwordError = getPasswordPolicyError(password);

  if (passwordError) {
    throw new Error(`OWNER_PASSWORD is invalid: ${passwordError}`);
  }

  const existing = await db.orm.public.User.aggregate((aggregate) => ({
    count: aggregate.count(),
  }));

  if (existing.count > 0) {
    throw new Error(
      "Bootstrap refused: at least one staff user already exists.",
    );
  }

  const passwordHash = await hashPassword(password);
  const owner = await db.orm.public.User
    .select("id", "name", "email", "role", "isActive")
    .create({
      name,
      email: emailResult.data,
      passwordHash,
      role: "OWNER",
      isActive: true,
    });

  console.log(`Created OWNER account for ${owner.email} (${owner.id}).`);
}

main()
  .catch((error: unknown) => {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error(message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await db.close();
  });
