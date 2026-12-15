import type { Metadata } from "next";
import { EnquiryForm } from "@/components/marketing/enquiry-form";
import { PageHero } from "@/components/marketing/page-hero";
import {
  ArrowUpRight,
  ClockIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
} from "@/components/ui/icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Find FitCore Gym in F-7, Islamabad. Opening hours, phone, email, directions, and an enquiry form.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        tone="ink"
        title={
          <>
            Come see{" "}
            <br />
            the floor.
          </>
        }
        intro="Walk in during opening hours, call the front desk, or send a note below. A real person answers."
      >
        <a
          href={site.phoneHref}
          className="label-face inline-flex items-center gap-3 border border-paper bg-paper px-5 py-4 text-ink transition-colors hover:bg-brick hover:text-paper"
        >
          <PhoneIcon className="h-4 w-4" />
          Call the gym
        </a>
      </PageHero>

      <section className="border-b border-ink bg-paper">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-24">
          <div data-reveal className="lg:col-span-5">
            <p className="label-face text-brick">Find us</p>
            <h2 className="display-face mt-4 text-[clamp(2.6rem,5vw,4.4rem)]">
              F-7, Islamabad.
            </h2>

            <div className="mt-8 space-y-6">
              <div className="flex items-start gap-4 border-t border-ink pt-5">
                <PinIcon className="mt-1 h-5 w-5 shrink-0 text-brick" />
                <div>
                  <h3 className="label-face text-muted">Address</h3>
                  <address className="mt-2 not-italic text-lg leading-7">
                    {site.address}
                  </address>
                  <a
                    href={site.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-2 text-sm text-brick underline-offset-4 hover:underline"
                  >
                    Open in Google Maps
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 border-t border-ink pt-5">
                <ClockIcon className="mt-1 h-5 w-5 shrink-0 text-brick" />
                <div className="w-full">
                  <h3 className="label-face text-muted">Opening hours</h3>
                  <dl className="mt-2 space-y-2">
                    {site.hours.map((hour) => (
                      <div
                        key={hour.days}
                        className="flex items-baseline justify-between gap-6 border-b border-line pb-2 text-base last:border-0"
                      >
                        <dt>{hour.days}</dt>
                        <dd className="tabular-nums">{hour.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div className="flex items-start gap-4 border-t border-ink pt-5">
                <PhoneIcon className="mt-1 h-5 w-5 shrink-0 text-brick" />
                <div>
                  <h3 className="label-face text-muted">Phone</h3>
                  <a
                    href={site.phoneHref}
                    className="mt-2 block text-lg tabular-nums underline-offset-4 hover:underline"
                  >
                    {site.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 border-t border-ink pt-5">
                <MailIcon className="mt-1 h-5 w-5 shrink-0 text-brick" />
                <div>
                  <h3 className="label-face text-muted">Email</h3>
                  <a
                    href={`mailto:${site.email}`}
                    className="mt-2 block text-lg underline-offset-4 hover:underline"
                  >
                    {site.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-10 border border-ink bg-ink p-6 text-paper">
              <p className="label-face text-paper/70">No appointment needed</p>
              <p className="display-face mt-3 text-3xl">
                Walk in during{" "}
                <br />
                opening hours.
              </p>
              <p className="mt-3 text-sm leading-6 text-paper/70">
                Ask for the front desk and we will show you around. If you would
                rather book ahead, use the free trial form.
              </p>
            </div>
          </div>

          <div data-reveal className="lg:col-span-7">
            <EnquiryForm kind="enquiry" />
            <p className="mt-4 text-xs leading-5 text-muted">
              Contact details are illustrative for this demonstration project.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-ink bg-ink text-paper">
        <div className="mx-auto grid max-w-[1440px] gap-6 px-5 py-12 sm:px-8 lg:grid-cols-3 lg:px-12">
          {[
            {
              label: "By car",
              copy: "Street parking is available around the block. Allow a few extra minutes in the evening.",
            },
            {
              label: "On foot",
              copy: "A short walk from the main F-7 markaz. Look for the black sign above the door.",
            },
            {
              label: "First visit",
              copy: "Arrive 10 minutes early so we can show you the changing rooms and the floor.",
            },
          ].map((item) => (
            <div key={item.label} data-reveal className="border-t border-paper/25 pt-5">
              <h3 className="label-face text-paper/70">{item.label}</h3>
              <p className="mt-3 text-base leading-7 text-paper/70">
                {item.copy}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
