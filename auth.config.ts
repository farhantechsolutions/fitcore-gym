import type { NextAuthConfig } from "next-auth";

export const SESSION_MAX_AGE_SECONDS = 8 * 60 * 60;

export const authConfig = {
  pages: { signIn: "/login" },
  session: { strategy: "jwt", maxAge: SESSION_MAX_AGE_SECONDS },
  callbacks: {
    redirect({ url, baseUrl }) {
      const base = new URL(baseUrl);

      if (url.startsWith("/") && !url.startsWith("//")) {
        return `${base.origin}${url}`;
      }

      try {
        const target = new URL(url);

        if (target.origin === base.origin) {
          return target.toString();
        }
      } catch {}

      return base.origin;
    },
  },
  providers: [],
} satisfies NextAuthConfig;
