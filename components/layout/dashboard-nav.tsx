"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export type DashboardNavItem = {
  href: string;
  label: string;
};

export function DashboardNav({ items }: { items: DashboardNavItem[] }) {
  const pathname = usePathname();

  if (items.length === 0) {
    return null;
  }

  return (
    <nav
      aria-label="Dashboard"
      className="order-3 flex w-full items-center gap-1 border-t border-line pt-3 sm:order-none sm:w-auto sm:border-t-0 sm:pt-0"
    >
      {items.map((item) => {
        const isActive =
          item.href === "/dashboard"
            ? pathname === "/dashboard"
            : pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "label-face border-b-2 px-3 py-2 transition-colors",
              isActive
                ? "border-brick text-ink"
                : "border-transparent text-muted hover:border-line hover:text-brick",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
