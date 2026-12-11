import { useId } from "react";
import type { Locale } from "@/lib/locales";
import { ContactCard, type ContactItem } from "./ContactCard";

type ContactSectionProps = {
  title?: string;
  contacts: readonly ContactItem[];
  locale: Locale;
};

export function ContactSection({ title, contacts, locale }: ContactSectionProps) {
  const headingId = useId();

  return (
    <section
      aria-labelledby={title ? headingId : undefined}
      className="min-w-0"
    >
      {title && (
        <h2 id={headingId} className="sr-only">
          {title}
        </h2>
      )}

      <ul role="list" className="grid h-full list-none gap-4 md:auto-rows-fr">
        {contacts.map((contact) => (
          <li key={contact.channel}>
            <ContactCard {...contact} locale={locale} />
          </li>
        ))}
      </ul>
    </section>
  );
}
