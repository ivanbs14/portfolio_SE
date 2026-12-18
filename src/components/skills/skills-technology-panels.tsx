import { FaAws } from "react-icons/fa";
import { LuBox, LuLayers, LuSparkles } from "react-icons/lu";
import {
  SiClaude,
  SiDocker,
  SiGithub,
  SiGithubactions,
  SiGithubcopilot,
  SiN8N,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiTypescript,
} from "react-icons/si";

import { CardEntranceList } from "../component/CardEntranceList";
import { TechnologyPanel, type TechnologyItem } from "./technology-panel";

const docker: TechnologyItem = {
  label: "Docker",
  icon: SiDocker,
  color: "#2496ED",
};

const stack = [
  { label: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
  { label: "React", icon: SiReact, color: "#61DAFB" },
  { label: "TypeScript", icon: SiTypescript, color: "#60A5FA" },
  { label: "Node.js", icon: SiNodedotjs, color: "#83CD29" },
  { label: "NestJS", icon: SiNestjs, color: "#E0234E" },
  { label: "Prisma", icon: SiPrisma, color: "#E2E8F0" },
  { label: "PostgreSQL", icon: SiPostgresql, color: "#699DC8" },
  docker,
] satisfies readonly TechnologyItem[];

const tools = [
  { label: "Git / GitHub", icon: SiGithub, color: "#FFFFFF" },
  docker,
  {
    label: "CI/CD",
    detail: "(GitHub Actions)",
    icon: SiGithubactions,
    color: "#38BDF8",
  },
  { label: "AWS / S3", icon: FaAws, color: "#FF9900" },
  { label: "GitHub Copilot", icon: SiGithubcopilot, color: "#BFDBFE" },
  { label: "Claude Code", icon: SiClaude, color: "#D97757" },
  { label: "Cursor", icon: LuBox, color: "#E2E8F0" },
  { label: "n8n", icon: SiN8N, color: "#EA4B71" },
] satisfies readonly TechnologyItem[];

type SkillsTechnologyPanelsProps = {
  stackTitle: string;
  toolsTitle: string;
};

export function SkillsTechnologyPanels({
  stackTitle,
  toolsTitle,
}: SkillsTechnologyPanelsProps) {
  return (
    <CardEntranceList
      as="div"
      className="grid grid-cols-1 gap-5 [--card-entrance-offset:-4rem] [--card-entrance-start-opacity:1] lg:grid-cols-2 lg:gap-7"
    >
      <TechnologyPanel
        id="skills-main-stack"
        title={stackTitle}
        icon={LuLayers}
        items={stack}
      />
      <TechnologyPanel
        id="skills-tools-and-ai"
        title={toolsTitle}
        icon={LuSparkles}
        items={tools}
      />
    </CardEntranceList>
  );
}
