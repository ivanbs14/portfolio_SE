import { FiGlobe, FiMonitor, FiZap } from "react-icons/fi";

const icons = {
  availability: FiZap,
  workMode: FiMonitor,
  regions: FiGlobe,
};

export type AvailabilityItem = {
  id: keyof typeof icons;
  label: string;
  value: string;
};

type AvailabilitySectionProps = {
  label: string;
  items: readonly AvailabilityItem[];
  className?: string;
};

export function AvailabilitySection({
  label,
  items,
  className = "",
}: AvailabilitySectionProps) {
  return (
    <section aria-label={label} className={`w-full py-6 lg:py-8 ${className}`}>
      <dl className="grid gap-5 lg:auto-cols-fr lg:grid-flow-col lg:gap-0">
        {items.map(({ id, label, value }) => {
          const Icon = icons[id];

          return (
            <div
              key={id}
              className="relative grid grid-cols-[auto_minmax(0,1fr)]
                items-center gap-x-4 lg:px-8 lg:first:pl-0 lg:last:pr-0
                lg:[&:not(:first-child)]:before:absolute
                lg:[&:not(:first-child)]:before:inset-y-2
                lg:[&:not(:first-child)]:before:left-0
                lg:[&:not(:first-child)]:before:w-px
                lg:[&:not(:first-child)]:before:bg-white/10"
            >
              <span
                aria-hidden="true"
                className="row-span-2 grid size-14 place-items-center rounded-full
                  border border-[#a3f66e]/20 bg-[#a3f66e]/5 text-[#a3f66e]
                  lg:size-16"
              >
                <Icon className="size-7 lg:size-8" />
              </span>

              <dt className="self-end text-base font-semibold text-white lg:text-lg">
                {label}
              </dt>

              <dd className="self-start text-sm text-white/70 lg:text-base">
                {value}
              </dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
