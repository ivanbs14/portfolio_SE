import type { IconType } from "react-icons";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa6";
import { FiArrowUpRight, FiCopy, FiMail } from "react-icons/fi";
import type { Locale } from "@/lib/locales";
import { emailCopyMessages } from "@/messages/contact";
import { CopyEmailButton } from "./CopyEmailButton";

export type ContactChannel = "linkedin" | "github" | "email" | "whatsapp";

export type ContactItem = {
  title: string;
  description: string;
} & (
  | { channel: "email" }
  | { channel: Exclude<ContactChannel, "email">; href: string }
);

const channelStyles: Record<
  ContactChannel,
  { Icon: IconType; color: string }
> = {
  linkedin: { Icon: FaLinkedin, color: "text-[#0A66C2]" },
  github: { Icon: FaGithub, color: "text-white" },
  email: { Icon: FiMail, color: "text-white" },
  whatsapp: { Icon: FaWhatsapp, color: "text-[#8EF45C]" },
};

const cardClassName = `group grid h-full min-h-[88px] grid-cols-[auto_minmax(0,1fr)_auto]
  items-center gap-3 rounded-3xl border border-white/10
  bg-linear-to-br from-[#1a1e22] to-[#111418] px-4 py-4
  transition-colors hover:border-white/30 focus-visible:outline-2
  focus-visible:outline-offset-4 focus-visible:outline-[#8EF45C]
  sm:min-h-[104px] sm:gap-6 sm:px-6`;

export function ContactCard(contact: ContactItem & { locale: Locale }) {
  const { channel, title, description, locale } = contact;
  const { Icon, color } = channelStyles[channel];
  const ActionIcon = channel === "email" ? FiCopy : FiArrowUpRight;
  const content = (
    <>
      <Icon
        aria-hidden="true"
        className={`size-9 shrink-0 sm:size-12 ${color}`}
      />

      <span className="min-w-0">
        <span className="block text-lg font-semibold leading-tight text-white sm:text-2xl">
          {title}
        </span>

        <span className="mt-1 block wrap-anywhere text-sm text-white/70 select-text sm:text-base">
          {description}
        </span>
      </span>

      <span
        aria-hidden="true"
        className="grid size-8 place-items-center rounded-full bg-black/20
          text-white transition-colors group-hover:bg-white/10 sm:size-10"
      >
        <ActionIcon className="size-5 sm:size-6" />
      </span>
    </>
  );

  if (channel === "email") {
    return (
      <CopyEmailButton
        className={cardClassName}
        email={description}
        messages={emailCopyMessages[locale]}
      >
        {content}
      </CopyEmailButton>
    );
  }

  const { href } = contact;
  const opensNewTab = href.startsWith("https://");

  return (
    <a
      href={href}
      target={opensNewTab ? "_blank" : undefined}
      rel={opensNewTab ? "noopener noreferrer" : undefined}
      className={cardClassName}
    >
      {content}
    </a>
  );
}
