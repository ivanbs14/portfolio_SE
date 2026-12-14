import type { AvailabilityItem } from "@/components/contact/availability-section";
import type { Locale } from "@/lib/locales";

export const contactIntroductions: Record<Locale, string> = {
  pt: "Vamos conversar sobre seu próximo projeto?",
  en: "Let's talk about your next project.",
};

export const contactSectionTitles: Record<Locale, string> = {
  pt: "Canais de contato",
  en: "Contact channels",
};

export const contactFormMessages = {
  pt: {
    labels: {
      title: "Envie uma mensagem",
      name: "Seu nome",
      email: "Seu e-mail",
      subject: "Assunto",
      message: "Sua mensagem",
      submit: "Enviar mensagem",
      hint: "Abre seu aplicativo de e-mail.",
    },
    subjects: [
      "Oportunidade profissional",
      "Proposta de projeto",
      "Parceria",
      "Outro assunto",
    ],
  },
  en: {
    labels: {
      title: "Send a message",
      name: "Your name",
      email: "Your email",
      subject: "Subject",
      message: "Your message",
      submit: "Send message",
      hint: "Opens your email app.",
    },
    subjects: [
      "Career opportunity",
      "Project proposal",
      "Partnership",
      "Other subject",
    ],
  },
};

export const contactAvailabilityMessages = {
  pt: {
    label: "Disponibilidade profissional",
    items: [
      { id: "availability", label: "Disponibilidade", value: "Imediata" },
      { id: "workMode", label: "Modalidade", value: "Remoto / Híbrido" },
      { id: "regions", label: "Atuação", value: "Brasil • LATAM • Internacional" },
    ],
  },
  en: {
    label: "Professional availability",
    items: [
      { id: "availability", label: "Availability", value: "Immediate" },
      { id: "workMode", label: "Work mode", value: "Remote / Hybrid" },
      { id: "regions", label: "Regions", value: "Brazil • LATAM • International" },
    ],
  },
} satisfies Record<Locale, { label: string; items: readonly AvailabilityItem[] }>;

export type EmailCopyMessages = {
  action: string;
  success: string;
  error: string;
};

export const emailCopyMessages: Record<Locale, EmailCopyMessages> = {
  pt: {
    action: "Copiar e-mail",
    success: "E-mail copiado!",
    error: "Não foi possível copiar o e-mail.",
  },
  en: {
    action: "Copy e-mail",
    success: "Email copied!",
    error: "Could not copy the email address.",
  },
};
