import type { Metadata } from "next";
import Link from "next/link";
import { DuotoneImage } from "@/components/marketing/duotone-image";
import { PageHero } from "@/components/marketing/page-hero";
import { TrialCTA } from "@/components/marketing/trial-cta";
import { ArrowUpRight } from "@/components/ui/icons";
import { coaches } from "@/lib/site";

export const metadata: Metadata = {
  title: "Coaches",
  description:
    "Meet the coaching team at FitCore Gym: strength and conditioning, personal training, mobility, and conditioning.",
};

export default function TrainersPage() {
  return (
    <>
      <PageHero
        tone="ink"
        title={
          <>
            The people{" "}
            <br />
            on the floor.
          </>
        }
        intro="You are not buying a machine. You are buying attention, a plan, and someone who notices when a rep drifts. These are the coaches you will actually work with."
      >
        <div className="border border-paper/40 px-5 py-4 text-paper">
          <span className="label-face block text-[0.7rem] text-paper/70">
            Coaching team
          </span>
          <span className="display-face mt-1 block text-2xl">
            Four coaches · One floor
          </span>
        </div>
      </PageHero>

      <section className="border-b border-ink bg-paper">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {coaches.map((coach, index) => (
              <article key={coach.name} data-reveal className="group">
                <div className="relative">
                  <DuotoneImage
                    src={coach.image}
                    alt={coach.alt}
                    tone="ink"
                    sizes="(min-width: 1024px) 46vw, 100vw"
                    className="aspect-[5/4]"
                  />
                  <span className="label-face absolute left-4 top-4 z-10 bg-paper px-3 py-2 text-ink">
                    0{index + 1} / Coach
                  </span>
                </div>
                <div className="mt-5 flex flex-col gap-4 border-t border-ink pt-5 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h2 className="display-face text-[clamp(2.4rem,4vw,3.8rem)]">
                      {coach.name}
                    </h2>
                    <p className="label-face mt-2 text-brick">{coach.role}</p>
                  </div>
                  <p className="max-w-sm text-base leading-7 text-muted">
                    {coach.bio}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-col gap-6 border-t border-ink pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-sm leading-6 text-muted">
              Coach names, roles, and profiles are illustrative for this
              demonstration project. Session availability is confirmed at the
              front desk.
            </p>
            <Link
              href="/free-trial"
              className="label-face inline-flex shrink-0 items-center gap-3 border border-ink px-5 py-4 transition-colors hover:bg-ink hover:text-paper"
            >
              Train with a coach
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <TrialCTA
        title="Meet a coach before you join."
        copy="Your free trial is a coached session, not a tour. Come in, do some work, and see how it feels."
      />
    </>
  );
}
