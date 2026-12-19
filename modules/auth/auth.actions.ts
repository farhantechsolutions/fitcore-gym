"use server";

import { AuthError, CredentialsSignin } from "next-auth";
import { redirect } from "next/navigation";
import { signIn, signOut } from "@/auth";
import type { LoginActionState } from "./auth.types";
import {
  loginFieldErrors,
  loginSchema,
  safeCallbackUrl,
} from "./auth.validation";

function signInFailure(redirectUrl: string): LoginActionState | null {
  if (!redirectUrl.includes("error=")) {
    return null;
  }

  let code: string | null = null;

  try {
    const url = new URL(redirectUrl, "http://localhost");
    const error = url.searchParams.get("error");

    if (error !== "CredentialsSignin") {
      return {
        status: "error",
        message: "Sign in failed. Please try again.",
      };
    }

    code = url.searchParams.get("code");
  } catch {
    return {
      status: "error",
      message: "Sign in failed. Please try again.",
    };
  }

  if (code === "inactive") {
    return {
      status: "error",
      message: "This account is inactive. Contact the gym owner.",
    };
  }

  return {
    status: "error",
    message: "Invalid email or password.",
  };
}

export async function loginAction(
  _previousState: LoginActionState,
  formData: FormData,
): Promise<LoginActionState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      fieldErrors: loginFieldErrors(parsed.error),
    };
  }

  const callbackUrl = safeCallbackUrl(formData.get("callbackUrl"));
  let redirectUrl: string;

  try {
    redirectUrl = await signIn("credentials", {
      email: parsed.data.email,
      password: parsed.data.password,
      redirect: false,
      redirectTo: callbackUrl,
    });
  } catch (error) {
    if (error instanceof CredentialsSignin) {
      return {
        status: "error",
        message:
          error.code === "inactive"
            ? "This account is inactive. Contact the gym owner."
            : "Invalid email or password.",
      };
    }

    if (error instanceof AuthError) {
      return {
        status: "error",
        message: "Sign in failed. Please try again.",
      };
    }

    throw error;
  }

  const failure = signInFailure(redirectUrl);

  if (failure) {
    return failure;
  }

  redirect(callbackUrl);
}

export async function logoutAction(): Promise<void> {
  await signOut({ redirectTo: "/login" });
}
