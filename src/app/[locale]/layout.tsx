import type { ReactNode } from "react";
import { SiteHeader } from "@/components/home/site-header";
import { getLocale, locales } from "@/lib/locales";
import "@fontsource-variable/inter";
import "@fontsource/barlow-condensed/latin-700.css";
import "@/styles/globals.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

type LocaleLayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const locale = getLocale((await params).locale);

  return (
    <html lang={locale}>
      <body>
        <SiteHeader locale={locale} />
        {children}
      </body>
    </html>
  );
}
