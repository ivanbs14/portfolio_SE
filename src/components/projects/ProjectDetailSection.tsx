import type { ReactNode } from "react";

type ProjectDetailSectionProps = {
  title: string;
  children: ReactNode;
};

export function ProjectDetailSection({ title, children }: ProjectDetailSectionProps) {
  return (
    <div className="mt-6 lg:mt-7">
      <h3 className="mb-3 flex items-center gap-3 text-base leading-tight font-bold text-foreground/80 italic after:h-px after:flex-1 after:bg-white/25 lg:text-xl">
        {title}
      </h3>
      {children}
    </div>
  );
}
