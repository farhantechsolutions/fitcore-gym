"use client";

import { useMemo, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  createColumnHelper,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import {
  EyeIcon,
  KeyRoundIcon,
  Loader2Icon,
  MoreHorizontalIcon,
  PencilIcon,
  PlusIcon,
  SearchXIcon,
  UserCheckIcon,
  UserXIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { formatStaffDate } from "@/modules/users/staff.format";
import type {
  StaffListItem,
  StaffRoleFilter,
  StaffStatusFilter,
} from "@/modules/users/staff.types";
import { ROLE_LABELS } from "@/modules/users/staff.types";
import { StaffDetailDialog } from "./staff-detail-dialog";
import { StaffFilters } from "./staff-filters";
import {
  CreateStaffDialog,
  EditStaffDialog,
} from "./staff-form-dialog";
import { ResetStaffPasswordDialog } from "./staff-password-dialog";
import { StaffStatusDialog } from "./staff-status-dialog";

const staffTableFeatures = tableFeatures({});
const staffColumnHelper = createColumnHelper<
  typeof staffTableFeatures,
  StaffListItem
>();

function StatusLabel({ isActive }: { isActive: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-sm",
        isActive ? "text-ink" : "text-muted",
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "size-1.5",
          isActive ? "bg-ink" : "border border-muted",
        )}
      />
      {isActive ? "Active" : "Inactive"}
    </span>
  );
}

function StaffEmptyState() {
  return (
    <div className="border-t border-ink">
      <div className="flex flex-col items-center px-6 py-16 text-center">
        <SearchXIcon aria-hidden="true" className="size-6 text-muted" />
        <h3 className="mt-4 text-lg font-semibold">
          No staff match these filters
        </h3>
        <p className="mt-1 max-w-md text-sm leading-6 text-muted">
          Try a different name, email, role, or account status — or clear the
          filters to see the whole directory.
        </p>
        <Button asChild variant="outline" className="mt-5 h-9 px-3">
          <Link href="/dashboard/staff">Clear filters</Link>
        </Button>
      </div>
    </div>
  );
}

const paginationLinkClass =
  "inline-flex h-8 items-center justify-center border border-line px-3 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-secondary";
const paginationDisabledClass =
  "inline-flex h-8 items-center justify-center border border-line px-3 text-sm font-medium text-muted opacity-50";

