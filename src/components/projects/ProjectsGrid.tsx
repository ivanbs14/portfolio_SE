"use client";

import Image from "next/image";
import { useId, useRef, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { LuX } from "react-icons/lu";
import { CardEntranceList } from "@/components/component/CardEntranceList";
import type { Locale } from "@/lib/locales";
import type { ProjectDetailsLabels } from "@/messages/projects";
import { ProjectAccess } from "./ProjectAccess";
import { ProjectCard, type Project } from "./ProjectCard";
import { ProjectTechnologies } from "./ProjectTechnologies";
import { ProjectVideo } from "./ProjectVideo";

type ProjectsGridProps = {
  projects: readonly Project[];
  detailsLabels: ProjectDetailsLabels;
  locale: Locale;
};

export function ProjectsGrid({ projects, detailsLabels, locale }: ProjectsGridProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogContentRef = useRef<HTMLDivElement>(null);
  const [activeProject, setActiveProject] = useState<Project>();
  const activeVideoId = activeProject?.youtubeVideoId?.trim();
  const titleId = useId();
  const descriptionId = useId();

  function openDetails(project: Project, event: MouseEvent<HTMLButtonElement>) {
    const dialog = dialogRef.current;
    if (!dialog) return;

    event.currentTarget.focus({ preventScroll: true });
    // Set the accessible name before showModal moves focus into the dialog.
    flushSync(() => setActiveProject(project));
    dialog.autofocus = true;
    dialog.showModal();
    dialogContentRef.current?.scrollTo(0, 0);
  }

  function closeOnBackdropClick(event: MouseEvent<HTMLDialogElement>) {
    const dialog = event.currentTarget;
    const { top, right, bottom, left } = dialog.getBoundingClientRect();

    if (
      event.target === dialog &&
      (event.clientX < left ||
        event.clientX >= right ||
        event.clientY < top ||
        event.clientY >= bottom)
    ) {
      dialog.close();
    }
  }

  return (
    <>
      <CardEntranceList
        sequential
        className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4"
      >
        {projects.map((project) => (
          <li key={project.id} className="min-w-0">
            <ProjectCard
              project={project}
              onOpenDetails={(event) => openDetails(project, event)}
            />
          </li>
        ))}
      </CardEntranceList>

      <dialog
        ref={dialogRef}
        aria-label={activeProject ? undefined : detailsLabels.title}
        aria-labelledby={activeProject ? titleId : undefined}
        aria-describedby={activeProject?.description ? descriptionId : undefined}
        className="project-detail-dialog overflow-hidden text-foreground"
        onClick={closeOnBackdropClick}
        onClose={(event) => {
          if (!event.currentTarget.open) setActiveProject(undefined);
        }}
      >
        <button
          type="button"
          aria-label={detailsLabels.close}
          onClick={() => dialogRef.current?.close()}
          className="absolute end-4 top-4 z-10 grid size-9 cursor-pointer place-items-center rounded-full border border-white/30 bg-[#111a1c] hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:end-5 sm:top-5"
        >
          <LuX aria-hidden="true" className="size-4" />
        </button>
        {activeProject && (
          <div
            ref={dialogContentRef}
            className="min-h-0 w-full overflow-y-auto"
          >
            <div className="grid gap-3 px-5 pt-14 pb-6 sm:px-8 sm:pt-6 sm:pb-8 lg:px-10 xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] xl:items-center xl:gap-5 xl:pt-14">
              <div className="min-w-0 max-w-[26rem]">
                <div className="relative ps-6 sm:ps-8 lg:ps-10">
                  <h2
                    id={titleId}
                    className="text-2xl leading-none font-bold tracking-tight italic before:absolute before:start-2 before:top-0 before:h-[0.94em] before:w-1 before:-skew-x-[20deg] before:bg-accent sm:text-3xl lg:text-4xl lg:before:w-1.5"
                  >
                    {activeProject.title}
                  </h2>
                  <p className="mt-1.5 text-base leading-tight text-foreground/90 sm:text-lg lg:text-xl">
                    {activeProject.category}
                  </p>
                </div>

                {activeProject.description && (
                  <p
                    id={descriptionId}
                    className="relative mt-3 ps-6 text-sm leading-snug before:absolute before:inset-y-0 before:start-1.5 before:w-0.5 before:-skew-x-[4deg] before:bg-accent sm:ps-8 sm:text-base lg:mt-4 lg:text-lg lg:before:w-[3px]"
                  >
                    {activeProject.description}
                  </p>
                )}

                <ProjectTechnologies
                  title={detailsLabels.technologies}
                  technologies={activeProject.technologies}
                />
                <ProjectAccess
                  labels={detailsLabels.access}
                  repositoryUrl={activeProject.repositoryUrl}
                  demoUrl={activeProject.demoUrl}
                />
              </div>

              {activeVideoId ? (
                <ProjectVideo
                  key={activeVideoId}
                  videoId={activeVideoId}
                  projectTitle={activeProject.title}
                  locale={locale}
                  labels={detailsLabels.video}
                />
              ) : (
                <div className="relative aspect-video max-h-64 w-full max-w-2xl overflow-hidden rounded-[20px] border border-accent/75 bg-[#091215] shadow-[0_0_22px] shadow-accent/10 sm:max-h-[min(16rem,28dvh)] xl:max-h-none">
                  <Image
                    src={activeProject.imageSrc}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 42vw, (min-width: 768px) 42rem, 100vw"
                    className="object-contain"
                  />
                </div>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
