import type { ReactNode } from "react";
import Link from "next/link";
import {
  DashboardNav,
  type DashboardNavItem,
} from "@/components/layout/dashboard-nav";
import { RouteProgressBar } from "@/components/layout/route-progress-bar";
import { SignOutButton } from "@/components/layout/sign-out-button";
import { hasPermission } from "@/lib/auth/authorization";
import { getCurrentActor } from "@/lib/auth/session";
import { logoutAction } from "@/modules/auth/auth.actions";

export const instant = false;

export default async function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const actor = await getCurrentActor();
  const navItems: DashboardNavItem[] = [
    { href: "/dashboard", label: "Overview" },
  ];

  if (actor && hasPermission(actor.role, "staff.read")) {
    navItems.push({ href: "/dashboard/staff", label: "Staff" });
  }

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <RouteProgressBar />
      <header className="border-b border-ink bg-paper">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-3 sm:px-8 lg:px-12">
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

          <DashboardNav items={navItems} />

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="label-face hidden text-muted transition-colors hover:text-brick sm:inline-flex"
            >
              Public site
            </Link>
            <form action={logoutAction}>
              <SignOutButton />
            </form>
          </div>
        </div>
      </header>

      <main className="flex-1">{children}</main>
    </div>
  );
}
