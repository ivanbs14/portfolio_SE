import type { IconType } from "react-icons";

type TechnicalSkill = {
  icon: IconType;
  label: string;
  value: number;
};

type TechnicalSkillsProps = {
  skills: TechnicalSkill[];
};

export function TechnicalSkills({
  skills,
}: TechnicalSkillsProps) {
  return (
    <section
      className="
        min-w-0 w-full rounded-3xl
        border border-white/10
        bg-[#14171B]/90
        px-4 py-3
        shadow-xl
        sm:px-5 sm:py-5
      "
    >
      <ul className="divide-y divide-white/5">
        {skills.map(({ icon: Icon, label, value }) => {
          const progress = Math.min(100, Math.max(0, value));

          return (
            <li
              key={label}
              className="
                grid items-center
                grid-cols-[28px_minmax(0,1.5fr)_minmax(24px,1fr)_32px]
                gap-x-3 py-5
              "
            >
              <Icon
                aria-hidden="true"
                className="
                  h-7 w-7 shrink-0 text-white
                  drop-shadow-[0_2px_3px_#000]
                "
              />

              <span
                title={label}
                className="
                  min-w-0 truncate whitespace-nowrap
                  font-sans text-sm
                  font-medium text-white
                  xl:text-base
                "
              >
                {label}
              </span>

              <div
                role="progressbar"
                aria-label={label}
                aria-valuenow={progress}
                aria-valuemin={0}
                aria-valuemax={100}
                className="
                  relative h-2.5 w-full min-w-0
                  overflow-hidden rounded-full
                  bg-white/10
                "
              >
                <div
                  style={{ width: `${progress}%` }}
                  className="
                    technical-skill-fill
                    relative h-full overflow-hidden
                    rounded-full
                    bg-linear-to-r
                    from-[#B5FF9A] to-[#80F550]
                    shadow-[0_0_12px_#80FF4550]
                  "
                >
                  <div
                    aria-hidden="true"
                    className="technical-skill-shine"
                  />
                </div>
              </div>

              <span
                className="
                  text-right font-sans
                  text-lg font-semibold
                  text-white tabular-nums
                "
              >
                {progress}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}