import type { Metadata } from "next";
import Link from "next/link";
import { DuotoneImage } from "@/components/marketing/duotone-image";
import { SectionHeading } from "@/components/marketing/section-heading";
import { Ticker } from "@/components/marketing/ticker";
import { PlanStrip } from "@/components/marketing/plan-strip";
import { PlanBill } from "@/components/marketing/plan-bill";
import { CoachGrid } from "@/components/marketing/coach-grid";
import { TrialCTA } from "@/components/marketing/trial-cta";
import { ArrowUpRight, ClockIcon, PinIcon } from "@/components/ui/icons";
import { services, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Train with intent",
  description:
    "A coach-led strength and conditioning gym in Islamabad. Clear plans, real coaching, and a floor built for the work.",
};

const steps = [
  {
    title: "Assess",
    copy: "A coach looks at how you move, what you have done, and what you want to do next.",
  },
  {
    title: "Plan",
    copy: "You leave with a starting point you understand: sessions, load, and what to expect.",
  },
  {
    title: "Train",
    copy: "Show up, do the work, and adjust with a coach on the floor. Repeat until it is yours.",
  },
];

function TrialStamp({ className = "" }: { className?: string }) {
  return (
    <div
      data-stamp
      className={`w-fit -rotate-6 border-2 border-brick px-5 py-3 text-brick ${className}`}
    >
      <span className="label-face block text-[0.7rem]">First session</span>
      <span className="display-face block text-3xl">On us</span>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <section className="grain relative overflow-hidden border-b border-ink bg-paper">
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 pb-10 pt-8 sm:px-8 lg:px-12 lg:pb-14 lg:pt-10">
          <div
            data-hero-fade
            className="flex flex-wrap items-center justify-between gap-3 border-b border-ink pb-4"
          >
            <span className="label-face text-brick">Islamabad</span>
            <span className="label-face hidden text-muted sm:block">
              Strength & conditioning
            </span>
            <span className="label-face text-muted">Est. 2024</span>
          </div>

          <div className="relative my-9 lg:my-14">
            <h1 className="display-face mt-6 text-[clamp(4.25rem,12vw,10.5rem)] leading-[0.8]">
              <span data-hero-line className="block">
                Train
              </span>{" "}
              <span
                data-hero-line
                className="text-outline-ink block"
              >
                With
              </span>{" "}
              <span
                data-hero-line
                className="block text-brick"
              >
                Intent.
              </span>
            </h1>
            <TrialStamp className="absolute right-0 top-10 hidden lg:block" />
          </div>

          <div className="mt-7 grid gap-6 border-t border-ink pt-5 lg:grid-cols-12 lg:items-stretch lg:gap-0">
            <div className="flex flex-col justify-between gap-8 lg:col-span-4 lg:pr-8">
              <div data-hero-fade>
                <p className="max-w-md text-lg leading-8 text-muted">
                  A coach-led strength floor in Islamabad. Clear plans, real
                  coaching, no theatre.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href="/free-trial"
                    className="label-face inline-flex items-center gap-3 border border-ink bg-ink px-5 py-4 text-paper transition-colors hover:border-brick hover:bg-brick"
                  >
                    Book a free trial
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/membership-plans"
                    className="label-face inline-flex items-center gap-3 border border-ink px-5 py-4 text-ink transition-colors hover:bg-ink hover:text-paper"
                  >
                    See plans
                  </Link>
                </div>
              </div>

              <div
                data-stamp
                className="w-fit -rotate-6 border-2 border-brick px-5 py-3 text-brick lg:hidden"
              >
                <span className="label-face block text-[0.7rem]">
                  First session
                </span>
                <span className="display-face block text-3xl">On us</span>
              </div>
            </div>

            <div className="lg:col-span-5 lg:border-x lg:border-ink">
              <DuotoneImage
                src="/images/hero-pullup.jpg"
                alt="An athlete holding a strict pull-up on a bar in a dim gym."
                tone="ink"
                motion="none"
                hero
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[520px]"
                imageClassName="object-[50%_35%]"
              />
            </div>

            <div
              data-hero-fade
              className="flex flex-col justify-between gap-10 bg-ink p-6 text-paper lg:col-span-3 lg:p-8"
            >
              <div>
                <p className="label-face text-paper/70">The first move</p>
                <p className="display-face mt-4 text-[clamp(1.9rem,2.9vw,3.4rem)] leading-[0.86]">
                  One session.{" "}
                  <br />
                  No contract.
                </p>
              </div>
              <div>
                <p className="text-sm leading-6 text-paper">
                  Meet a coach, see the floor, and leave with a clear next step.
                </p>
                <Link
                  href="/free-trial"
                  className="label-face mt-6 inline-flex items-center gap-2 border-b border-paper/40 pb-1 text-paper transition-colors hover:border-paper"
                >
                  Claim your session
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
        <PlanStrip />
      </section>

      <Ticker />

      <section className="border-b border-ink bg-paper">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <SectionHeading
            title={
              <>
                Built for the{" "}
                <br />
                work.
              </>
            }
            intro="Strength is a skill. We coach the basics with intent — squat, hinge, push, pull, carry — then build the capacity to use them."
            action={{ label: "All services", href: "/services" }}
          />

          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <div className="relative lg:col-span-5">
              <DuotoneImage
                src="/images/deadlift.jpg"
                alt="A lifter setting up for a deadlift with chalk on the bar."
                tone="brick"
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="aspect-[4/5]"
              />
              <p className="label-face absolute bottom-4 left-4 z-10 bg-paper px-3 py-2 text-ink">
                The basics, coached.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="border-t border-ink">
                {services.slice(0, 4).map((service) => (
                  <Link
                    key={service.slug}
                    href="/services"
                    data-reveal
                    className="group flex items-start justify-between gap-6 border-b border-ink py-6 transition-colors hover:bg-ink hover:text-paper"
                  >
                    <div className="flex gap-5">
                      <span
                        className="mt-2 h-3 w-3 shrink-0 bg-brick"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="display-face text-[clamp(1.9rem,3vw,2.8rem)] transition-transform group-hover:translate-x-1">
                          {service.name}
                        </h3>
                        <p className="mt-2 max-w-lg text-base leading-7 text-muted transition-colors group-hover:text-paper/70">
                          {service.summary}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="mt-2 h-6 w-6 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-ink bg-ink text-paper">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
          <SectionHeading
            title="No guesswork on day one."
            intro="You do not need a plan before you walk in. That is what the first session is for."
          />

          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {steps.map((step, index) => (
              <li
                key={step.title}
                data-reveal
                className="border-t border-paper/25 pt-5"
              >
                <span className="label-face text-paper/70">
                  0{index + 1}
                </span>
                <h3 className="display-face mt-4 text-4xl">{step.title}</h3>
                <p className="mt-3 max-w-sm text-base leading-7 text-paper/70">
                  {step.copy}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b border-ink bg-ink text-paper">
        <div className="mx-auto max-w-[1440px] px-5 pb-16 sm:px-8 lg:px-12 lg:pb-24">
          <SectionHeading
            title="Pick your commitment."
            intro="One membership, four durations. Every plan includes the floor, the classes, and a starting assessment."
            action={{ label: "Compare plans", href: "/membership-plans" }}
          />
          <PlanBill />
          <p className="mt-4 max-w-xl text-sm leading-6 text-paper/50">
            Prices in PKR. Plans and prices are illustrative for this
            demonstration project. Ask the front desk about freezes,
            cancellations, and personal training.
          </p>
        </div>
      </section>

      <section className="border-b border-ink bg-paper">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <SectionHeading
            title="The people on the floor."
            intro="You are not buying a machine. You are buying attention, a plan, and someone who notices when something is off."
            action={{ label: "Meet the coaches", href: "/trainers" }}
          />
          <CoachGrid />
        </div>
      </section>

      <section className="relative border-b border-ink">
        <DuotoneImage
          src="/images/facility-floor.jpg"
          alt="The FitCore training floor with racks, benches, and dumbbells."
          tone="ink"
          motion="parallax"
          sizes="100vw"
          className="h-[440px] sm:h-[520px] lg:h-[620px]"
          imageClassName="brightness-[0.85]"
        />
        {/* A high-key photograph with paper type on it: the lower half has to
            sink into ink, while the top keeps the room visible. */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-ink from-0% via-ink/85 via-40% to-transparent to-80%"
          aria-hidden="true"
        />
        <div className="absolute inset-0 z-10 flex items-end">
          <div className="mx-auto w-full max-w-[1440px] px-5 pb-10 sm:px-8 lg:px-12 lg:pb-14">
            <p
              data-words
              className="display-face max-w-4xl text-[clamp(2.8rem,6vw,5.6rem)] text-paper"
            >
              {["One", "room.", "Good", "coaching.", "No", "theatre."].map(
                (word) => (
                  <span
                    key={word}
                    data-word
                    className="mr-[0.22em] inline-block"
                  >
                    {word}
                  </span>
                ),
              )}
            </p>
            <Link
              href="/about"
              className="label-face mt-6 inline-flex items-center gap-2 border-b border-paper pb-1 text-paper transition-opacity hover:opacity-70"
            >
              Inside FitCore
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <TrialCTA />

      <section className="border-b border-ink bg-paper text-ink">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-12 sm:px-8 lg:grid-cols-12 lg:items-end lg:px-12">
          <div data-reveal className="lg:col-span-5">
            <h2 className="display-face text-[clamp(2.8rem,5vw,4.8rem)]">
              Come see{" "}
              <br />
              the floor.
            </h2>
          </div>
          <div data-reveal className="grid gap-4 lg:col-span-4">
            <p className="flex items-start gap-3 text-base leading-7">
              <PinIcon className="mt-1 h-5 w-5 shrink-0" />
              {site.address}
            </p>
            <p className="flex items-start gap-3 text-base leading-7">
              <ClockIcon className="mt-1 h-5 w-5 shrink-0" />
              {site.hours[0].days}: {site.hours[0].time}
            </p>
          </div>
          <div
            data-reveal
            className="lg:col-span-3 lg:justify-self-end"
          >
            <Link
              href="/contact"
              className="label-face inline-flex items-center gap-3 border border-ink bg-ink px-5 py-4 text-paper transition-colors hover:bg-brick hover:border-brick"
            >
              Contact & directions
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
