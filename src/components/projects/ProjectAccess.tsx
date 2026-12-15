import { FaGithub } from "react-icons/fa6";
import { LuExternalLink } from "react-icons/lu";
import type { ProjectDetailsLabels } from "@/messages/projects";
import { ProjectDetailSection } from "./ProjectDetailSection";

type ProjectAccessProps = {
  labels: ProjectDetailsLabels["access"];
  repositoryUrl?: string;
  demoUrl?: string;
};

const actionClass =
  "flex min-h-11 w-full items-center justify-center gap-1.5 rounded-xl border px-2 py-2 text-center text-xs leading-tight font-bold sm:min-h-12 sm:gap-2 sm:px-3 sm:text-sm lg:min-h-14";

export function ProjectAccess({ labels, repositoryUrl, demoUrl }: ProjectAccessProps) {
  const actions = [
    {
      label: labels.repository,
      url: repositoryUrl?.trim(),
      icon: FaGithub,
      appearance: "border-accent/80 bg-white/5 text-foreground",
      hover: "hover:bg-accent/15",
    },
    {
      label: labels.demo,
      url: demoUrl?.trim(),
      icon: LuExternalLink,
      appearance: "border-accent bg-accent text-[#101114]",
      hover: "shadow-[0_0_1rem] shadow-accent/25 hover:brightness-110",
    },
  ].filter(({ url }) => url);

  if (!actions.length) return null;

  return (
    <ProjectDetailSection title={labels.title}>
      <ul role="list" className="flex gap-2">
        {actions.map(({ label, url, icon: Icon, appearance, hover }) => (
          <li key={label} className="flex min-w-0 flex-1">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className={`${actionClass} ${appearance} ${hover} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`}
            >
              <Icon aria-hidden="true" className="size-4 shrink-0 sm:size-5" />
              <span>{label}</span>
            </a>
          </li>
        ))}
      </ul>
    </ProjectDetailSection>
  );
}
