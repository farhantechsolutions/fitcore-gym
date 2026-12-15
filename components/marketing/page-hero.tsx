import type { ReactNode } from "react";

type Tone = "paper" | "ink" | "brick";

const tones: Record<Tone, string> = {
  paper: "bg-paper text-ink",
  ink: "bg-ink text-paper",
  brick: "bg-brick text-paper",
};

type PageHeroProps = {
  title: ReactNode;
  intro: string;
  tone?: Tone;
  children?: ReactNode;
};

export function PageHero({
  title,
  intro,
  tone = "paper",
  children,
}: PageHeroProps) {
  return (
    <section
      className={`grain relative overflow-hidden border-b border-ink ${tones[tone]}`}
    >
      <div className="relative z-10 mx-auto grid max-w-[1440px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:items-end lg:px-12 lg:py-24">
        <div className="lg:col-span-9">
          <h1
            data-hero-line
            className="display-face text-[clamp(3.8rem,9.5vw,8.5rem)]"
          >
            {title}
          </h1>
          <p
            data-hero-fade
            className="mt-6 max-w-2xl text-lg leading-8"
          >
            {intro}
          </p>
        </div>
        <div
          data-hero-fade
          className="flex items-end lg:col-span-3 lg:justify-end"
        >
          {children}
        </div>
      </div>
    </section>
  );
}
