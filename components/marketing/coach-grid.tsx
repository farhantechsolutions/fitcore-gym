import { coaches } from "@/lib/site";
import { DuotoneImage } from "@/components/marketing/duotone-image";

export function CoachGrid() {
  const [lead, ...rest] = coaches;

  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-12">
      <article data-reveal className="lg:col-span-7">
        <DuotoneImage
          src={lead.image}
          alt={lead.alt}
          tone="brick"
          className="aspect-[5/4]"
          sizes="(min-width: 1024px) 58vw, 100vw"
        />
        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h3 className="display-face text-[clamp(2.4rem,4vw,4rem)]">
              {lead.name}
            </h3>
            <p className="label-face mt-2 text-brick">{lead.role}</p>
          </div>
          <p className="max-w-sm text-base leading-7 text-muted">{lead.bio}</p>
        </div>
      </article>

      <div className="grid gap-8 sm:grid-cols-3 sm:gap-10 lg:col-span-5 lg:grid-cols-1">
        {rest.map((coach) => (
          <article
            key={coach.name}
            data-reveal
            className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr] lg:items-center"
          >
            <DuotoneImage
              src={coach.image}
              alt={coach.alt}
              tone="ink"
              className="aspect-[4/3] sm:aspect-[4/5]"
              sizes="(min-width: 1024px) 220px, (min-width: 640px) 28vw, 100vw"
            />
            <div>
              <h3 className="display-face text-3xl">{coach.name}</h3>
              <p className="label-face mt-2 text-muted">{coach.role}</p>
              <p className="mt-3 text-base leading-7 text-muted sm:text-sm sm:leading-6">
                {coach.bio}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
