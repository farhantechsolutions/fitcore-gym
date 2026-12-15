import Link from "next/link";
import { plans } from "@/lib/site";

export function PlanStrip() {
  return (
    <div className="border-t border-ink bg-paper text-ink">
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 divide-x divide-ink/20 sm:grid-cols-4">
        {plans.map((plan) => (
          <Link
            key={plan.name}
            href="/membership-plans"
            className="group flex flex-col gap-1 px-5 py-4 transition-colors hover:bg-ink hover:text-paper sm:flex-row sm:items-baseline sm:justify-between sm:gap-3 sm:px-6"
          >
            <span className="label-face">{plan.name}</span>
            <span className="display-face text-2xl tabular-nums">
              <span className="mr-1 text-xs font-sans font-semibold tracking-normal">
                PKR
              </span>
              {plan.price}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
