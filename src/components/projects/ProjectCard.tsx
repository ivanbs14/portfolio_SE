import Image from "next/image";
import Link from "next/link";

export type Project = {
  id: string;
  title: string;
  category: string;
  imageSrc: string;
  imagePosition?: string;
  href?: string;
  featured?: boolean;
};

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const { href } = project;
  const borderClass = project.featured
    ? "border-[#9bff86] ring-1 ring-[#9bff86]"
    : "border-white/10";
  const cardClassName = `relative isolate flex aspect-[5/6] w-full flex-col justify-end overflow-hidden rounded-[20px] border bg-[#141519] ${borderClass}`;
  const content = (
    <>
      <Image
        src={project.imageSrc}
        alt=""
        fill
        sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
        className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
        style={{ objectPosition: project.imagePosition }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#101114] via-[#101114]/25 to-transparent"
      />

      <div className="relative flex items-end justify-between gap-3 p-5 sm:p-6">
        <div className="min-w-0">
          <h2 className="text-lg leading-tight font-semibold tracking-tight text-white lg:text-xl">
            {project.title}
          </h2>
          <p className="mt-1 text-sm text-white/70 lg:text-base">
            {project.category}
          </p>
        </div>

        {href && (
          <span
            aria-hidden="true"
            className="grid size-9 shrink-0 place-items-center rounded-full bg-black/45 text-white group-hover:bg-[#9bff86] group-hover:text-[#101114] group-focus-visible:bg-[#9bff86] group-focus-visible:text-[#101114]"
          >
            <svg
              className="size-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 19 19 5M7 5h12v12" />
            </svg>
          </span>
        )}
      </div>
    </>
  );

  return (
    <article className="min-w-0">
      {href ? (
        <Link
          href={href}
          className={`group ${cardClassName} hover:border-[#9bff86] hover:ring-1 hover:ring-[#9bff86] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9bff86]`}
        >
          {content}
        </Link>
      ) : (
        <div className={cardClassName}>{content}</div>
      )}
    </article>
  );
}