export function StaffDirectory({
  staff,
  total,
  page,
  pageSize,
  totalPages,
  filters,
  currentActorId,
  canManage,
}: {
  staff: StaffListItem[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  filters: {
    search: string;
    role: StaffRoleFilter;
    status: StaffStatusFilter;
  };
  currentActorId: string;
  canManage: boolean;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [createOpen, setCreateOpen] = useState(false);
  const [editStaff, setEditStaff] = useState<StaffListItem | null>(null);
  const [resetStaff, setResetStaff] = useState<StaffListItem | null>(null);
  const [statusStaff, setStatusStaff] = useState<StaffListItem | null>(null);
  const [detailStaff, setDetailStaff] = useState<StaffListItem | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  function navigateTo(href: string) {
    startTransition(() => {
      router.push(href);
    });
  }

  function handlePageClick(
    event: React.MouseEvent<HTMLAnchorElement>,
    targetPage: number,
  ) {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }

    event.preventDefault();
    navigateTo(pageHref(targetPage));
  }

  const columns = useMemo(
    () =>
      staffColumnHelper.columns([
        staffColumnHelper.accessor("name", {
          header: "Staff member",
          cell: ({ row }) => (
            <div className="min-w-40">
              <div className="flex items-center gap-1.5 font-medium">
                <span>{row.original.name}</span>
                {row.original.id === currentActorId ? (
                  <span className="text-xs font-normal text-muted">(you)</span>
                ) : null}
              </div>
              <div className="mt-0.5 max-w-64 truncate text-sm text-muted">
                {row.original.email}
              </div>
            </div>
          ),
        }),
        staffColumnHelper.accessor("role", {
          header: "Role",
          cell: ({ getValue }) => (
            <span className="font-medium">{ROLE_LABELS[getValue()]}</span>
          ),
        }),
        staffColumnHelper.accessor("isActive", {
          header: "Status",
          cell: ({ getValue }) => <StatusLabel isActive={getValue()} />,
        }),
        staffColumnHelper.accessor("createdAt", {
          header: "Added",
          cell: ({ getValue }) => (
            <span className="text-muted">{formatStaffDate(getValue())}</span>
          ),
        }),
        staffColumnHelper.display({
          id: "actions",
          header: () => <span className="sr-only">Actions</span>,
          cell: ({ row }) => {
            const staffMember = row.original;
            const isSelf = staffMember.id === currentActorId;

            return (
              <div className="flex justify-end">
                {canManage ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-8"
                        aria-label={`Manage ${staffMember.name}`}
                      >
                        <MoreHorizontalIcon className="size-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48">
                      <DropdownMenuItem
                        onSelect={() => setDetailStaff(staffMember)}
                      >
                        <EyeIcon className="size-4" />
                        View details
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onSelect={() => setEditStaff(staffMember)}
                      >
                        <PencilIcon className="size-4" />
                        Edit staff
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onSelect={() => setResetStaff(staffMember)}
                      >
                        <KeyRoundIcon className="size-4" />
                        Reset password
                      </DropdownMenuItem>
                      {!isSelf ? (
                        <>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            variant={
                              staffMember.isActive ? "destructive" : "default"
                            }
                            onSelect={() => setStatusStaff(staffMember)}
                          >
                            {staffMember.isActive ? (
                              <UserXIcon className="size-4" />
                            ) : (
                              <UserCheckIcon className="size-4" />
                            )}
                            {staffMember.isActive
                              ? "Deactivate account"
                              : "Reactivate account"}
                          </DropdownMenuItem>
                        </>
                      ) : null}
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 px-2.5"
                    onClick={() => setDetailStaff(staffMember)}
                  >
                    View
                  </Button>
                )}
              </div>
            );
          },
        }),
      ]),
    [canManage, currentActorId],
  );

  const table = useTable({
    features: staffTableFeatures,
    columns,
    data: staff,
  });

  const rangeStart = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const rangeEnd = Math.min(page * pageSize, total);

  function pageHref(targetPage: number) {
    const params = new URLSearchParams();

    if (filters.search) {
      params.set("q", filters.search);
    }

    if (filters.role !== "ALL") {
      params.set("role", filters.role);
    }

    if (filters.status !== "ALL") {
      params.set("status", filters.status);
    }

    if (pageSize !== 20) {
      params.set("pageSize", String(pageSize));
    }

    if (targetPage > 1) {
      params.set("page", String(targetPage));
    }

    const query = params.toString();
    return query ? `/dashboard/staff?${query}` : "/dashboard/staff";
  }

  return (
    <>
      <section className="border-b border-ink bg-paper">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-8 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:px-12 lg:py-10">
          <div>
            <h1 className="display-face text-[clamp(2.5rem,5vw,4rem)]">
              Staff accounts
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
              {canManage
                ? "Add staff accounts, assign roles, reset passwords, and control who can sign in to the dashboard."
                : "View staff roles and account status. Only the gym owner can change staff access."}
            </p>
          </div>
          {canManage ? (
            <Button
              type="button"
              onClick={() => setCreateOpen(true)}
              className="h-10 self-start gap-2 px-4 lg:self-auto"
            >
              <PlusIcon className="size-4" />
              Add staff
            </Button>
          ) : null}
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 lg:px-12 lg:py-10">
        <div className="grid grid-cols-1 gap-5">
          {notice ? (
            <div
              role="status"
              className="flex flex-wrap items-center justify-between gap-3 border border-ink bg-secondary px-4 py-3 text-sm"
            >
              <p>{notice}</p>
              <button
                type="button"
                onClick={() => setNotice(null)}
                className="text-sm font-medium text-muted underline underline-offset-4 transition-colors hover:text-brick"
              >
                Dismiss
              </button>
            </div>
          ) : null}

          <StaffFilters
            key={`${filters.search}|${filters.role}|${filters.status}`}
            search={filters.search}
            role={filters.role}
            status={filters.status}
            isPending={isPending}
            onNavigate={navigateTo}
          />

          <div className="relative" aria-busy={isPending}>
            {isPending ? (
              <div className="pointer-events-none absolute inset-0 z-10 flex items-start justify-center bg-paper/70 pt-10">
                <span
                  role="status"
                  className="inline-flex items-center gap-2 border border-ink bg-paper px-3 py-1.5 text-sm font-medium text-ink"
                >
                  <Loader2Icon
                    aria-hidden="true"
                    className="size-4 animate-spin"
                  />
                  Loading staff…
                </span>
              </div>
            ) : null}

            <div
              className={cn(
                "transition-opacity",
                isPending && "opacity-50",
              )}
            >
              {staff.length === 0 ? (
                <StaffEmptyState />
              ) : (
                <>
                  <div className="border-t border-ink">
                <Table>
                  <TableHeader>
                    {table.getHeaderGroups().map((headerGroup) => (
                      <TableRow
                        key={headerGroup.id}
                        className="border-b border-line hover:bg-transparent"
                      >
                        {headerGroup.headers.map((header) => {
                          const isActions = header.column.id === "actions";
                          const isAdded = header.column.id === "createdAt";

                          return (
                            <TableHead
                              key={header.id}
                              className={cn(
                                "h-9 px-3 text-xs font-semibold text-muted",
                                isActions && "text-right",
                                isAdded && "hidden md:table-cell",
                              )}
                            >
                              {header.isPlaceholder ? null : (
                                <table.FlexRender header={header} />
                              )}
                            </TableHead>
                          );
                        })}
                      </TableRow>
                    ))}
                  </TableHeader>
                  <TableBody>
                    {table.getRowModel().rows.map((row) => (
                      <TableRow
                        key={row.id}
                        className="border-line hover:bg-secondary/50"
                      >
                        {row.getAllCells().map((cell) => (
                          <TableCell
                            key={cell.id}
                            className={cn(
                              "px-3 py-3.5 align-middle",
                              cell.column.id === "createdAt" &&
                                "hidden md:table-cell",
                            )}
                          >
                            <table.FlexRender cell={cell} />
                          </TableCell>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
                <p className="text-sm text-muted">
                  Showing{" "}
                  <span className="font-medium text-ink">
                    {rangeStart}–{rangeEnd}
                  </span>{" "}
                  of {total} {total === 1 ? "account" : "accounts"}
                </p>
                {totalPages > 1 ? (
                  <div className="flex items-center gap-2">
                    {page <= 1 ? (
                      <span className={paginationDisabledClass}>Previous</span>
                    ) : (
                      <Link
                        href={pageHref(page - 1)}
                        className={paginationLinkClass}
                        aria-disabled={isPending}
                        onClick={(event) =>
                          handlePageClick(event, page - 1)
                        }
                      >
                        Previous
                      </Link>
                    )}
                    <span className="px-2 text-sm text-muted">
                      Page {page} of {totalPages}
                    </span>
                    {page >= totalPages ? (
                      <span className={paginationDisabledClass}>Next</span>
                    ) : (
                      <Link
                        href={pageHref(page + 1)}
                        className={paginationLinkClass}
                        aria-disabled={isPending}
                        onClick={(event) =>
                          handlePageClick(event, page + 1)
                        }
                      >
                        Next
                      </Link>
                    )}
                  </div>
                ) : null}
              </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {createOpen ? (
        <CreateStaffDialog
          onClose={() => setCreateOpen(false)}
          onSuccess={setNotice}
        />
      ) : null}

      {editStaff ? (
        <EditStaffDialog
          staff={editStaff}
          currentActorId={currentActorId}
          onClose={() => setEditStaff(null)}
          onSuccess={setNotice}
        />
      ) : null}

      {resetStaff ? (
        <ResetStaffPasswordDialog
          staff={resetStaff}
          onClose={() => setResetStaff(null)}
          onSuccess={setNotice}
        />
      ) : null}

      {statusStaff ? (
        <StaffStatusDialog
          staff={statusStaff}
          onClose={() => setStatusStaff(null)}
          onSuccess={setNotice}
        />
      ) : null}

      {detailStaff ? (
        <StaffDetailDialog
          staff={detailStaff}
          currentActorId={currentActorId}
          onClose={() => setDetailStaff(null)}
        />
      ) : null}
    </>
  );
}
