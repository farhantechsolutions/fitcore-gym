import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowUpRight } from "@/components/ui/icons";
import {
  ROLE_PERMISSIONS,
  hasPermission,
} from "@/lib/auth/authorization";
import { getCurrentActor } from "@/lib/auth/session";
import type { Role } from "@/lib/auth/types";

export const instant = false;

export const metadata: Metadata = {
  title: "Dashboard",
  description: "FitCore Gym staff operations dashboard.",
};

const ROLE_LABELS: Record<Role, string> = {
  OWNER: "Owner",
  MANAGER: "Manager",
  RECEPTIONIST: "Receptionist",
  TRAINER: "Trainer",
};

export default async function DashboardPage() {
  const actor = await getCurrentActor();

  if (!actor || !hasPermission(actor.role, "dashboard.view")) {
    redirect("/login");
  }

  const permissionCount = ROLE_PERMISSIONS[actor.role].size;
  const firstName = actor.name.trim().split(/\s+/)[0] || actor.name;
  const canReadStaff = hasPermission(actor.role, "staff.read");

  return (
    <>
      <section className="grain relative overflow-hidden border-b border-ink bg-ink text-paper">
        <div className="relative z-10 mx-auto grid max-w-[1440px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:items-end lg:px-12 lg:py-24">
          <div className="lg:col-span-9">
            <p className="label-face text-paper/60">Staff dashboard</p>
            <h1 className="display-face mt-5 break-words text-[clamp(3.2rem,8vw,7.5rem)]">
              Good to see you, {firstName}.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-paper/75">
              You are signed in as {ROLE_LABELS[actor.role]}. Use the
              navigation to open the operations modules available to your
              role.
            </p>
          </div>
          <div className="lg:col-span-3 lg:text-right">
            <p className="label-face text-paper/60">Role</p>
            <p className="display-face mt-3 text-4xl">
              {ROLE_LABELS[actor.role]}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1440px] gap-8 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-24">
        <div className="lg:col-span-5">
          <p className="label-face text-brick">Account</p>
          <h2 className="display-face mt-4 text-[clamp(2.6rem,5vw,4.4rem)]">
            Session active.
          </h2>

          <dl className="mt-8 border-t border-ink">
            <div className="flex items-baseline justify-between gap-6 border-b border-line py-4">
              <dt className="label-face text-muted">Name</dt>
              <dd className="text-right text-lg">{actor.name}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-6 border-b border-line py-4">
              <dt className="label-face text-muted">Email</dt>
              <dd className="break-all text-right text-lg">{actor.email}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-6 border-b border-line py-4">
              <dt className="label-face text-muted">Role</dt>
              <dd className="text-right text-lg">{ROLE_LABELS[actor.role]}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-6 border-b border-line py-4">
              <dt className="label-face text-muted">Permissions</dt>
              <dd className="text-right text-lg tabular-nums">
                {permissionCount}
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <div className="border border-ink bg-ink p-6 text-paper sm:p-8">
            <p className="label-face text-paper/60">Auth foundation</p>
            <h2 className="display-face mt-3 text-4xl">Checks are live.</h2>
            <ul className="mt-6 space-y-4 text-base leading-7 text-paper/75">
              <li className="border-t border-paper/25 pt-4">
                Credentials are verified against a bcrypt password hash.
              </li>
              <li className="border-t border-paper/25 pt-4">
                Sessions use Auth.js JWTs and expire after 8 hours.
              </li>
              <li className="border-t border-paper/25 pt-4">
                Every protected request reloads your staff account and role
                from the database.
              </li>
              <li className="border-t border-paper/25 pt-4">
                Disabled accounts are rejected on the next request.
              </li>
            </ul>
          </div>
          {canReadStaff ? (
            <Link
              href="/dashboard/staff"
              className="group mt-6 flex items-center justify-between gap-4 border border-ink p-5 transition-colors hover:border-brick hover:bg-brick hover:text-paper"
            >
              <span>
                <span className="label-face block text-brick group-hover:text-paper/70">
                  Live module
                </span>
                <span className="display-face mt-2 block text-2xl">
                  Staff
                </span>
                <span className="mt-2 block text-sm leading-6 text-muted group-hover:text-paper/80">
                  Create accounts, assign roles, reset passwords, and manage
                  dashboard access.
                </span>
              </span>
              <ArrowUpRight className="h-5 w-5 shrink-0" />
            </Link>
          ) : null}
          <p className="mt-6 text-sm leading-6 text-muted">
            Coming next: members, memberships, payments, attendance, enquiries,
            expenses, and reports.
          </p>
        </div>
      </section>
    </>
  );
}
