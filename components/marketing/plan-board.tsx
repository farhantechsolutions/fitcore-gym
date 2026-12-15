import { ArrowUpRight, CheckIcon } from "@/components/ui/icons";
import { planIncludes, plans } from "@/lib/site";
import Link from "next/link";

export function PlanBoard() {
  return (
    <div>
      <div className="grid gap-px border border-ink bg-ink sm:grid-cols-2 lg:grid-cols-4">
        {plans.map((plan) => (
          <div
            key={plan.name}
            data-reveal
            className={`relative flex flex-col justify-between gap-10 p-6 ${
              plan.featured ? "bg-ink text-paper" : "bg-paper"
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <h2 className="display-face text-[clamp(2.2rem,3.2vw,3rem)]">
                  {plan.name}
                </h2>
                {plan.note ? (
                  <span
                    className={`label-face px-2 py-1 text-[0.7rem] ${
                      plan.featured
                        ? "border border-paper/50"
                        : "border border-ink"
                    }`}
                  >
                    {plan.note}
                  </span>
                ) : null}
              </div>
              <p
                className={`label-face mt-2 ${
                  plan.featured ? "text-paper/60" : "text-muted"
                }`}
              >
                {plan.duration}
              </p>
            </div>

            <div>
              <p className="display-face text-[clamp(2.6rem,4.4vw,3.8rem)] tabular-nums">
                <span className="mr-1 font-sans text-xs font-semibold tracking-normal">
                  PKR
                </span>
                <span
                  data-count={plan.price.replace(/,/g, "")}
                  suppressHydrationWarning
                >
                  {plan.price}
                </span>
              </p>
              <p
                className={`label-face mt-1 text-[0.7rem] ${
                  plan.featured ? "text-paper/60" : "text-muted"
                }`}
              >
                {plan.cadence}
                {plan.name === "Monthly" ? "" : ` · ${plan.perMonth} / month`}
              </p>
              <Link
                href="/free-trial"
                className={`label-face mt-6 flex items-center justify-between gap-3 border px-4 py-3 transition-colors ${
                  plan.featured
                    ? "border-paper/50 hover:border-paper hover:bg-paper hover:text-ink"
                    : "border-ink hover:bg-ink hover:text-paper"
                }`}
              >
                Start here
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 border-t border-ink pt-6 sm:grid-cols-2 lg:grid-cols-3">
        {planIncludes.map((item) => (
          <p key={item} className="flex items-start gap-3 text-base leading-7">
            <CheckIcon className="mt-1 h-5 w-5 shrink-0 text-brick" />
            {item}
          </p>
        ))}
      </div>
    </div>
  );
}
