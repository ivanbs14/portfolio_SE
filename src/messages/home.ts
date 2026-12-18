import type { Locale } from "@/lib/locales";

type HomeMessages = {
  pageTitle: string;
  pageDescription: string;
  attributes: string;
  stack: string;
  shortcuts: string;
  description: string;
  resumeTitle: string;
  resumeDescription: string;
  Shortcut3: string;
  Shortcut2Description: string;
  Shortcut3Description: string;
  Stacks: string;
};

export const homeMessages: Record<Locale, HomeMessages> = {
  pt: {
    pageTitle: "Ivan Barbosa | Portfólio",
    pageDescription: "Portfólio profissional de Ivan Barbosa.",
    attributes: "Atributos técnicos",
    stack: "Stack e ferramentas",
    shortcuts: "Atalhos",
    description: "Desenvolvedor Full Stack com foco em React, Next.js, Node.js e TypeScript. Experiência em produtos digitais, liderança técnica e construção de interfaces modernas.",
    resumeTitle: "Currículo",
    resumeDescription: "Download PDF no Google Drive.",
    Shortcut3: "Contato",
    Shortcut2Description: "Conheça minha trajetória profissional.",
    Shortcut3Description: "Vamos conversar sobre seu projeto.",
    Stacks: "Stacks / ferramentas",
  },
  en: {
    pageTitle: "Ivan Barbosa | Portfolio",
    pageDescription: "Ivan Barbosa’s professional portfolio.",
    attributes: "Technical attributes",
    stack: "Tech stack and tools",
    shortcuts: "Shortcuts",
    description: "Full Stack Developer focused on React, Next.js, Node.js and TypeScript. Experience in digital products, technical leadership and building modern interfaces.",
    resumeTitle: "Resume",
    resumeDescription: "Download PDF on Google Drive.",
    Shortcut3: "Contact",
    Shortcut2Description: "Learn about my professional journey.",
    Shortcut3Description: "Let's talk about your project.",
    Stacks: "Stacks / tools",
  },
};
