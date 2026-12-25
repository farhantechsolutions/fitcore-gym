"use client";

import { useState } from "react";
import { Loader2Icon, RotateCcwIcon, SearchIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type {
  StaffRoleFilter,
  StaffStatusFilter,
} from "@/modules/users/staff.types";
import { ROLE_LABELS, STAFF_ROLES } from "@/modules/users/staff.types";

function buildStaffHref(
  search: string,
  role: StaffRoleFilter,
  status: StaffStatusFilter,
) {
  const params = new URLSearchParams();
  const trimmedSearch = search.trim();

  if (trimmedSearch) {
    params.set("q", trimmedSearch);
  }

  if (role !== "ALL") {
    params.set("role", role);
  }

  if (status !== "ALL") {
    params.set("status", status);
  }

  const query = params.toString();
  return query ? `/dashboard/staff?${query}` : "/dashboard/staff";
}

export function StaffFilters({
  search,
  role,
  status,
  isPending,
  onNavigate,
}: {
  search: string;
  role: StaffRoleFilter;
  status: StaffStatusFilter;
  isPending: boolean;
  onNavigate: (href: string) => void;
}) {
  const [searchValue, setSearchValue] = useState(search);
  const [roleValue, setRoleValue] = useState<StaffRoleFilter>(role);
  const [statusValue, setStatusValue] = useState<StaffStatusFilter>(status);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onNavigate(buildStaffHref(searchValue, roleValue, statusValue));
  }

  function handleRoleChange(value: string) {
    const nextRole = value as StaffRoleFilter;
    setRoleValue(nextRole);
    onNavigate(buildStaffHref(searchValue, nextRole, statusValue));
  }

  function handleStatusChange(value: string) {
    const nextStatus = value as StaffStatusFilter;
    setStatusValue(nextStatus);
    onNavigate(buildStaffHref(searchValue, roleValue, nextStatus));
  }

  function handleClear() {
    setSearchValue("");
    setRoleValue("ALL");
    setStatusValue("ALL");
    onNavigate("/dashboard/staff");
  }

  const hasActiveFilters =
    search !== "" || role !== "ALL" || status !== "ALL";

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 md:flex-row md:items-center"
    >
      <div className="relative min-w-0 flex-1">
        <label htmlFor="staff-search" className="sr-only">
          Search staff
        </label>
        <SearchIcon
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted"
        />
        <Input
          id="staff-search"
          type="search"
          value={searchValue}
          onChange={(event) => setSearchValue(event.target.value)}
          placeholder="Search by name or email"
          className="h-10 border-line bg-paper pl-9 text-sm"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Select
          value={roleValue}
          onValueChange={handleRoleChange}
          disabled={isPending}
        >
          <SelectTrigger
            aria-label="Filter by role"
            className="h-10 w-full border-line bg-paper sm:w-40"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">All roles</SelectItem>
            {STAFF_ROLES.map((roleOption) => (
              <SelectItem key={roleOption} value={roleOption}>
                {ROLE_LABELS[roleOption]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={statusValue}
          onValueChange={handleStatusChange}
          disabled={isPending}
        >
          <SelectTrigger
            aria-label="Filter by status"
            className="h-10 w-full border-line bg-paper sm:w-36"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">All statuses</SelectItem>
            <SelectItem value="ACTIVE">Active</SelectItem>
            <SelectItem value="INACTIVE">Inactive</SelectItem>
          </SelectContent>
        </Select>

        <Button
          type="submit"
          variant="outline"
          className="h-10 gap-2 px-4"
          disabled={isPending}
        >
          {isPending ? (
            <Loader2Icon aria-hidden="true" className="size-4 animate-spin" />
          ) : (
            <SearchIcon aria-hidden="true" className="size-4" />
          )}
          {isPending ? "Searching…" : "Search"}
        </Button>

        {hasActiveFilters ? (
          <Button
            type="button"
            variant="ghost"
            className="h-10 gap-2 px-3"
            onClick={handleClear}
            disabled={isPending}
          >
            <RotateCcwIcon aria-hidden="true" className="size-4" />
            Clear
          </Button>
        ) : null}
      </div>
    </form>
  );
}
