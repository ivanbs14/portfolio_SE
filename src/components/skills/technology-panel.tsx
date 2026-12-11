import type { IconType } from "react-icons";

export type TechnologyItem = {
  label: string;
  icon: IconType;
  color: string;
  detail?: string;
};

type TechnologyPanelProps = {
  id: string;
  title: string;
  icon: IconType;
  items: readonly TechnologyItem[];
};

export function TechnologyPanel({
  id,
  title,
  icon: HeadingIcon,
  items,
}: TechnologyPanelProps) {
  return (
    <section
      aria-labelledby={id}
      className="@container rounded-[28px] border border-white/10 bg-[#15181b]/90 p-4 sm:p-5 lg:p-4 xl:p-5"
    >
      <h2
        id={id}
        className="mb-4 flex items-center gap-3 font-display text-xl font-bold text-white"
      >
        <HeadingIcon
          aria-hidden="true"
          className="size-6 shrink-0 text-lime-300"
        />
        {title}
      </h2>

      <ul className="grid grid-cols-1 gap-3 max-lg:@sm:grid-cols-2 lg:grid-cols-4 lg:gap-2 @3xl:grid-cols-4 xl:gap-3">
        {items.map(({ label, icon: Icon, color, detail }) => (
          <li
            key={label}
            className="flex min-h-14 min-w-0 items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 sm:px-4 lg:gap-1 lg:rounded-2xl lg:px-1 xl:gap-2 xl:px-2"
          >
            <Icon
              aria-hidden="true"
              className="size-6 shrink-0 lg:size-4 xl:size-5"
              style={{ color }}
            />
            <div className="min-w-0 lg:wrap-anywhere">
              <span className="block text-sm leading-tight font-medium text-white lg:text-[11px] xl:text-xs">
                {label}
              </span>
              {detail && (
                <span className="mt-0.5 block text-xs leading-tight text-white/70 lg:text-[10px] xl:text-[11px]">
                  {detail}
                </span>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
