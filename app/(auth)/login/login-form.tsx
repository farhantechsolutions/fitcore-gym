"use client";

import { useActionState, useState, type FormEvent } from "react";
import { Loader2Icon } from "lucide-react";
import { ArrowRight } from "@/components/ui/icons";
import { loginAction } from "@/modules/auth/auth.actions";
import {
  initialLoginState,
  type LoginFieldErrors,
} from "@/modules/auth/auth.types";
import {
  loginFieldErrors,
  loginSchema,
} from "@/modules/auth/auth.validation";

type LoginFormProps = {
  callbackUrl: string;
  initialError?: string;
};

const inputClass =
  "mt-2 w-full rounded-none border-0 border-b border-ink/35 bg-transparent py-3 text-lg text-ink outline-none transition-colors placeholder:text-muted focus:border-brick focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brick";

export function LoginForm({ callbackUrl, initialError }: LoginFormProps) {
  const [state, formAction, isPending] = useActionState(
    loginAction,
    initialLoginState,
  );
  const [email, setEmail] = useState("");
  const [clientErrors, setClientErrors] = useState<LoginFieldErrors>({});
  const hasClientErrors = Boolean(clientErrors.email || clientErrors.password);
  const fieldErrors = {
    ...(state.fieldErrors ?? {}),
    ...clientErrors,
  };
  const formError = hasClientErrors
    ? undefined
    : state.status === "error"
      ? state.message
      : initialError;

  function clearClientError(field: keyof LoginFieldErrors) {
    setClientErrors((previous) => {
      if (!previous[field]) {
        return previous;
      }

      const next = { ...previous };
      delete next[field];
      return next;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const formData = new FormData(event.currentTarget);
    const parsed = loginSchema.safeParse({
      email: formData.get("email"),
      password: formData.get("password"),
    });

    if (!parsed.success) {
      event.preventDefault();
      const errors = loginFieldErrors(parsed.error);
      setClientErrors(errors);

      const firstInvalid = errors.email ? "login-email" : "login-password";
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    setClientErrors({});
  }

  return (
    <form
      action={formAction}
      onSubmit={handleSubmit}
      noValidate
      className="space-y-7"
    >
      <input type="hidden" name="callbackUrl" value={callbackUrl} />

      {formError ? (
        <div
          role="alert"
          className="border-l-2 border-brick bg-brick/5 px-4 py-3 text-sm leading-6 text-brick"
        >
          {formError}
        </div>
      ) : null}

      <div>
        <label htmlFor="login-email" className="label-face block text-muted">
          Email
        </label>
        <input
          id="login-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          required
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            clearClientError("email");
          }}
          aria-invalid={fieldErrors?.email ? true : undefined}
          aria-describedby={fieldErrors?.email ? "login-email-error" : undefined}
          className={`${inputClass} ${
            fieldErrors?.email ? "border-brick" : ""
          }`}
          placeholder="you@fitcore.example"
        />
        {fieldErrors?.email ? (
          <p id="login-email-error" className="mt-2 text-sm text-brick">
            {fieldErrors.email}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="login-password"
          className="label-face block text-muted"
        >
          Password
        </label>
        <input
          id="login-password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          onChange={() => clearClientError("password")}
          aria-invalid={fieldErrors?.password ? true : undefined}
          aria-describedby={
            fieldErrors?.password ? "login-password-error" : undefined
          }
          className={`${inputClass} ${
            fieldErrors?.password ? "border-brick" : ""
          }`}
          placeholder="Enter your password"
        />
        {fieldErrors?.password ? (
          <p id="login-password-error" className="mt-2 text-sm text-brick">
            {fieldErrors.password}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="label-face inline-flex w-full items-center justify-between border border-ink bg-ink px-5 py-4 text-paper transition-colors hover:border-brick hover:bg-brick disabled:cursor-not-allowed disabled:opacity-70"
      >
        <span className="inline-flex items-center gap-2">
          {isPending ? (
            <Loader2Icon aria-hidden="true" className="h-4 w-4 animate-spin" />
          ) : null}
          {isPending ? "Signing in…" : "Sign in"}
        </span>
        <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}
