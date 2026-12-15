import Link from "next/link";
import { plans } from "@/lib/site";
import { ArrowUpRight } from "@/components/ui/icons";

export function PlanBill() {
  return (
    <div className="mt-10 border-t border-current/25">
      {plans.map((plan) => (
        <Link
          key={plan.name}
          href="/free-trial"
          data-reveal
          className={`group grid grid-cols-2 items-center gap-x-4 gap-y-2 border-b border-current/25 px-3 py-6 transition-colors sm:grid-cols-[1.6fr_0.8fr_1fr_auto] sm:px-4 ${
            plan.featured
              ? "bg-paper text-ink hover:bg-brick hover:text-paper"
              : "hover:bg-brick hover:text-paper"
          }`}
        >
          <span className="col-span-2 flex flex-wrap items-baseline gap-x-3 gap-y-1 sm:col-span-1">
            <span className="display-face text-[clamp(2.2rem,4vw,3.8rem)]">
              {plan.name}
            </span>
            {plan.note ? (
              <span className="label-face border border-current px-2 py-1 text-[0.7rem]">
                {plan.note}
              </span>
            ) : null}
          </span>

          <span className="label-face opacity-70">{plan.duration}</span>

          <span className="text-right sm:text-left">
            <span className="display-face block text-3xl tabular-nums">
              <span className="mr-1 font-sans text-xs font-semibold tracking-normal">
                PKR
              </span>
              <span
                data-count={plan.price.replace(/,/g, "")}
                suppressHydrationWarning
              >
                {plan.price}
              </span>
            </span>
            <span className="label-face mt-1 block text-[0.7rem] opacity-60">
              {plan.name === "Monthly"
                ? plan.cadence
                : `${plan.perMonth} / month`}
            </span>
          </span>

          <span className="hidden items-center justify-end sm:flex">
            <span className="flex h-12 w-12 items-center justify-center border border-current transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
              <ArrowUpRight className="h-5 w-5" />
            </span>
          </span>
        </Link>
      ))}
    </div>
  );
}
