import type { Project } from "@/components/projects/ProjectCard";
import type { Locale } from "@/lib/locales";
import tamaVirtualCover from "../../public/projects/tamavirtual.webp";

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

type LocalizedProject = Omit<Project, "category" | "description"> & {
  category: Record<Locale, string>;
  description?: Record<Locale, string>;
};

const projects: readonly LocalizedProject[] = [
  {
    id: "balanceai",
    title: "Balance AI",
    category: { pt: "Finanças pessoais", en: "Personal Finance" },
    imageSrc: "/projects/balanceai.webp",
    description: {
      pt: "Painel de finanças pessoais para acompanhar receitas e despesas mês a mês. Permite registrar transações, consultar compras por cartão e marcar despesas recorrentes como pagas.",
      en: "A personal finance dashboard for tracking monthly income and expenses. Users can record transactions, review purchases by card, and mark recurring bills as paid.",
    },
    technologies: [
      "nextjs",
      "react",
      "typescript",
      "nestjs",
      "prisma",
      "postgresql",
      "tailwindcss",
      "material-ui",
    ],
    repositoryUrl: "https://github.com/ivanbs14/balanceai-web",
    demoUrl: "https://balanceaiw.netlify.app/",
    youtubeVideoId: "",
    featured: true,
  },
  {
    id: "replymentor",
    title: "ReplyMentor",
    category: { pt: "IA conversacional", en: "Conversational AI" },
    imageSrc: "/projects/replymentor.webp",
    description: {
      pt: "Assistente para entrevistas e conversas profissionais. Recebe texto ou transcreve áudio com Whisper, identifica a pergunta mais recente e sugere uma resposta com base no contexto da conversa.",
      en: "An assistant for interviews and workplace conversations. It accepts text or transcribes audio with Whisper, identifies the latest question, and suggests a reply based on the conversation so far.",
    },
    technologies: [
      "nextjs",
      "typescript",
      "nestjs",
      "whisper",
      "gemini",
      "openai",
      "react",
      "zustand",
      "tanstack-query",
      "prisma",
      "postgresql",
      "ollama",
    ],
    repositoryUrl: "https://github.com/ivanbs14/replymentor-fr",
    youtubeVideoId: "",
    featured: true,
  },
  {
    id: "tamavirtual",
    title: "TamaVirtual",
    category: { pt: "Simulação de vida artificial", en: "Artificial Life Simulation" },
    imageSrc: tamaVirtualCover,
    description: {
      pt: "Pet virtual autônomo que aprende com as interações do usuário. O simulador roda offline, usa uma rede neural de impulsos para influenciar a escolha de ações e preserva o aprendizado entre sessões.",
      en: "An autonomous virtual pet that learns from interactions with its user. The simulator runs offline, uses a spiking neural network to guide action selection, and retains what it learns between sessions.",
    },
    technologies: ["c++17", "cmake", "ctest"],
    youtubeVideoId: "",
    featured: true,
  },
];

function getProjects(locale: Locale): Project[] {
  return projects.map(({ category, description, ...project }) => ({
    ...project,
    category: category[locale],
    description: description?.[locale],
  }));
}

export const projectMessages = {
  pt: getProjects("pt"),
  en: getProjects("en"),
} satisfies Record<Locale, readonly Project[]>;
