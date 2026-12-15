import type { Metadata } from "next";
import Link from "next/link";
import { DuotoneImage } from "@/components/marketing/duotone-image";
import { PageHero } from "@/components/marketing/page-hero";
import { SectionHeading } from "@/components/marketing/section-heading";
import { TrialCTA } from "@/components/marketing/trial-cta";
import { ArrowUpRight } from "@/components/ui/icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "FitCore is a coach-led strength and conditioning gym in Islamabad. One room, clear plans, and coaching that pays attention.",
};

const beliefs = [
  {
    title: "Show up and do the work.",
    copy: "Training is not complicated. It is consistent, progressive, and occasionally boring. We build rooms for that, not for a highlight reel.",
  },
  {
    title: "A coach should see you.",
    copy: "Groups stay small enough that a coach can watch a rep, correct it, and remember what you did last week.",
  },
  {
    title: "Price it plainly.",
    copy: "Four durations, one list of what is included, no joining fee hidden in the fine print. If something costs extra, we say so.",
  },
  {
    title: "Leave better than you came.",
    copy: "Stronger, calmer, and more capable outside the gym. That is the point of all of it.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        tone="ink"
        title={
          <>
            A gym that{" "}
            <br />
            gets to the point.
          </>
        }
        intro="FitCore is one training floor in Islamabad, run by coaches who would rather fix your setup than sell you a programme you will not follow."
      >
        <div className="border border-paper/50 px-5 py-4 text-paper/80">
          <span className="label-face block text-[0.7rem] text-paper/70">
            The short version
          </span>
          <span className="display-face mt-1 block text-2xl">
            Coach-led. Plainly priced. Consistent.
          </span>
        </div>
      </PageHero>

      <section className="border-b border-ink bg-paper">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-12 lg:py-24">
          <div className="lg:col-span-5">
            <DuotoneImage
              src="/images/facility-floor.jpg"
              alt="Racks, benches, and dumbbells on the FitCore training floor."
              tone="brick"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="aspect-[4/5]"
            />
          </div>
          <div className="lg:col-span-7 lg:pl-8">
            <p className="label-face text-brick">Why we exist</p>
            <h2 data-reveal className="display-face mt-4 text-[clamp(2.6rem,5.5vw,5rem)]">
              The room is simple{" "}
              <br />
              on purpose.
            </h2>
            <div className="mt-6 max-w-2xl space-y-5 text-lg leading-8 text-muted">
              <p>
                Most people do not need more equipment, more apps, or another
                six-week challenge. They need somewhere close, a coach who
                remembers their name, and a plan they can repeat on a Tuesday
                when they are tired.
              </p>
              <p>
                So FitCore is deliberately small: one floor, a handful of
                coaches, and a schedule built around the hours people actually
                train. Strength and conditioning first. Everything else — the
                classes, the mobility work, the boxing — sits on that base.
              </p>
              <p>
                This site is a demonstration project. The gym, its coaches,
                prices, and photographs are illustrative, but the thinking
                behind them is the kind of place we would want to train in.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4">
              {site.principles.map((principle) => (
                <p key={principle} className="label-face flex items-center gap-3">
                  <span className="h-2 w-2 bg-brick" aria-hidden="true" />
                  {principle}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-ink bg-ink text-paper">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <SectionHeading
            title="What we believe."
            intro="Four ideas that decide how the floor runs, what we charge for, and who we hire."
          />
          <div className="mt-10 grid gap-px border border-paper/25 bg-paper/25 sm:grid-cols-2">
            {beliefs.map((belief, index) => (
              <article
                key={belief.title}
                data-reveal
                className="bg-ink p-6 lg:p-8"
              >
                <span className="label-face text-paper/70">0{index + 1}</span>
                <h3 className="display-face mt-4 text-[clamp(1.9rem,3vw,2.8rem)]">
                  {belief.title}
                </h3>
                <p className="mt-5 max-w-md text-base leading-7 text-paper/70">
                  {belief.copy}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-ink bg-paper">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <SectionHeading
            title="The floor."
            intro="Chalk, rubber, and enough space to move. No mirrors pretending to be coaching."
            action={{ label: "See services", href: "/services" }}
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              {
                src: "/images/dumbbells.jpg",
                alt: "A rack of dumbbells on the training floor.",
                label: "Free weights",
                tone: "ink" as const,
              },
              {
                src: "/images/battle-ropes.jpg",
                alt: "Battle ropes laid across the gym floor.",
                label: "Conditioning",
                tone: "ink" as const,
              },
              {
                src: "/images/boxing-gloves.jpg",
                alt: "Boxing gloves resting on the floor.",
                label: "Boxing",
                tone: "brick" as const,
              },
            ].map((item) => (
              <figure key={item.label} data-reveal>
                <DuotoneImage
                  src={item.src}
                  alt={item.alt}
                  tone={item.tone}
                  sizes="(min-width: 640px) 32vw, 100vw"
                  className="aspect-square"
                />
                <figcaption className="label-face mt-3 flex items-center justify-between">
                  {item.label}
                  <span className="h-2 w-2 bg-brick" aria-hidden="true" />
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-10">
            <Link
              href="/contact"
              className="label-face inline-flex items-center gap-3 border border-ink px-5 py-4 transition-colors hover:bg-ink hover:text-paper"
            >
              Come see it in person
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <TrialCTA />
    </>
  );
}
