import type { AvailabilityItem } from "@/components/contact/availability-section";
import type { ContactField } from "@/lib/contact-form";
import type { Locale } from "@/lib/locales";

export type ContactFormMessages = {
  labels: Record<"title" | ContactField | "submit" | "sending" | "success" | "error" | "localHostError", string>;
  errors: Record<ContactField, string>;
  captcha: { notice: string; privacy: string; conjunction: string; terms: string };
  subjects: readonly string[];
};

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
      sending: "Enviando mensagem...",
      success: "Mensagem enviada com sucesso! Obrigado pelo contato.",
      error: "Não foi possível enviar sua mensagem. Tente novamente.",
      localHostError: "O hCaptcha precisa de um hostname local. Abra o formulário em portfolio.test para testar o envio.",
    },
    errors: {
      name: "Informe um nome de 2 a 100 caracteres.",
      email: "Informe um e-mail válido.",
      subject: "Selecione um dos assuntos disponíveis.",
      message: "Escreva uma mensagem de 10 a 3.000 caracteres.",
    },
    captcha: {
      notice: "Protegido pelo hCaptcha. Consulte a",
      privacy: "Política de Privacidade",
      conjunction: "e os",
      terms: "Termos de Serviço",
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
      sending: "Sending message...",
      success: "Message sent successfully! Thank you for reaching out.",
      error: "Unable to send your message. Please try again.",
      localHostError: "hCaptcha requires a local hostname. Open the form at portfolio.test to test sending a message.",
    },
    errors: {
      name: "Enter a name between 2 and 100 characters.",
      email: "Enter a valid email address.",
      subject: "Select one of the available subjects.",
      message: "Enter a message between 10 and 3,000 characters.",
    },
    captcha: {
      notice: "Protected by hCaptcha. See its",
      privacy: "Privacy Policy",
      conjunction: "and",
      terms: "Terms of Service",
    },
    subjects: [
      "Career opportunity",
      "Project proposal",
      "Partnership",
      "Other subject",
    ],
  },
} satisfies Record<Locale, ContactFormMessages>;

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
