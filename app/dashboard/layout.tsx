import type { ReactNode } from "react";
import Link from "next/link";
import { logoutAction } from "@/modules/auth/auth.actions";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <header className="border-b border-ink bg-paper">
        <div className="flex h-1.5" aria-hidden="true">
          <span className="w-3/5 bg-ink" />
          <span className="w-2/5 bg-brick" />
        </div>
        <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
          <Link
            href="/dashboard"
            className="group flex items-baseline gap-3"
            aria-label="FitCore operations dashboard"
          >
            <span className="display-face text-[2rem] leading-none transition-colors group-hover:text-brick">
              FitCore
            </span>
            <span className="label-face hidden text-muted sm:block">
              Operations
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="label-face hidden text-muted transition-colors hover:text-brick sm:inline-flex"
            >
              Public site
            </Link>
            <form action={logoutAction}>
              <button
                type="submit"
                className="label-face border border-ink px-4 py-3 text-ink transition-colors hover:border-brick hover:bg-brick hover:text-paper"
              >
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="flex-1">{children}</main>
    </div>
  );
}
