import type { Locale } from "@/lib/locales";

type SkillsMessages = {
  description: string;
  mainStack: string;
  toolsAndAi: string;
  technicalProfile: {
    title: string;
    attributes: {
      label: string;
      value: number;
    }[];
  };
  technicalSkills: {
    frontend: string;
    backend: string;
    database: string;
    devops: string;
    architecture: string;
    ai: string;
  };
};

export const skillsMessages: Record<Locale, SkillsMessages> = {
  pt: {
    description: "Principais Tecnologias e habilidades",
    mainStack: "Stack principal",
    toolsAndAi: "Ferramentas e IA",
    technicalProfile: {
      title: "Perfil Técnico",
      attributes: [
        { label: "Código", value: 92 },
        { label: "Arquitetura", value: 87 },
        { label: "Liderança", value: 70 },
        { label: "IA & Automação", value: 85 },
        { label: "Qualidade", value: 90 },
        { label: "Produto", value: 80 },
      ],
    },
    technicalSkills: {
      frontend: "Front-end",
      backend: "Back-end",
      database: "Database",
      devops: "DevOps & Cloud",
      architecture: "Architecture & Quality",
      ai: "AI & Productivity",
    },
  },
  en: {
    description: "Main Technologies and Skills",
    mainStack: "Main stack",
    toolsAndAi: "Tools and AI",
    technicalProfile: {
      title: "Technical Profile",
      attributes: [
        { label: "Coding", value: 92 },
        { label: "Architecture", value: 87 },
        { label: "Leadership", value: 70 },
        { label: "AI & Automation", value: 85 },
        { label: "Quality", value: 90 },
        { label: "Product", value: 80 },
      ],
    },
    technicalSkills: {
      frontend: "Front-end",
      backend: "Back-end",
      database: "Database",
      devops: "DevOps & Cloud",
      architecture: "Architecture & Quality",
      ai: "AI & Productivity",
    },
  },
};
