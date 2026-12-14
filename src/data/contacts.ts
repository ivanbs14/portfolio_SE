import type { ContactItem } from "@/components/contact/ContactCard";

export const contactEmail = "ivanbarbosag@gmail.com";

export const contacts: readonly ContactItem[] = [
  {
    channel: "linkedin",
    title: "LinkedIn",
    description: "ivanbarbosa2",
    href: "https://www.linkedin.com/in/ivanbarbosa2",
  },
  {
    channel: "github",
    title: "GitHub",
    description: "ivanbs14",
    href: "https://github.com/ivanbs14",
  },
  {
    channel: "email",
    title: "E-mail",
    description: contactEmail,
  },
  {
    channel: "whatsapp",
    title: "WhatsApp",
    description: "+55 (85) 9 9924-6230",
    href: "https://wa.me/5585999246230",
  },
];
