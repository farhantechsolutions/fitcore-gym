import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";
import { safeCallbackUrl } from "@/modules/auth/auth.validation";
import { LoginForm } from "./login-form";

export const instant = false;

export const metadata: Metadata = {
  title: "Staff sign in",
  description: "Sign in to the FitCore Gym staff operations dashboard.",
};

function initialAuthError(params: Record<string, string | string[] | undefined>) {
  const error = params.error;

  if (typeof error !== "string") {
    return undefined;
  }

  if (params.code === "inactive") {
    return "This account is inactive. Contact the gym owner.";
  }

  if (error === "CredentialsSignin") {
    return "Invalid email or password.";
  }

  return "Sign in failed. Please try again.";
}

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const params = await searchParams;
  const callbackUrl = safeCallbackUrl(params.callbackUrl);
  const initialError = initialAuthError(params);

  return (
    <main className="grid min-h-screen bg-paper lg:grid-cols-12">
      <section className="grain relative flex min-h-[42vh] flex-col justify-between overflow-hidden bg-ink px-5 py-8 text-paper sm:px-8 lg:col-span-7 lg:min-h-screen lg:px-12 lg:py-12">
        <div className="relative z-10 flex items-center justify-between gap-6">
          <Link
            href="/"
            className="group flex items-baseline gap-3"
            aria-label="FitCore Gym home"
          >
            <span className="display-face text-[2rem] leading-none transition-colors group-hover:text-brick">
              FitCore
            </span>
            <span className="label-face text-paper/65">Gym</span>
          </Link>
          <Link
            href="/"
            className="label-face inline-flex items-center gap-2 text-paper/75 transition-colors hover:text-paper"
          >
            Public site
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="relative z-10 max-w-3xl py-16 lg:py-0">
          <p className="label-face text-paper/60">Staff operations</p>
          <h1 className="display-face mt-5 text-[clamp(4rem,10vw,8.5rem)]">
            Staff access.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-paper/75">
            Sign in to manage memberships, payments, attendance, and the front
            desk. Accounts are issued by the gym owner.
          </p>
        </div>

        <div className="relative z-10 grid gap-4 border-t border-paper/25 pt-6 sm:grid-cols-2">
          <p className="label-face text-paper/55">
            Single location · F-7, Islamabad
          </p>
          <p className="label-face text-paper/55 sm:text-right">
            Sessions expire after 8 hours
          </p>
        </div>
      </section>

      <section className="flex items-center border-t border-ink px-5 py-16 sm:px-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:px-12">
        <div className="mx-auto w-full max-w-md">
          <p className="label-face text-brick">Sign in</p>
          <h2 className="display-face mt-4 text-[clamp(3rem,6vw,4.5rem)]">
            Welcome back.
          </h2>
          <p className="mt-4 text-base leading-7 text-muted">
            Use your staff email and password.
          </p>

          <div className="mt-10">
            <LoginForm callbackUrl={callbackUrl} initialError={initialError} />
          </div>

          <p className="mt-8 border-t border-line pt-5 text-sm leading-6 text-muted">
            Need access or a password reset? Ask the gym owner.
          </p>
        </div>
      </section>
    </main>
  );
}
