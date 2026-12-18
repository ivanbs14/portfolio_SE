import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocale } from "@/lib/locales";
import { sections } from "@/lib/navigation";
import { navigationMessages } from "@/messages/navigation";
import { SkillsSection } from "@/components/skills/SkillsSection";
import { ContactSection } from "@/components/contact/ContactSection";
import { ProjectsGrid } from "@/components/projects/ProjectsGrid";
import { ProjectsIntroduction } from "@/components/projects/ProjectsIntroduction";
import {
  projectDetailsLabels,
  projectIntroductions,
  projectMessages,
} from "@/messages/projects";
import { ExperienceSection } from "@/components/experience/ExperienceSection";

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

export default async function SectionPage({
  params,
}: SectionPageProps) {
  const { locale, section } = await params;

  const currentSection = getSection(section);
  const currentLocale = getLocale(locale);
  const title = navigationMessages[currentLocale].items[currentSection];
  const clipHorizontalOverflow = currentSection === "projects" || currentSection === "skills";

  return (
    <main className={`mx-auto w-full max-w-7xl px-4 py-2 sm:px-8 sm:py-5 ${clipHorizontalOverflow ? "overflow-x-clip" : ""}`}>
      <h1 className="font-display text-5xl leading-none font-bold sm:text-6xl">
        {title}
      </h1>

      {currentSection === "projects" && (
        <>
          <ProjectsIntroduction description={projectIntroductions[currentLocale]} />
          <ProjectsGrid
            projects={projectMessages[currentLocale]}
            detailsLabels={projectDetailsLabels[currentLocale]}
            locale={currentLocale}
          />
        </>
      )}
      {currentSection === "skills" && <SkillsSection locale={currentLocale} />}
      {currentSection === "contact" && <ContactSection locale={currentLocale} />}
      {currentSection === "experience" && <ExperienceSection locale={currentLocale} />}
    </main>
  );
}
