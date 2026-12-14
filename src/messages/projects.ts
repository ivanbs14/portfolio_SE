import type { Project } from "@/components/projects/ProjectCard";
import type { Locale } from "@/lib/locales";

export const projectIntroductions: Record<Locale, string> = {
  pt: "Veja soluções e produtos que desenvolvi.",
  en: "See solutions and products I have developed.",
};

const finance = {
  id: "finance",
  title: "Finance",
  imageSrc: "/projects/finance.webp",
  href: "https://github.com/ivanbs14/Finance-2.0",
  featured: true,
};

const tamaVirtual = {
  id: "tama-virtual",
  title: "TamaVirtual",
  imageSrc: "/projects/tama-virtual.webp",
  imagePosition: "center 35%",
};

export const projectMessages = {
  pt: [
    { ...finance, category: "Full Stack · Finanças" },
    { ...tamaVirtual, category: "C++ · Sistemas embarcados" },
  ],
  en: [
    { ...finance, category: "Full Stack · Finance" },
    { ...tamaVirtual, category: "C++ · Embedded systems" },
  ],
} satisfies Record<Locale, readonly Project[]>;
