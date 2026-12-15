type ProjectsIntroductionProps = {
  description: string;
};

export function ProjectsIntroduction({ description }: ProjectsIntroductionProps) {
  return (
    <p className="my-6 text-left text-lg text-white/70 sm:text-xl">
      {description}
    </p>
  );
}
