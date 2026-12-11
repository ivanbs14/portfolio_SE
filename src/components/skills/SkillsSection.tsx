import { ProfileCard } from "../component/ProfileCard";
import type { Locale } from "@/lib/locales";
import { skillsMessages } from "@/messages/skills";
import { TechnicalProfile } from "./TechnicalProfile";
import { TechnicalSkills } from "../component/TechnicalSkills";
import { technicalSkills } from "@/lib/technical-skills";
import Image from "next/image";
import { SkillsTechnologyPanels } from "./skills-technology-panels";

type SkillsSectionProps = {
  locale: Locale;
};

export function SkillsSection({ locale }: SkillsSectionProps) {
  const messages = skillsMessages[locale];

  return (
    <main className="mx-auto grid w-full max-w-7xl gap-5 px-2 py-10 sm:px-8 sm:py-5 lg:gap-7">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-stretch lg:gap-7">
            <div
                className="
                relative mx-auto aspect-[1040/1512] w-full max-w-[260px]
                lg:mx-0 lg:aspect-auto lg:w-[30%] lg:max-w-none lg:shrink-0
                "
            >
                <Image
                    src="/images/avatar.png"
                    alt="Ivan Barbosa - Software Engineer"
                    fill
                    sizes="(min-width: 1280px) 365px, (min-width: 1024px) 30vw, 260px"
                    className="object-contain object-center"
                    />
            </div>

            <div className="min-w-0 w-full flex-1 space-y-6">
                <p
                    className="
                    font-sans text-base font-normal
                    leading-relaxed text-[#F5F5F5]
                    sm:text-lg lg:text-xl
                    [text-shadow:0_2px_3px_rgba(0,0,0,0.8)]
                    "
                >
                    {messages.description}
                </p>

                <div
                    className="
                    grid w-full grid-cols-1 gap-5
                    lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]
                    lg:gap-7
                    "
                >
                    <TechnicalSkills
                    skills={technicalSkills.map(({ id, icon, value }) => ({
                        icon,
                        value,
                        label: messages.technicalSkills[id],
                    }))}
                    />

                    <TechnicalProfile
                    title={messages.technicalProfile.title}
                    attributes={messages.technicalProfile.attributes}
                    />
                </div>
            </div>
        </div>
        <SkillsTechnologyPanels
            stackTitle={messages.mainStack}
            toolsTitle={messages.toolsAndAi}
        />
    </main>
  );
}
