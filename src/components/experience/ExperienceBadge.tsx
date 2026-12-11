import { LuStar } from "react-icons/lu";

type ExperienceBadgeProps = {
  years: string;
  label: string;
};

export function ExperienceBadge({ years, label }: ExperienceBadgeProps) {
  return (
    <div className="flex max-w-full items-center gap-2 rounded-xl border border-accent/80 bg-[#071315] px-3 py-1.5 text-foreground shadow-sm shadow-black/30">
      <LuStar aria-hidden="true" className="size-6 shrink-0 text-accent" />
      <div className="min-w-0">
        <strong className="block text-base leading-tight font-bold sm:text-lg">{years}</strong>
        <span className="block text-xs leading-tight font-medium">{label}</span>
      </div>
    </div>
  );
}
