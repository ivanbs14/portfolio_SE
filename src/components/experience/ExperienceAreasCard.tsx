import { LuChartNoAxesColumnIncreasing, LuCheck } from "react-icons/lu";

type ExperienceAreasCardProps = {
  title: string;
  items: readonly string[];
};

export function ExperienceAreasCard({ title, items }: ExperienceAreasCardProps) {
  return (
    <section className="rounded-2xl border border-accent/70 bg-linear-to-br from-[#0c1c1f] to-[#071215] p-4 text-foreground shadow-lg shadow-black/30">
      <h2 className="flex items-center gap-2 text-base leading-tight font-bold xl:text-lg">
        <LuChartNoAxesColumnIncreasing aria-hidden="true" className="size-5 shrink-0 text-accent" />
        {title}
      </h2>
      <ul role="list" className="mt-4 grid list-none gap-3">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm font-medium">
            <LuCheck
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 rounded-sm bg-accent p-0.5 text-background"
            />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
