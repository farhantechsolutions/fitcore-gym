import type { Metadata } from "next";
import { EnquiryForm } from "@/components/marketing/enquiry-form";
import { FaqList } from "@/components/marketing/faq-list";
import { CheckIcon, ClockIcon, PinIcon } from "@/components/ui/icons";
import { faqs, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Free trial",
  description:
    "Book a free coached session at FitCore Gym in Islamabad. One session, a look around the floor, and a clear next step. No contract.",
};

const included = [
  "One coached session on the floor",
  "A short movement assessment",
  "A look around the changing rooms and space",
  "An honest answer on what to do next",
];

const trialFaqs = faqs.filter((faq) =>
  ["How does the free trial work?", "What should I bring?", "Is personal training included?"].includes(
    faq.question,
  ),
);

export default function FreeTrialPage() {
  return (
    <>
      <section className="grain relative overflow-hidden border-b border-ink bg-brick text-paper">
        <div className="relative z-10 mx-auto grid max-w-[1440px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:items-start lg:gap-12 lg:px-12 lg:py-24">
          <div className="lg:col-span-6">
            <p className="label-face text-paper">No contract · No sales call</p>
            <h1 className="display-face mt-5 text-[clamp(4rem,10vw,8.5rem)] leading-[0.8]">
              <span data-hero-line className="block">
                Your first
              </span>
              <span data-hero-line className="block">
                session is
              </span>
              <span data-hero-line className="block">
                <span className="text-outline-paper">on us.</span>
              </span>
            </h1>
            <p
              data-hero-fade
              className="mt-6 max-w-lg text-lg leading-8 text-paper"
            >
              Come in, train with a coach, and see how the floor feels before you
              spend a rupee. One session, no obligation, no pressure to join.
            </p>

            <ul
              data-hero-fade
              className="mt-8 space-y-3"
            >
              {included.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base leading-7">
                  <CheckIcon className="mt-1 h-5 w-5 shrink-0 text-paper" />
                  {item}
                </li>
              ))}
            </ul>

            <div
              data-hero-fade
              className="mt-10 grid gap-3 border-t border-paper/30 pt-6 text-sm text-paper sm:grid-cols-2"
            >
              <p className="flex items-start gap-3">
                <PinIcon className="mt-1 h-5 w-5 shrink-0 text-paper" />
                {site.address}
              </p>
              <p className="flex items-start gap-3">
                <ClockIcon className="mt-1 h-5 w-5 shrink-0 text-paper" />
                {site.hours[0].days}: {site.hours[0].time}
              </p>
            </div>
          </div>

          <div
            data-hero-fade
            className="lg:col-span-6 lg:pl-4"
          >
            <EnquiryForm kind="trial" />
            <p className="mt-4 text-xs leading-5 text-paper">
              This is a demonstration form. Details are stored locally for the
              duration of the project and are not sent to a real gym.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-ink bg-paper">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-24">
          <div className="lg:col-span-4">
            <p className="label-face text-brick">What happens next</p>
            <h2 className="display-face mt-4 text-[clamp(2.6rem,5vw,4.4rem)]">
              Simple on{" "}
              <br />
              purpose.
            </h2>
          </div>
          <ol className="grid gap-8 sm:grid-cols-3 lg:col-span-8">
            {[
              {
                title: "We call",
                copy: "Within one working day, to confirm a time that actually suits your week.",
              },
              {
                title: "You train",
                copy: "A coach meets you, runs a short assessment, and takes you through a session.",
              },
              {
                title: "You decide",
                copy: "No follow-up pressure. If it is not for you, that is a perfectly good answer.",
              },
            ].map((step, index) => (
              <li
                key={step.title}
                data-reveal
                className="border-t border-ink pt-5"
              >
                <span className="label-face text-brick">0{index + 1}</span>
                <h3 className="display-face mt-4 text-3xl">{step.title}</h3>
                <p className="mt-3 text-base leading-7 text-muted">{step.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b border-ink bg-paper">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-24">
          <div className="lg:col-span-4">
            <p className="label-face text-brick">Questions</p>
            <h2 className="display-face mt-3 text-[clamp(2.4rem,4vw,3.6rem)]">
              Before{" "}
              <br />
              you come.
            </h2>
          </div>
          <div className="lg:col-span-8">
            <FaqList items={trialFaqs} />
          </div>
        </div>
      </section>
    </>
  );
}
