import type { Project } from "@/components/projects/ProjectCard";
import type { Locale } from "@/lib/locales";

export const projectIntroductions: Record<Locale, string> = {
  pt: "Veja soluções e produtos que desenvolvi.",
  en: "See solutions and products I have developed.",
};

export type ProjectDetailsLabels = {
  title: string;
  close: string;
  technologies: string;
  access: {
    title: string;
    repository: string;
    demo: string;
  };
  video: {
    title: string;
    play: string;
    watchOnYouTube: string;
  };
};

export const projectDetailsLabels: Record<Locale, ProjectDetailsLabels> = {
  pt: {
    title: "Detalhes do projeto",
    close: "Fechar detalhes do projeto",
    technologies: "Tecnologias",
    access: { title: "Acesso", repository: "Ver no GitHub", demo: "Demo ao vivo" },
    video: {
      title: "Vídeo do projeto",
      play: "Reproduzir vídeo",
      watchOnYouTube: "Assistir no YouTube",
    },
  },
  en: {
    title: "Project details",
    close: "Close project details",
    technologies: "Technologies",
    access: { title: "Access", repository: "View GitHub", demo: "Live Demo" },
    video: {
      title: "Project video",
      play: "Play video",
      watchOnYouTube: "Watch on YouTube",
    },
  },
};

// The technology lists are placeholders until the project stacks are confirmed.
const finance = {
  id: "finance",
  title: "Finance",
  imageSrc: "/projects/finance.webp",
  repositoryUrl: "https://github.com/ivanbs14/Finance-2.0",
  youtubeVideoId: "hX-rhRG8sfQ",
  featured: true,
  technologies: [
    "react",
    "nextjs",
    "typescript",
    "nodejs",
    "postgresql",
    "prisma",
    "tailwindcss",
    "docker",
  ] as const,
};

const tamaVirtual = {
  id: "tama-virtual",
  title: "TamaVirtual",
  imageSrc: "/projects/tama-virtual.webp",
  imagePosition: "center 35%",
  technologies: ["cpp", "arduino", "esp32", "platformio", "cmake", "git"] as const,
};

export const projectMessages = {
  pt: [
    {
      ...finance,
      category: "Full Stack · Finanças",
      description:
        "Plataforma full stack de finanças pessoais com painéis interativos, acompanhamento de transações e relatórios completos.",
    },
    { ...tamaVirtual, category: "C++ · Sistemas embarcados" },
  ],
  en: [
    {
      ...finance,
      category: "Full Stack · Finance",
      description:
        "A full stack finance platform for personal financial management, with interactive dashboards, transaction tracking, and comprehensive reporting.",
    },
    { ...tamaVirtual, category: "C++ · Embedded systems" },
  ],
} satisfies Record<Locale, readonly Project[]>;
