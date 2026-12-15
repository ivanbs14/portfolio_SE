import type { ReactNode } from "react";

type ProjectDetailSectionProps = {
  title: string;
  children: ReactNode;
};

export function ProjectDetailSection({ title, children }: ProjectDetailSectionProps) {
  return (
    <div className="mt-3 lg:mt-4">
      <h3 className="mb-2 flex items-center gap-2 text-base leading-tight font-bold text-foreground/80 italic after:h-px after:flex-1 after:bg-white/25 lg:text-xl">
        {title}
      </h3>
      {children}
    </div>
  );
}
