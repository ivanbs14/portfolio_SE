import {
  SiArduino,
  SiCmake,
  SiCplusplus,
  SiDocker,
  SiEspressif,
  SiGit,
  SiNextdotjs,
  SiNodedotjs,
  SiPlatformio,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { ProjectDetailSection } from "./ProjectDetailSection";

const technologyBadges = {
  react: { label: "React", icon: SiReact, color: "#61DAFB" },
  nextjs: { label: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
  typescript: { label: "TypeScript", icon: SiTypescript, color: "#60A5FA" },
  nodejs: { label: "Node.js", icon: SiNodedotjs, color: "#83CD29" },
  postgresql: { label: "PostgreSQL", icon: SiPostgresql, color: "#699DC8" },
  prisma: { label: "Prisma", icon: SiPrisma, color: "#E2E8F0" },
  tailwindcss: { label: "Tailwind", icon: SiTailwindcss, color: "#38BDF8" },
  docker: { label: "Docker", icon: SiDocker, color: "#2496ED" },
  cpp: { label: "C++", icon: SiCplusplus, color: "#60A5FA" },
  arduino: { label: "Arduino", icon: SiArduino, color: "#39C3C7" },
  esp32: { label: "ESP32", icon: SiEspressif, color: "#F87171" },
  platformio: { label: "PlatformIO", icon: SiPlatformio, color: "#F7A642" },
  cmake: { label: "CMake", icon: SiCmake, color: "#38BDF8" },
  git: { label: "Git", icon: SiGit, color: "#F97360" },
};

export type ProjectTechnology = keyof typeof technologyBadges;

type ProjectTechnologiesProps = {
  title: string;
  technologies?: readonly ProjectTechnology[];
};

export function ProjectTechnologies({ title, technologies }: ProjectTechnologiesProps) {
  if (!technologies?.length) return null;

  return (
    <ProjectDetailSection title={title}>
      <ul role="list" className="flex flex-wrap gap-2">
        {technologies.map((technology) => {
          const { label, icon: Icon, color } = technologyBadges[technology];

          return (
            <li
              key={technology}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-white/25 bg-white/5 px-2.5 py-1.5 text-xs leading-tight font-medium"
            >
              <Icon aria-hidden="true" className="size-[18px] shrink-0" style={{ color }} />
              {label}
            </li>
          );
        })}
      </ul>
    </ProjectDetailSection>
  );
}
