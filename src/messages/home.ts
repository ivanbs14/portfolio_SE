import type { Locale } from "@/lib/locales";
import { projectIntroductions } from "./projects";

type HomeMessages = {
  pageTitle: string;
  pageDescription: string;
  attributes: string;
  stack: string;
  shortcuts: string;
  description: string;
  Shortcut1: string;
  Shortcut3: string;
  Shortcut1Description: string;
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
    Shortcut1: "Portfólio",
    Shortcut3: "Contato",
    Shortcut1Description: projectIntroductions.pt,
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
    Shortcut1: "Portfolio",
    Shortcut3: "Contact",
    Shortcut1Description: projectIntroductions.en,
    Shortcut2Description: "Learn about my professional journey.",
    Shortcut3Description: "Let's talk about your project.",
    Stacks: "Stacks / tools",
  },
};
