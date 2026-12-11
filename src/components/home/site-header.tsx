"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { locales, type Locale } from "@/lib/locales";
import { sections } from "@/lib/navigation";
import { navigationMessages } from "@/messages/navigation";

const navigationItems = ["about", ...sections] as const;
const languageNames: Record<Locale, string> = { pt: "Português", en: "English" };

type PrimaryNavigationProps = {
  locale: Locale;
  pathname: string;
  className: string;
  onNavigate: () => void;
};


function PrimaryNavigation({
  locale,
  pathname,
  className,
  onNavigate,
}: PrimaryNavigationProps) {
  const messages = navigationMessages[locale];

  return (
    <nav
      aria-label={messages.mainLabel}
      className={`${className} w-full`}
    >
      <ul
        className="
          flex flex-col
          md:w-full
          md:flex-row
          md:items-stretch
          md:border-b
          md:border-white/25
        "
      >
        {navigationItems.map((item) => {
          const href =
            item === "about"
              ? `/${locale}`
              : `/${locale}/${item}`;

          const isPage = pathname === href;

          const isSection =
            item !== "about" &&
            pathname.startsWith(`${href}/`);

          const isActive = isPage || isSection;

          return (
            <li
              key={item}
              className="
                relative
                md:flex-1
                md:after:absolute
                md:after:right-0
                md:after:top-1/2
                md:after:h-10
                md:after:w-px
                md:after:-translate-y-1/2
                md:after:bg-white/35
                md:last:after:hidden
              "
            >
              <Link
                href={href}
                onNavigate={onNavigate}
                aria-current={
                  isPage
                    ? "page"
                    : isSection
                      ? "location"
                      : undefined
                }
                className={`
                  relative flex w-full
                  items-center justify-start
                  px-5 py-3
                  font-medium tracking-tight
                  transition-colors duration-200
                  md:justify-center
                  md:whitespace-nowrap
                  md:py-5
                  md:text-xs
                  lg:text-sm
                  xl:text-base

                  ${
                    isActive
                      ? `
                        text-[#A3FA4B]
                        md:after:absolute
                        md:after:bottom-[-1px]
                        md:after:left-[10%]
                        md:after:h-1
                        md:after:w-[80%]
                        md:after:bg-[#A3FA4B]
                        md:after:shadow-[0_0_12px_#A3FA4B66]
                      `
                      : `
                        text-white
                        hover:text-[#A3FA4B]
                      `
                  }
                `}
              >
                {messages.items[item]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function SiteHeader({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const messages = navigationMessages[locale];
  const mobileMenu = useRef<HTMLDetailsElement>(null);

  function closeMobileMenu() {
    const menu = mobileMenu.current;
    if (!menu?.open) return;

    const restoreFocus = menu.contains(document.activeElement);
    menu.open = false;
    if (restoreFocus) menu.querySelector("summary")?.focus();
  }

  return (
    <header className="">
      <div className="relative mx-auto grid w-full max-w-7xl px-4 py-2 sm:px-8 md:grid-cols-[6rem_minmax(0,1fr)_6rem] md:items-center md:gap-4">
        <details
          ref={mobileMenu}
          className="group md:hidden"
          onKeyDown={(event) => {
            if (event.key === "Escape" && event.currentTarget.open) {
              event.preventDefault();
              closeMobileMenu();
            }
          }}
        >
          <summary className="header-link cursor-pointer list-none gap-2 rounded-md border border-foreground/25 px-3 [&::-webkit-details-marker]:hidden">
            <span aria-hidden="true" className="relative h-4 w-5">
              <span className="absolute inset-x-0 top-0 h-0.5 rounded bg-current group-open:top-[7px] group-open:rotate-45" />
              <span className="absolute inset-x-0 top-[7px] h-0.5 rounded bg-current group-open:hidden" />
              <span className="absolute inset-x-0 bottom-0 h-0.5 rounded bg-current group-open:bottom-[7px] group-open:-rotate-45" />
            </span>
            {messages.menuLabel}
          </summary>
          <PrimaryNavigation
            locale={locale}
            pathname={pathname}
            onNavigate={closeMobileMenu}
            className="mt-2 border-t border-foreground/15 pt-2"
          />
        </details>

        <PrimaryNavigation
          locale={locale}
          pathname={pathname}
          onNavigate={closeMobileMenu}
          className="hidden md:col-start-2 md:block"
        />

        <nav
          aria-label={messages.languageLabel}
          className="absolute top-2 right-4 sm:right-8 md:static md:justify-self-end"
        >
          <ul className="flex gap-1">
            {locales.map((target) => (
              <li key={target}>
                <Link
                  href={pathname.replace(/^\/[^/]+/, `/${target}`)}
                  onNavigate={closeMobileMenu}
                  hrefLang={target}
                  lang={target}
                  aria-label={languageNames[target]}
                  aria-current={locale === target ? "true" : undefined}
                  className="header-link min-w-11 rounded-md border px-2 text-xs tracking-wide"
                >
                  {target.toUpperCase()}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
