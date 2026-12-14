import Image from "next/image";

export type Technology = {
  label: string;
  symbol: string;
  color: string;
  iconSrc?: string;
};

export type Experience = {
  id: string;
  company: string;
  brand: string;
  brandColor?: string;
  logoSrc?: string;
  title: string;
  period: string;
  location: string;
  description: string;
  technologies: readonly Technology[];
};

function TechnologyBadge({ technology }: { technology: Technology }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-teal-100/20 bg-[#071315] px-3 py-1.5 text-sm font-medium text-white">
      {technology.iconSrc ? (
        <Image src={technology.iconSrc} alt="" width={20} height={20} className="size-5 object-contain" />
      ) : (
        <span aria-hidden="true" className="font-bold" style={{ color: technology.color }}>
          {technology.symbol}
        </span>
      )}
      {technology.label}
    </span>
  );
}

export function ExperienceCard({ experience }: { experience: Experience }) {
  const { brand, brandColor, logoSrc, company, title, period, location, description, technologies } = experience;

  return (
    <article className="grid gap-4 rounded-2xl border border-teal-100/25 bg-linear-to-br from-[#0c1c1f] to-[#071215] p-4 text-foreground shadow-lg shadow-black/30 sm:p-5 lg:grid-cols-[8rem_minmax(0,1fr)] xl:grid-cols-[9rem_minmax(0,1fr)]">
      <div
        aria-hidden="true"
        className="grid min-h-12 w-fit min-w-20 place-items-center self-start rounded-xl border border-teal-100/20 bg-[#071315] px-3 py-2 lg:min-h-16 lg:w-full"
      >
        {logoSrc ? (
          <span className="grid h-8 w-24 place-items-center lg:h-11 lg:w-full">
            <Image src={logoSrc} alt="" width={132} height={44} className="h-auto max-h-full w-auto max-w-full rounded-md" />
          </span>
        ) : (
          <span className="text-lg font-extrabold tracking-tight xl:text-xl" style={{ color: brandColor }}>
            {brand}
          </span>
        )}
      </div>

      <div className="min-w-0 space-y-4">
        <header className="flex flex-wrap items-start gap-x-5 gap-y-3">
          <span className="inline-flex rounded-full border border-accent bg-accent/5 px-3 py-1 text-sm font-semibold">
            {period}
          </span>
          <h2 className="min-w-0 flex-1 basis-52 text-lg leading-tight font-bold sm:text-xl">
            {title}
            <span className="mt-1 block text-sm font-normal text-slate-300 sm:text-base">{company}</span>
          </h2>
          <p className="flex items-start gap-2 text-sm text-slate-300">
            <span aria-hidden="true" className="mt-0.5 grid size-3.5 shrink-0 rotate-[-45deg] place-items-center rounded-full rounded-bl-none bg-slate-300">
              <span className="size-1.5 rounded-full bg-[#0c1c1f]" />
            </span>
            {location}
          </p>
        </header>
        <p className="max-w-prose text-sm leading-relaxed text-slate-200 sm:max-w-none sm:text-base">
          {description}
        </p>
        <ul className="flex list-none flex-wrap gap-2" role="list">
          {technologies.map((technology) => (
            <li key={technology.label}>
              <TechnologyBadge technology={technology} />
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
