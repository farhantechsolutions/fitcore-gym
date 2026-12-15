import Link from "next/link";
import { nav, site } from "@/lib/site";
import { ArrowUpRight, InstagramIcon } from "@/components/ui/icons";

// Computed once per server process. Reading the clock during render would make
// this prerendered footer request-dependent under Cache Components.
const currentYear = new Date().getFullYear();

export function PublicFooter() {
  return (
    <footer className="border-t border-ink bg-ink text-paper">
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 md:grid-cols-3 lg:grid-cols-12">
          <div className="md:col-span-3 lg:col-span-5">
            <p className="label-face text-paper/70">FitCore Gym</p>
            <p className="display-face mt-4 text-[clamp(4rem,9vw,8rem)] leading-[0.8]">
              Train
              <br />
              with intent.
            </p>
            <Link
              href="/free-trial"
              className="label-face mt-8 inline-flex items-center gap-3 border border-paper px-5 py-4 transition-colors hover:bg-paper hover:text-ink"
            >
              Book a free trial
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="lg:col-span-3">
            <h2 className="label-face text-paper/60">Explore</h2>
            <ul className="mt-5 space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-lg text-paper underline-offset-4 hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="label-face text-paper/60">Visit</h2>
            <address className="mt-5 not-italic leading-7 text-paper/85">
              {site.address}
            </address>
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-2 text-sm text-paper/70 underline-offset-4 transition-colors hover:text-paper hover:underline"
            >
              Get directions
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="lg:col-span-2">
            <h2 className="label-face text-paper/60">Hours</h2>
            <dl className="mt-5 space-y-3 text-sm">
              {site.hours.map((hour) => (
                <div key={hour.days}>
                  <dt className="text-paper/60">{hour.days}</dt>
                  <dd className="tabular-nums text-paper">{hour.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-paper/20 pt-6 text-xs text-paper/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {site.name}. A fictional demonstration
            project.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href={`mailto:${site.email}`}
              className="underline-offset-4 hover:underline"
            >
              {site.email}
            </a>
            <a
              href={site.phoneHref}
              className="tabular-nums underline-offset-4 hover:underline"
            >
              {site.phone}
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 underline-offset-4 hover:underline"
              aria-label="FitCore Gym on Instagram (illustrative)"
            >
              <InstagramIcon className="h-4 w-4" />
              Instagram
            </a>
          </div>
        </div>

        <p className="mt-6 max-w-3xl text-xs leading-5 text-paper/55">
          Plans, coach profiles, schedules, prices, and photography are
          illustrative. Photography sourced from Unsplash. No testimonials or
          performance claims are real.
        </p>
      </div>
    </footer>
  );
}
