import type { Metadata } from "next";
import Link from "next/link";
import { FaqList } from "@/components/marketing/faq-list";
import { PageHero } from "@/components/marketing/page-hero";
import { PlanBoard } from "@/components/marketing/plan-board";
import { SectionHeading } from "@/components/marketing/section-heading";
import { ArrowUpRight, CheckIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Membership plans",
  description:
    "FitCore membership prices in PKR: monthly, quarterly, half-yearly, and yearly. One membership, four durations, no hidden joining fee.",
};

const joining = [
  {
    title: "Visit",
    copy: "Come in for a free trial or a look around. No appointment needed during opening hours.",
  },
  {
    title: "Choose a duration",
    copy: "Pick the plan that matches how long you actually plan to train. Prices are on this page.",
  },
  {
    title: "Start with a coach",
    copy: "Your first session is a movement assessment and a starting point you can follow.",
  },
];

export default function MembershipPlansPage() {
  return (
    <>
      <PageHero
        tone="ink"
        title={
          <>
            Pick your{" "}
            <br />
            commitment.
          </>
        }
        intro="One membership, four durations. The longer you commit, the less you pay per month — and every plan includes the same floor, classes, and starting assessment."
      >
        <div className="border border-paper/40 px-5 py-4 text-paper">
          <span className="label-face block text-[0.7rem] text-paper/70">
            Currency
          </span>
          <span className="display-face mt-1 block text-2xl">PKR · No joining fee</span>
        </div>
      </PageHero>

      <section className="border-b border-ink bg-paper">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <SectionHeading
            title="The bill."
            intro="What you pay, what you get. Freezes and cancellations are handled at the front desk so we can check your dates and balance."
          />
          <div className="mt-10">
            <PlanBoard />
          </div>
          <p className="mt-8 max-w-2xl text-sm leading-6 text-muted">
            Prices and plan terms are illustrative for this demonstration
            project. Personal training, merchandise, and any supplements are not
            included and are priced separately at the gym.
          </p>
        </div>
      </section>

      <section className="border-b border-ink bg-ink text-paper">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <SectionHeading
            title="Joining takes one visit."
            intro="No forms to print, no sales pitch. Here is the whole process."
          />
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {joining.map((step, index) => (
              <li
                key={step.title}
                data-reveal
                className="border-t border-paper/30 pt-5"
              >
                <span className="label-face text-paper/70">0{index + 1}</span>
                <h3 className="display-face mt-4 text-4xl">{step.title}</h3>
                <p className="mt-3 max-w-sm text-base leading-7 text-paper/70">
                  {step.copy}
                </p>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/free-trial"
              className="label-face inline-flex items-center gap-3 border border-paper bg-paper px-5 py-4 text-ink transition-colors hover:bg-brick hover:text-paper"
            >
              Book a free trial
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="label-face inline-flex items-center gap-3 border border-paper px-5 py-4 text-paper transition-colors hover:bg-paper hover:text-ink"
            >
              Ask a question
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-ink bg-paper">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-24">
          <div className="lg:col-span-4">
            <h2 className="display-face text-[clamp(2.6rem,5vw,4.4rem)]">
              Before you{" "}
              <br />
              commit.
            </h2>
            <p className="mt-5 max-w-sm text-base leading-7 text-muted">
              The questions the front desk hears most. If yours is not here,{" "}
              <Link href="/contact" className="text-brick underline underline-offset-4">
                ask us
              </Link>
              .
            </p>
            <ul className="mt-8 space-y-3">
              {[
                "Cancel or freeze at the front desk",
                "Personal training sold separately",
                "Student pricing on request",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-6">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brick" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-8">
            <FaqList />
          </div>
        </div>
      </section>
    </>
  );
}
