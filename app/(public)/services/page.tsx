import type { Metadata } from "next";
import Link from "next/link";
import { DuotoneImage } from "@/components/marketing/duotone-image";
import { PageHero } from "@/components/marketing/page-hero";
import { SectionHeading } from "@/components/marketing/section-heading";
import { TrialCTA } from "@/components/marketing/trial-cta";
import { ArrowUpRight } from "@/components/ui/icons";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Strength and conditioning, personal training, small-group classes, mobility, boxing fundamentals, and open floor access at FitCore Gym.",
};

const facilityFacts = [
  { label: "Training floor", value: "Racks, platforms, free weights" },
  { label: "Conditioning", value: "Rowers, bikes, sleds, ropes" },
  { label: "Group space", value: "Small classes, coach on the floor" },
  { label: "Changing rooms", value: "Lockers and showers" },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title={
          <>
            Six ways{" "}
            <br />
            to train.
          </>
        }
        intro="Every service sits on the same base: a coach, a plan, and a room built for the work. Pick the format that fits your week."
      >
        <div className="border border-ink/40 px-5 py-4">
          <span className="label-face block text-[0.7rem] text-brick">
            Included in every plan
          </span>
          <span className="display-face mt-1 block text-2xl">
            Classes + starting assessment
          </span>
        </div>
      </PageHero>

      <section className="border-b border-ink bg-paper">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <div className="space-y-16 lg:space-y-24">
            {services.map((service, index) => {
              const flipped = index % 2 === 1;

              return (
                <article
                  key={service.slug}
                  id={service.slug}
                  data-reveal
                  className="grid scroll-mt-28 gap-8 lg:grid-cols-12 lg:items-center"
                >
                  <div
                    className={`lg:col-span-6 ${
                      flipped ? "lg:order-2 lg:pl-10" : "lg:pr-10"
                    }`}
                  >
                    <DuotoneImage
                      src={service.image}
                      alt={service.alt}
                      tone="ink"
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="aspect-[5/4]"
                    />
                  </div>

                  <div className={`lg:col-span-6 ${flipped ? "lg:order-1" : ""}`}>
                    <div className="flex items-center gap-4">
                      <span className="label-face text-brick">
                        0{index + 1}
                      </span>
                      <span className="h-px flex-1 bg-ink/20" aria-hidden="true" />
                      <span className="label-face text-muted">
                        {service.format}
                      </span>
                    </div>
                    <h2 className="display-face mt-4 text-[clamp(2.6rem,5vw,4.8rem)]">
                      {service.name}
                    </h2>
                    <p className="mt-5 max-w-xl text-lg leading-8 text-muted">
                      {service.summary}
                    </p>
                    <p className="mt-5 max-w-xl border-l-2 border-brick pl-4 text-base leading-7">
                      <span className="label-face mr-2 text-brick">For</span>
                      {service.forWhom}
                    </p>
                    <Link
                      href="/free-trial"
                      className="label-face mt-7 inline-flex items-center gap-2 border-b border-ink pb-1 transition-colors hover:text-brick"
                    >
                      Try a session
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-b border-ink bg-ink text-paper">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
          <SectionHeading
            title="On the floor."
            intro="The equipment is a means, not the offer. Here is what you will actually find."
          />
          <dl className="mt-10 grid gap-px border border-paper/25 bg-paper/25 sm:grid-cols-2">
            {facilityFacts.map((fact) => (
              <div key={fact.label} data-reveal className="bg-ink p-6">
                <dt className="label-face text-paper/60">{fact.label}</dt>
                <dd className="mt-2 text-xl font-semibold">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 max-w-xl text-sm leading-6 text-paper/60">
            Personal training is a separate add-on, booked directly with a
            coach. Class times are confirmed at the front desk.
          </p>
        </div>
      </section>

      <TrialCTA
        title="Not sure where you fit?"
        copy="Tell us what you are working towards. We will point you at the right format — and tell you honestly if the gym is not the right place."
      />
    </>
  );
}
