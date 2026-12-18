import type { Experience, Technology } from "@/components/experience/ExperienceCard";
import type { Locale } from "@/lib/locales";

const tech = {
  next: { label: "Next.js", symbol: "N", color: "#f8fafc" },
  nest: { label: "NestJS", symbol: "N", color: "#fb4168" },
  ts: { label: "TypeScript", symbol: "TS", color: "#60a5fa" },
  postgres: { label: "PostgreSQL", symbol: "PG", color: "#93c5fd" },
  mongo: { label: "MongoDB", symbol: "M", color: "#4ade80" },
  aws: { label: "AWS", symbol: "aws", color: "#fbbf24" },
  react: { label: "React", symbol: "⚛", color: "#22d3ee" },
  tailwind: { label: "Tailwind CSS", symbol: "TW", color: "#38bdf8" },
  styled: { label: "Styled Components", symbol: "SC", color: "#f9a8d4" },
  node: { label: "Node.js", symbol: "JS", color: "#a3e635" },
  docker: { label: "Docker", symbol: "DK", color: "#38bdf8" },
  gitlab: { label: "GitLab CI", symbol: "GL", color: "#fb923c" },
} satisfies Record<string, Technology>;

const longView = {
  id: "longview",
  company: "LongView Tecnologia",
  brand: "LongView",
  logoSrc: "/images/longview_log.png",
  technologies: [tech.next, tech.nest, tech.ts, tech.postgres, tech.mongo, tech.aws],
};

const hausey = {
  id: "hausey",
  company: "Hausey",
  brand: "Hausey",
  logoSrc: "/images/hausey_log.png",
  technologies: [tech.next, tech.nest, tech.postgres, tech.mongo, tech.aws],
};

const bugaboo = {
  id: "bugaboo",
  company: "Bugaboo Studio",
  brand: "Bugaboo",
  logoSrc: "/images/bugaboo_log.png",
  technologies: [tech.react, tech.ts, tech.tailwind, tech.styled, tech.mongo],
};

const codeDraw = {
  id: "codedraw",
  company: "CodeDraw Technology",
  brand: "CodeDraw",
  technologies: [tech.react, tech.styled, tech.node, tech.mongo, tech.docker, tech.gitlab],
};

export const experienceMessages = {
  pt: {
    label: "Experiência profissional",
    yearUnits: { singular: "ano", plural: "anos" },
    areas: {
      title: "Áreas de Atuação",
      items: [
        "Desenvolvimento Full Stack",
        "Arquitetura e Integrações",
        "Liderança Técnica",
        "Produtos Digitais e IA",
      ],
    },
    experiences: [
      {
        ...longView,
        title: "Desenvolvedor Full Stack",
        period: "Jun 2025 – Set 2026",
        location: "Porto Alegre, RS · Remoto",
        description:
          "Desenvolvimento de aplicações corporativas para a ADP, com atuação no front-end, BFF e back-end em uma arquitetura de microsserviços. Evolução de APIs REST, testes automatizados e integrações com AWS, Azure OpenAI e OpenAI API.",
      },
      {
        ...hausey,
        title: "Tech Lead | Desenvolvedor Full Stack",
        period: "Out 2024 – Mai 2025",
        location: "Londrina, PR · Remoto",
        description:
          "Liderança técnica no planejamento de entregas, nas decisões de arquitetura e na definição de padrões de engenharia. Desenvolvimento full stack, revisão de código, melhorias de CI/CD e automações no back-end.",
      },
      {
        ...bugaboo,
        title: "Desenvolvedor Front-end",
        period: "Dez 2023 – Out 2024",
        location: "Fortaleza, CE · Remoto",
        description:
          "Desenvolvimento de interfaces responsivas e integração com APIs REST, com foco em acessibilidade, usabilidade e consistência visual.",
      },
      {
        ...codeDraw,
        title: "Desenvolvedor Full Stack",
        period: "Jan 2023 – Dez 2023",
        location: "Porto, Portugal · Remoto",
        description:
          "Desenvolvimento e manutenção de funcionalidades em React, serviços em Node.js e integrações com APIs. Uso de Docker e GitLab CI no pipeline de entrega.",
      },
    ],
  },
  en: {
    label: "Professional experience",
    yearUnits: { singular: "year", plural: "years" },
    areas: {
      title: "Areas of Expertise",
      items: [
        "Full Stack Development",
        "Architecture and Integrations",
        "Technical Leadership",
        "Digital Products and AI",
      ],
    },
    experiences: [
      {
        ...longView,
        title: "Full Stack Developer",
        period: "Jun 2025 – Sep 2026",
        location: "Porto Alegre, RS · Remote",
        description:
          "Developed enterprise applications for ADP across the frontend, BFF, and backend in a microservices architecture. Improved REST APIs and automated tests, and implemented integrations with AWS, Azure OpenAI, and the OpenAI API.",
      },
      {
        ...hausey,
        title: "Tech Lead | Full Stack Developer",
        period: "Oct 2024 – May 2025",
        location: "Londrina, PR · Remote",
        description:
          "Led delivery planning, architectural decisions, and engineering standards. Developed full stack features, reviewed code, improved CI/CD pipelines, and contributed to backend automation.",
      },
      {
        ...bugaboo,
        title: "Front-end Developer",
        period: "Dec 2023 – Oct 2024",
        location: "Fortaleza, CE · Remote",
        description:
          "Built responsive interfaces and integrated REST APIs, with a focus on accessibility, usability, and visual consistency.",
      },
      {
        ...codeDraw,
        title: "Full Stack Developer",
        period: "Jan 2023 – Dec 2023",
        location: "Porto, Portugal · Remote",
        description:
          "Developed and maintained React features, Node.js services, and API integrations. Used Docker and GitLab CI in the delivery pipeline.",
      },
    ],
  },
} satisfies Record<Locale, {
  label: string;
  yearUnits: { singular: string; plural: string };
  areas: { title: string; items: readonly string[] };
  experiences: readonly Experience[];
}>;
