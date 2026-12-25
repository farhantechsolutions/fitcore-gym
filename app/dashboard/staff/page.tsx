import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { hasPermission } from "@/lib/auth/authorization";
import { getCurrentActor } from "@/lib/auth/session";
import { StaffDirectory } from "@/modules/users/components/staff-directory";
import { listStaff } from "@/modules/users/user.queries";
import { parseStaffListParams } from "@/modules/users/staff.validation";

export const instant = false;

export const metadata: Metadata = {
  title: "Staff",
  description: "Manage FitCore Gym staff accounts and roles.",
};

export default async function StaffPage({
  searchParams,
}: PageProps<"/dashboard/staff">) {
  const actor = await getCurrentActor();

  if (!actor) {
    redirect("/login?callbackUrl=%2Fdashboard%2Fstaff");
  }

  if (!hasPermission(actor.role, "staff.read")) {
    redirect("/dashboard");
  }

  const params = await searchParams;
  const filters = parseStaffListParams(params);
  const { items, total } = await listStaff(filters);
  const totalPages = Math.max(1, Math.ceil(total / filters.pageSize));

  return (
    <StaffDirectory
      staff={items}
      total={total}
      page={filters.page}
      pageSize={filters.pageSize}
      totalPages={totalPages}
      filters={{
        search: filters.search,
        role: filters.role ?? "ALL",
        status: filters.status ?? "ALL",
      }}
      currentActorId={actor.id}
      canManage={hasPermission(actor.role, "staff.manage")}
    />
  );
}
