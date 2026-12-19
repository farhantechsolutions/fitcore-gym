import NextAuth, { CredentialsSignin } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { authConfig } from "@/auth.config";
import { authenticateStaff } from "@/modules/auth/auth.service";
import { loginSchema } from "@/modules/auth/auth.validation";

class InactiveStaffError extends CredentialsSignin {
  override code = "inactive";
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const parsed = loginSchema.safeParse(credentials);

        if (!parsed.success) {
          return null;
        }

        const result = await authenticateStaff(parsed.data);

        if (result.status === "inactive") {
          throw new InactiveStaffError();
        }

        if (result.status !== "authenticated") {
          return null;
        }

        return result.user;
      },
    }),
  ],
  callbacks: {
    ...authConfig.callbacks,
    session({ session, token }) {
      if (session.user && token.sub) {
        session.user.id = token.sub;
      }

      return session;
    },
  },
});
