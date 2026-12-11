import Image from "next/image";
import { contacts } from "@/data/contacts";
import type { Locale } from "@/lib/locales";
import {
  contactAvailabilityMessages,
  contactIntroductions,
  contactSectionTitles,
} from "@/messages/contact";
import { AvailabilitySection } from "./availability-section";
import { ContactSection as ContactChannels } from "./Contacts";
import { ContactForm } from "./contact-form";

type ContactSectionProps = {
  locale: Locale;
};

export function ContactSection({ locale }: ContactSectionProps) {
  const { label, items } = contactAvailabilityMessages[locale];

  return (
    <div className="my-6 grid items-start gap-6 lg:grid-cols-[minmax(0,22%)_minmax(0,1fr)] lg:gap-x-7">
      <p className="text-lg text-white/70 sm:text-xl lg:col-start-2">
        {contactIntroductions[locale]}
      </p>

      <div className="relative mx-auto aspect-[1040/1512] w-full max-w-[260px] lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:max-w-none">
        <Image
          src="/images/profile_card.png"
          alt="Ivan Barbosa - Software Engineer"
          fill
          sizes="(min-width: 1280px) 268px, (min-width: 1024px) 22vw, 260px"
          className="object-contain object-center"
        />
      </div>

      <div className="grid min-w-0 gap-6 md:grid-cols-[minmax(0,4fr)_minmax(0,5fr)] lg:col-start-2">
        <ContactChannels
          title={contactSectionTitles[locale]}
          contacts={contacts}
          locale={locale}
        />

        <ContactForm
          recipient="ivanbarbosa.dev@gmail.com"
          subjects={[
            "Oportunidade profissional",
            "Proposta de projeto",
            "Parceria",
            "Outro assunto",
          ]}
        />
      </div>

      <AvailabilitySection label={label} items={items} className="lg:col-span-full" />
    </div>
  );
}
