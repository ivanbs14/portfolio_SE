import type { Metadata } from "next";
import { RESUME_LINKS } from "@/data/resume";
import { getLocale } from "@/lib/locales";
import { technicalAttributes } from "@/lib/technical-attributes";
import { homeMessages } from "@/messages/home";
import { navigationMessages } from "@/messages/navigation";
import { TechnicalAttribute } from "@/components/component/TechnicalAttribute";
import { ProfessionalSummary } from "@/components/component/ProfessionalSummary";
import { StackList } from "@/components/component/StackList";
import { SiDocker, SiNodedotjs, SiPostgresql, SiReact } from "react-icons/si";
import { ShortcutSection } from "@/components/home/ShortcutSection";
import { FiBriefcase, FiDownload, FiMail } from "react-icons/fi";
import { ProfileCard } from "@/components/component/ProfileCard";

type HomePageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const messages = homeMessages[getLocale((await params).locale)];

  return {
    title: messages.pageTitle,
    description: messages.pageDescription,
    alternates: {
      languages: { pt: "/pt", en: "/en" },
    },
  };
}

export default async function HomePage({ params }: HomePageProps) {
  const locale = getLocale((await params).locale);
  const messages = homeMessages[locale];

  return (
    <main
      data-page="home"
      className="mx-auto grid w-full max-w-7xl gap-5 overflow-x-clip px-4 py-10 sm:px-8 sm:py-14 lg:gap-7"
    >
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-7">

        <ProfileCard
          image="/images/profile_card.png"
          alt="Ivan Barbosa - Software Engineer"
        />

        <div className="min-w-0 space-y-6 lg:col-start-2 lg:row-start-1 lg:pb-8">
          <div className="flex items-start gap-4 sm:gap-5">
            <span
              aria-hidden="true"
              className="
                mt-1 h-12 w-2.5 shrink-0
                skew-x-[-20deg]
                bg-[#A3FA4B]
                shadow-[0_0_8px_#A3FA4B30]
                sm:h-16 sm:w-3
                lg:h-20 lg:w-3.5
              "
            />

            <div className="min-w-0">
              <h1
                className="
                  font-display text-3xl font-bold leading-tight
                  text-[#F5F5F5]
                  sm:text-4xl
                  xl:text-5xl
                  [text-shadow:0_3px_4px_rgba(0,0,0,0.8)]
                "
              >
                Ivan Barbosa
              </h1>

              <p
                className="
                  mt-2 font-sans text-base
                  font-medium leading-tight
                  tracking-tight text-[#E5E7EB]
                  sm:text-xl
                  lg:text-2xl
                  xl:text-3xl
                  [text-shadow:0_2px_3px_rgba(0,0,0,0.8)]
                "
              >
                Software Engineer
              </p>
            </div>
          </div>

          <ProfessionalSummary
              description={messages.description}
          />

          <StackList
            title={messages.Stacks}
            items={[
              {
                name: "React",
                icon: <SiReact className="text-[#61DAFB]" />,
              },
              {
                name: "Node.js",
                icon: <SiNodedotjs className="text-[#A3FA4B]" />,
              },
              {
                name: "PostgreSQL",
                icon: <SiPostgresql className="text-[#336791]" />,
              },
              {
                name: "Docker",
                icon: <SiDocker className="text-[#2496ED]" />,
              },
            ]}
          />
        </div>

        <section
          aria-labelledby="attributes-heading"
          className="
            home-attributes-entrance
            relative isolate flex min-h-[360px] w-full flex-col
            rounded-lg
            lg:col-start-3 lg:row-start-1

            before:absolute before:inset-0
            before:-z-20 before:rounded-lg
            before:bg-[#7c898e]
            before:content-['']
            before:[clip-path:polygon(24px_0,100%_0,100%_100%,0_100%,0_56px)]

            after:absolute after:inset-[1.5px]
            after:-z-10 after:rounded-[7px]
            after:bg-gradient-to-br
            after:from-[#1b272e] after:to-[#0d1519]
            after:content-['']
            after:[clip-path:polygon(23px_0,100%_0,100%_100%,0_100%,0_55px)]
          "
        >
          <header
            className="
              flex h-14 items-center
              border-b border-[#7c898e]/50
              pr-5 pl-8
            "
          >
            <h2
              id="attributes-heading"
              className="
                font-sans text-2xl font-bold italic
                tracking-tight text-white capitalize
                [text-shadow:0_2px_3px_rgba(0,0,0,0.8)]
              "
            >
              {messages.attributes}
            </h2>
          </header>

          <div className="flex flex-1 flex-col justify-evenly gap-5 p-6">
            {technicalAttributes.map((item) => (
              <TechnicalAttribute
                key={item.attribute}
                attribute={item.attribute}
                value={item.value}
                percentage={item.percentage}
              />
            ))}
          </div>
        </section>
      </div>

      <ShortcutSection
        title={messages.shortcuts}
        items={[
          {
            icon: <FiDownload />,
            title: messages.resumeTitle,
            description: messages.resumeDescription,
            href: RESUME_LINKS[locale],
            openInNewTab: true,
          },
          {
            icon: <FiBriefcase  />,
            title: navigationMessages[locale].items.experience,
            description: (messages.Shortcut2Description),
            href: `/${locale}/experience`,
          },
          {
            icon: <FiMail />,
            title: (messages.Shortcut3),
            description: (messages.Shortcut3Description),
            href: `/${locale}/contact`,
          },
        ]}
      />
    </main>
  );
}
