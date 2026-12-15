import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";

type TrialCTAProps = {
  title?: string;
  copy?: string;
};

export function TrialCTA({
  title = "Your first session is on us.",
  copy = "One coached session, a look around the floor, and a clear answer on what to do next. No pressure, no contract.",
}: TrialCTAProps) {
  return (
    <section className="grain relative overflow-hidden border-y border-ink bg-brick text-paper">
      <div className="relative z-10 mx-auto grid max-w-[1440px] gap-8 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:items-end lg:px-12 lg:py-20">
        <div className="lg:col-span-8">
          <h2
            data-reveal
            className="display-face max-w-4xl text-[clamp(3rem,7vw,6.5rem)]"
          >
            {title}
          </h2>
          <p
            data-reveal
            className="mt-5 max-w-xl text-lg leading-8 text-paper"
          >
            {copy}
          </p>
        </div>
        <div data-reveal className="lg:col-span-4 lg:justify-self-end">
          <Link
            href="/free-trial"
            className="label-face inline-flex items-center gap-3 border border-paper bg-paper px-5 py-4 text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            Book a free trial
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
