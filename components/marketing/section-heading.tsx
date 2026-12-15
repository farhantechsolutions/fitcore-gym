import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "@/components/ui/icons";

type SectionHeadingProps = {
  title: ReactNode;
  intro?: string;
  action?: {
    label: string;
    href: string;
  };
  className?: string;
};

export function SectionHeading({
  title,
  intro,
  action,
  className = "",
}: SectionHeadingProps) {
  return (
    <div
      data-reveal
      className={`relative flex flex-col gap-6 pt-6 lg:flex-row lg:items-end lg:justify-between ${className}`}
    >
      {/* Draws itself in when the section arrives. */}
      <span
        data-rule
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px origin-left bg-current/25"
      />
      <h2 className="display-face max-w-3xl text-[clamp(2.9rem,6.2vw,5.8rem)]">
        {title}
      </h2>
      <div className="flex max-w-md flex-col items-start gap-5">
        {intro ? <p className="text-lg leading-8 opacity-80">{intro}</p> : null}
        {action ? (
          <Link
            href={action.href}
            className="label-face inline-flex items-center gap-2 border-b border-current pb-1 transition-opacity hover:opacity-60"
          >
            {action.label}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        ) : null}
      </div>
    </div>
  );
}
