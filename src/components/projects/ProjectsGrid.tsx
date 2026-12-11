import { ProjectCard, type Project } from "./ProjectCard";

type ProjectsGridProps = {
  projects: readonly Project[];
};

export function ProjectsGrid({ projects }: ProjectsGridProps) {
  return (
    <ul
      role="list"
      className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4"
    >
      {projects.map((project) => (
        <li key={project.id} className="min-w-0">
          <ProjectCard project={project} />
        </li>
      ))}
    </ul>
  );
}
