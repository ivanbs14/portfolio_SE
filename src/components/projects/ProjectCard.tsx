import Image, { type ImageProps } from "next/image";
import Link from "next/link";
import { useId, type MouseEventHandler } from "react";
import type { ProjectTechnology } from "./ProjectTechnologies";

export type Project = {
  id: string;
  title: string;
  category: string;
  description?: string;
  technologies?: readonly ProjectTechnology[];
  imageSrc: ImageProps["src"];
  imagePosition?: string;
  repositoryUrl?: string;
  demoUrl?: string;
  youtubeVideoId?: string;
  featured?: boolean;
};

type ProjectCardProps = {
  project: Project;
  onOpenDetails: MouseEventHandler<HTMLButtonElement>;
};

export function ProjectCard({ project, onOpenDetails }: ProjectCardProps) {
  const titleId = useId();
  const borderClass = project.featured
    ? "border-[#9bff86] ring-1 ring-[#9bff86]"
    : "border-white/10";

  return (
    <article
      className={`group relative isolate flex aspect-[5/6] w-full flex-col justify-end overflow-hidden rounded-[20px] border bg-[#141519] hover:border-[#9bff86] hover:ring-1 hover:ring-[#9bff86] ${borderClass}`}
    >
      <button
        type="button"
        aria-haspopup="dialog"
        aria-labelledby={titleId}
        onClick={onOpenDetails}
        className="absolute inset-0 z-10 cursor-pointer rounded-[inherit] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#9bff86]"
      />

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
          <h2 id={titleId} className="text-lg leading-tight font-semibold tracking-tight text-white lg:text-xl">
            {project.title}
          </h2>
          <p className="mt-1 text-sm text-white/70 lg:text-base">
            {project.category}
          </p>
        </div>

        {project.repositoryUrl && (
          <Link
            href={project.repositoryUrl}
            aria-label={`${project.title} · GitHub`}
            className="relative z-20 grid size-9 shrink-0 place-items-center rounded-full bg-black/45 text-white hover:bg-[#9bff86] hover:text-[#101114] focus-visible:bg-[#9bff86] focus-visible:text-[#101114] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9bff86]"
          >
            <svg
              aria-hidden="true"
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
          </Link>
        )}
      </div>
    </article>
  );
}
