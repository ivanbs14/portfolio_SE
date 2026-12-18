
import Link from "next/link";
import type { ReactNode } from "react";

export type ShortcutCardProps = {
  icon: ReactNode;
  title: string;
  description: string;
  href: string;
  openInNewTab?: boolean;
};

export function ShortcutCard({
  icon,
  title,
  description,
  href,
  openInNewTab = false,
}: ShortcutCardProps) {
  return (
    <Link
      href={href}
      target={openInNewTab ? "_blank" : undefined}
      rel={openInNewTab ? "noopener" : undefined}
      className="
        group relative flex h-full min-h-[110px]
        w-full items-center gap-5
        rounded-xl border border-[#81977B]
        bg-gradient-to-br
        from-[#1B2623]/90 to-[#101817]/95
        px-5 py-5
        transition-all duration-300
        hover:border-[#A3FA4B]
        hover:shadow-[0_0_16px_#A3FA4B20]
        focus-visible:outline-2
        focus-visible:outline-[#A3FA4B]
      "
    >
      {/* Ícone */}
      <div
        aria-hidden="true"
        className="
          flex h-12 w-12 shrink-0
          items-center justify-center
          text-[#A3FA4B]
          transition-transform duration-300
          group-hover:scale-110
          [&>svg]:h-full [&>svg]:w-full
        "
      >
        {icon}
      </div>

      {/* Separador diagonal */}
      <span
        aria-hidden="true"
        className="
          h-14 w-[1.5px] shrink-0
          skew-x-[-10deg]
          bg-[#81977B]
        "
      />

      {/* Conteúdo */}
      <div className="min-w-0 flex-1 space-y-1.5">
        <h3
          className="
            font-sans text-xl font-bold
            leading-tight tracking-tight
            text-white sm:text-2xl
            transition-colors duration-300
            group-hover:text-[#A3FA4B]
            [text-shadow:0_2px_3px_rgba(0,0,0,0.8)]
          "
        >
          {title}
        </h3>

        <p
          className="
            font-sans text-sm font-normal
            leading-snug text-[#D5D9D7]
          "
        >
          {description}
        </p>
      </div>
    </Link>
  );
}
