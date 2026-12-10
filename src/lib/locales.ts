import { notFound } from "next/navigation";

export const locales = ["pt", "en"] as const;
export type Locale = (typeof locales)[number];

export function getLocale(value: string): Locale {
  return locales.find((locale) => locale === value) ?? notFound();
}
