import type { Locale } from "@/lib/locales";

type HomeMessages = {
  pageTitle: string;
  pageDescription: string;
  attributes: string;
  stack: string;
  shortcuts: string;
};

export const homeMessages: Record<Locale, HomeMessages> = {
  pt: {
    pageTitle: "Ivan Barbosa | Portfólio",
    pageDescription: "Portfólio profissional de Ivan Barbosa.",
    attributes: "Atributos técnicos",
    stack: "Stack e ferramentas",
    shortcuts: "Atalhos",
  },
  en: {
    pageTitle: "Ivan Barbosa | Portfolio",
    pageDescription: "Ivan Barbosa’s professional portfolio.",
    attributes: "Technical attributes",
    stack: "Tech stack and tools",
    shortcuts: "Shortcuts",
  },
};
