import Image from "next/image";
import type { Locale } from "@/lib/locales";
import { experienceMessages } from "@/messages/experience";
import { ExperienceAreasCard } from "./ExperienceAreasCard";
import { ExperienceBadge } from "./ExperienceBadge";
import { ExperienceCard } from "./ExperienceCard";

type ExperienceSectionProps = {
  locale: Locale;
};

export function ExperienceSection({ locale }: ExperienceSectionProps) {
  const { label, years, areas, experiences } = experienceMessages[locale];

  return (
    <section
      aria-label={label}
      className="my-6 grid items-start gap-6 lg:grid-cols-[minmax(0,22%)_minmax(0,1fr)] lg:gap-x-7"
    >
      <div className="mx-auto grid w-full max-w-xs gap-4 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:max-w-none">
        <div className="relative mx-auto aspect-[1040/1512] w-full max-w-[260px] lg:max-w-none">
          <Image
            src="/images/Escudo_contact.png"
            alt="Ivan Barbosa - Software Engineer"
            fill
            sizes="(min-width: 1280px) 268px, (min-width: 1024px) 22vw, 260px"
            className="object-contain object-center"
          />
        </div>
        <ExperienceAreasCard title={areas.title} items={areas.items} />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 lg:col-start-2">
        <p className="text-lg text-white/70 sm:text-xl">{label}</p>
        <ExperienceBadge years={years} label={label} />
      </div>

      <ol
        role="list"
        className="relative grid list-none gap-5 pl-7 before:absolute before:inset-y-0 before:left-[7px] before:w-px before:bg-linear-to-b before:from-accent/20 before:via-accent before:to-accent/20 sm:gap-6 sm:pl-10 lg:col-start-2"
      >
        {experiences.map((experience) => (
          <li key={experience.id} className="relative min-w-0">
            <span
              aria-hidden="true"
              className="absolute top-9 -left-7 z-10 size-4 rounded-full bg-accent shadow-[0_0_14px] shadow-accent/60 ring-2 ring-background sm:-left-10"
            />
            <span
              aria-hidden="true"
              className="absolute top-11 -left-5 h-px w-5 bg-accent/50 sm:-left-8 sm:w-8"
            />
            <ExperienceCard experience={experience} />
          </li>
        ))}
      </ol>
    </section>
  );
}
