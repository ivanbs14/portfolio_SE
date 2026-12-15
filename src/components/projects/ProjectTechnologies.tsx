import { LuAudioLines, LuLayers } from "react-icons/lu";
import { RiOpenaiFill } from "react-icons/ri";
import {
  SiArduino,
  SiCmake,
  SiCplusplus,
  SiDocker,
  SiEspressif,
  SiGit,
  SiGooglegemini,
  SiMui,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiOllama,
  SiPlatformio,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiReactquery,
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
  tailwindcss: { label: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
  docker: { label: "Docker", icon: SiDocker, color: "#2496ED" },
  cpp: { label: "C++", icon: SiCplusplus, color: "#60A5FA" },
  arduino: { label: "Arduino", icon: SiArduino, color: "#39C3C7" },
  esp32: { label: "ESP32", icon: SiEspressif, color: "#F87171" },
  platformio: { label: "PlatformIO", icon: SiPlatformio, color: "#F7A642" },
  cmake: { label: "CMake", icon: SiCmake, color: "#38BDF8" },
  git: { label: "Git", icon: SiGit, color: "#F97360" },
  "material-ui": { label: "Material UI", icon: SiMui, color: "#60A5FA" },
  nestjs: { label: "NestJS", icon: SiNestjs, color: "#F87171" },
  zustand: { label: "Zustand", icon: LuLayers, color: "#FBBF24" },
  "tanstack-query": { label: "TanStack Query", icon: SiReactquery, color: "#F87171" },
  whisper: { label: "Whisper", icon: LuAudioLines, color: "#E2E8F0" },
  gemini: { label: "Gemini", icon: SiGooglegemini, color: "#A5B4FC" },
  openai: { label: "OpenAI", icon: RiOpenaiFill, color: "#E2E8F0" },
  ollama: { label: "Ollama", icon: SiOllama, color: "#E2E8F0" },
  "c++17": { label: "C++17", icon: SiCplusplus, color: "#60A5FA" },
  ctest: { label: "CTest", icon: SiCmake, color: "#38BDF8" },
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
      <ul role="list" className="flex flex-wrap gap-1.5">
        {technologies.slice(0, 6).map((technology) => {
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
