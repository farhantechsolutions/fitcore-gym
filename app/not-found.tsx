import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";

export default function NotFound() {
  return (
    <div className="grain flex min-h-screen flex-col justify-between bg-paper text-ink">
      <div className="flex h-1.5" aria-hidden="true">
        <span className="w-3/5 bg-ink" />
        <span className="w-2/5 bg-brick" />
      </div>
      <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 py-16 sm:px-8 lg:px-12">
        <p className="label-face text-brick">404 / Off the floor</p>
        <h1 className="display-face mt-4 text-[clamp(4rem,14vw,12rem)] leading-[0.78]">
          Wrong
          <br />
          <span className="text-outline-ink">room.</span>
        </h1>
        <p className="mt-6 max-w-md text-lg leading-8 text-muted">
          This page is not part of the programme. Head back to the floor and
          start again.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="label-face inline-flex items-center gap-3 border border-ink bg-ink px-5 py-4 text-paper transition-colors hover:border-brick hover:bg-brick"
          >
            Back to FitCore
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            href="/free-trial"
            className="label-face inline-flex items-center gap-3 border border-ink px-5 py-4 transition-colors hover:bg-ink hover:text-paper"
          >
            Book a free trial
          </Link>
        </div>
      </main>
      <div className="h-3 bg-ink" aria-hidden="true" />
    </div>
  );
}
