import { useState } from "react";
import { LuExternalLink, LuPlay } from "react-icons/lu";
import type { Locale } from "@/lib/locales";
import type { ProjectDetailsLabels } from "@/messages/projects";

type ProjectVideoProps = {
  videoId: string;
  projectTitle: string;
  locale: Locale;
  labels: ProjectDetailsLabels["video"];
};

export function ProjectVideo({ videoId, projectTitle, locale, labels }: ProjectVideoProps) {
  const [showPlayer, setShowPlayer] = useState(false);
  const playerUrl = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&controls=1&playsinline=1&hl=${locale}`;

  return (
    <div className="min-w-0 max-w-2xl">
      <div className="relative aspect-video min-h-[200px] overflow-hidden rounded-[20px] border border-accent/75 bg-[#091215] shadow-[0_0_22px] shadow-accent/10">
        {showPlayer ? (
          <iframe
            ref={(player) => {
              player?.focus({ preventScroll: true });
            }}
            src={playerUrl}
            title={`${labels.title} · ${projectTitle}`}
            className="absolute inset-0 size-full border-0"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button
            type="button"
            aria-label={`${labels.play} · ${projectTitle}`}
            onClick={() => setShowPlayer(true)}
            className="group absolute inset-0 grid cursor-pointer place-items-center bg-cover bg-center focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-accent"
            style={{
              backgroundImage: `linear-gradient(rgb(7 15 18 / 30%), rgb(7 15 18 / 50%)), url("https://i.ytimg.com/vi/${videoId}/hqdefault.jpg")`,
            }}
          >
            <span className="grid size-16 place-items-center rounded-full border-2 border-accent bg-[#111c15]/90 text-white shadow-[0_0_22px] shadow-accent/35 group-hover:bg-accent group-hover:text-[#101114] sm:size-20">
              <LuPlay aria-hidden="true" className="ms-1 size-7 sm:size-9" fill="currentColor" />
            </span>
          </button>
        )}
      </div>
      <a
        href={`https://youtu.be/${videoId}`}
        target="_blank"
        rel="noreferrer"
        className="ms-auto mt-2 flex w-fit items-center gap-1.5 rounded-sm text-xs text-foreground/80 underline underline-offset-4 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        {labels.watchOnYouTube}
        <LuExternalLink aria-hidden="true" className="size-3 shrink-0" />
      </a>
    </div>
  );
}
