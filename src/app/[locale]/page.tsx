import type { Metadata } from "next";
import { getLocale } from "@/lib/locales";
import { homeMessages } from "@/messages/home";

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
  const messages = homeMessages[getLocale((await params).locale)];

  return (
    <main className="mx-auto grid w-full max-w-7xl gap-5 px-4 py-10 sm:px-8 sm:py-14 lg:gap-7">
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-7">
        <div className="min-w-0 space-y-5 lg:col-start-2 lg:row-start-1 lg:py-8">
          <h1 className="font-display text-5xl leading-none font-bold sm:text-6xl lg:text-7xl">
            Ivan Barbosa
          </h1>
          <section aria-labelledby="stack-heading">
            <h2 id="stack-heading" className="text-base font-semibold text-accent">
              {messages.stack}
            </h2>
          </section>
        </div>

        <section
          aria-labelledby="card-heading"
          className="home-panel grid min-h-44 content-end border-accent/40 lg:col-start-1 lg:row-start-1 lg:min-h-72"
        >
          <h2 id="card-heading" className="font-display text-2xl font-bold">
            Software Engineer
          </h2>
        </section>

        <section aria-labelledby="attributes-heading" className="home-panel lg:col-start-3 lg:row-start-1">
          <h2 id="attributes-heading" className="font-display text-2xl font-bold">
            {messages.attributes}
          </h2>
        </section>
      </div>

      <section aria-labelledby="shortcuts-heading" className="home-panel">
        <h2 id="shortcuts-heading" className="font-display text-2xl font-bold">
          {messages.shortcuts}
        </h2>
      </section>
    </main>
  );
}
