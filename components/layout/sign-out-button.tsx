"use client";

import { useFormStatus } from "react-dom";
import { Loader2Icon } from "lucide-react";

export function SignOutButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      aria-busy={pending}
      className="label-face inline-flex items-center gap-2 border border-ink px-4 py-3 text-ink transition-colors hover:border-brick hover:bg-brick hover:text-paper disabled:cursor-not-allowed disabled:opacity-70"
    >
      {pending ? (
        <Loader2Icon aria-hidden="true" className="size-3.5 animate-spin" />
      ) : null}
      {pending ? "Signing out…" : "Sign out"}
    </button>
  );
}
