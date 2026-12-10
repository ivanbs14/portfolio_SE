import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocale } from "@/lib/locales";
import { sections } from "@/lib/navigation";
import { navigationMessages } from "@/messages/navigation";

type SectionPageProps = {
  params: Promise<{ locale: string; section: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return sections.map((section) => ({ section }));
}

function getSection(value: string) {
  return sections.find((section) => section === value) ?? notFound();
}

export async function generateMetadata({ params }: SectionPageProps): Promise<Metadata> {
  const { locale, section } = await params;
  const currentSection = getSection(section);
  const title = navigationMessages[getLocale(locale)].items[currentSection];

  return {
    title: `${title} | Ivan Barbosa`,
    alternates: {
      languages: { pt: `/pt/${currentSection}`, en: `/en/${currentSection}` },
    },
  };
}

export default async function SectionPage({ params }: SectionPageProps) {
  const { locale, section } = await params;
  const title = navigationMessages[getLocale(locale)].items[getSection(section)];

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-8 sm:py-14">
      <h1 className="font-display text-5xl leading-none font-bold sm:text-6xl">{title}</h1>
    </main>
  );
}
