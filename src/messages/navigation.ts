import type { Locale } from "@/lib/locales";
import type { NavigationItem } from "@/lib/navigation";

type NavigationMessages = {
  mainLabel: string;
  menuLabel: string;
  languageLabel: string;
  items: Record<NavigationItem, string>;
};

export const navigationMessages: Record<Locale, NavigationMessages> = {
  pt: {
    mainLabel: "Navegação principal",
    menuLabel: "Menu",
    languageLabel: "Idioma",
    items: {
      about: "Sobre",
      projects: "Projetos",
      skills: "Skills",
      experience: "Experiência",
      contact: "Contato",
    },
  },
  en: {
    mainLabel: "Main navigation",
    menuLabel: "Menu",
    languageLabel: "Language",
    items: {
      about: "About",
      projects: "Projects",
      skills: "Skills",
      experience: "Experience",
      contact: "Contact",
    },
  },
};
