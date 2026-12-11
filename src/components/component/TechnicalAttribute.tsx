
"use client";

import { useEffect, useState } from "react";

type TechnicalAttributeProps = {
  attribute: string;
  value: number;
  percentage: number;
  delay?: number;
  duration?: number;
};

export function TechnicalAttribute({
  attribute,
  value,
  percentage,
  delay = 200,
  duration = 1500,
}: TechnicalAttributeProps) {
  const progress = Math.min(100, Math.max(0, percentage));

  const [animatedProgress, setAnimatedProgress] = useState(0);
  const [isCharging, setIsCharging] = useState(false);

  useEffect(() => {
    setIsCharging(false);

    // Primeira animação: preenchimento inicial
    const fillTimeout = window.setTimeout(() => {
      setAnimatedProgress(progress);
    }, delay);

    // Segunda animação: carregamento contínuo
    const chargeTimeout = window.setTimeout(() => {
      setIsCharging(true);
    }, delay + duration);

    return () => {
      window.clearTimeout(fillTimeout);
      window.clearTimeout(chargeTimeout);
    };
  }, [progress, delay, duration]);

  return (
    <div className="grid w-full grid-cols-[1fr_48px] items-end gap-x-4">
      <div className="flex min-w-0 flex-col gap-2">
        <span className="font-sans text-lg font-medium text-white">
          {attribute}
        </span>

        <div
          role="meter"
          aria-label={attribute}
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          className="
            h-3.5 w-full overflow-hidden
            rounded-md border border-black/40
            bg-[#42494e] shadow-inner
          "
        >
          {/* Preenchimento inicial */}
          <div
            className="
              relative h-full overflow-hidden rounded-md
              bg-gradient-to-r
              from-[#ADFF54] to-[#8EF54B]
              shadow-[0_0_8px_#A3FA4B40]
              transition-[width] ease-out
              motion-reduce:transition-none
            "
            style={{
              width: `${animatedProgress}%`,
              transitionDuration: `${duration}ms`,
            }}
          >
            {/* Carregamento contínuo */}
            {isCharging && (
              <div
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute inset-y-0 left-0 w-1/2
                  bg-gradient-to-r
                  from-transparent
                  via-white/60
                  to-transparent
                  animate-[energy-charge_2s_linear_infinite]
                  motion-reduce:hidden
                "
              />
            )}
          </div>
        </div>
      </div>

      <span
        className="
          font-sans text-2xl font-bold
          tabular-nums text-right text-white
          [text-shadow:0_2px_3px_rgba(0,0,0,0.8)]
        "
      >
        {value}
      </span>
    </div>
  );
}
