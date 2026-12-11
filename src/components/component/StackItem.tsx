
import type { ReactNode } from "react";

export type StackItemProps = {
  icon: ReactNode;
  name: string;
};

export function StackItem({ icon, name }: StackItemProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3">
      <div
        aria-hidden="true"
        className="
          flex h-12 w-12 items-center justify-center
          sm:h-14 sm:w-14
          [&>svg]:h-full [&>svg]:w-full
          [&>img]:h-full [&>img]:w-full
          [&>img]:object-contain
        "
      >
        {icon}
      </div>

      <span
        className="
          font-sans text-sm font-semibold
          text-center text-white
          sm:text-base lg:text-lg
          [text-shadow:0_2px_3px_rgba(0,0,0,0.8)]
        "
      >
        {name}
      </span>
    </div>
  );
}
