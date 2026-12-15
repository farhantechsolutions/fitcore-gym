"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav } from "@/lib/site";
import { ArrowUpRight, CloseIcon, MenuIcon } from "@/components/ui/icons";

export function PublicHeader() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);

  // Tying the open state to the current path closes the menu on navigation
  // without a setState-in-effect round trip.
  const open = openPath === pathname;
  const toggleMenu = () => setOpenPath(open ? null : pathname);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className="sticky top-0 z-50 border-b border-ink bg-paper"
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpenPath(null);
      }}
    >
      <div className="flex h-1.5" aria-hidden="true">
        <span className="w-3/5 bg-ink" />
        <span className="w-2/5 bg-brick" />
      </div>

      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="group flex items-baseline gap-3"
          aria-label="FitCore Gym home"
        >
          <span className="display-face text-[2rem] leading-none transition-colors group-hover:text-brick">
            FitCore
          </span>
          <span className="label-face hidden text-muted sm:block">Gym</span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`label-face relative py-2 transition-colors hover:text-brick ${
                isActive(item.href) ? "text-brick" : "text-ink"
              }`}
            >
              {item.label}
              <span
                className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-brick transition-transform ${
                  isActive(item.href) ? "scale-x-100" : "scale-x-0"
                }`}
                aria-hidden="true"
              />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/free-trial"
            className="label-face hidden items-center gap-2 border border-ink bg-ink px-4 py-3 text-paper transition-colors hover:border-brick hover:bg-brick sm:inline-flex"
          >
            Free trial
            <ArrowUpRight className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={toggleMenu}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center border border-ink text-ink transition-colors hover:bg-ink hover:text-paper lg:hidden"
          >
            {open ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Reading position, drawn on the header's bottom rule. */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5"
        aria-hidden="true"
      >
        <div data-progress className="h-full origin-left bg-brick" />
      </div>

      <div
        id="mobile-nav"
        hidden={!open}
        className="border-t border-ink bg-paper lg:hidden"
      >
        <nav className="mx-auto max-w-[1440px] px-5 py-6 sm:px-8" aria-label="Mobile">
          <ul className="flex flex-col">
            {nav.map((item) => (
              <li key={item.href} className="border-b border-line last:border-0">
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`display-face flex items-center justify-between py-4 text-3xl transition-colors hover:text-brick ${
                    isActive(item.href) ? "text-brick" : "text-ink"
                  }`}
                >
                  {item.label}
                  <ArrowUpRight className="h-6 w-6" />
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/free-trial"
            className="label-face mt-6 flex items-center justify-between border border-ink bg-ink px-5 py-4 text-paper"
          >
            Book a free trial
            <ArrowUpRight className="h-5 w-5" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
