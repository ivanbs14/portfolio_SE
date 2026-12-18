"use client";

import { useEffect, useRef, useState } from "react";
import { LuStar } from "react-icons/lu";
import styles from "./ExperienceBadge.module.css";

const totalYears = 4;
const countIntervalMs = 500;

type ExperienceBadgeProps = {
  yearUnits: { singular: string; plural: string };
  label: string;
};

export function ExperienceBadge({ yearUnits, label }: ExperienceBadgeProps) {
  const badge = useRef<HTMLDivElement>(null);
  const [years, setYears] = useState(0);
  const complete = years === totalYears;
  const finalText = `${totalYears}+ ${yearUnits.plural}`;
  const countText = complete
    ? finalText
    : `${years} ${years === 1 ? yearUnits.singular : yearUnits.plural}`;

  useEffect(() => {
    const element = badge.current;

    if (!element) return;

    let count = 0;
    let timer: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;

      observer.disconnect();
      timer = window.setInterval(() => {
        count += 1;
        setYears(count);

        if (count === totalYears) window.clearInterval(timer);
      }, countIntervalMs);
    });

    observer.observe(element);

    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  return (
    <div
      ref={badge}
      className={`${styles.badge} flex max-w-full items-center gap-2 rounded-xl border bg-[#071315] px-3 py-1.5 text-foreground shadow-sm shadow-black/30`}
    >
      <LuStar
        aria-hidden="true"
        className={`size-6 shrink-0 text-accent${complete ? ` ${styles.starBlink}` : ""}`}
      />
      <div className="min-w-0">
        <strong className="grid text-base leading-tight font-bold tabular-nums sm:text-lg">
          <span className="sr-only">{finalText}</span>
          <span aria-hidden="true" className={`${styles.finalYears} col-start-1 row-start-1`}>
            {finalText}
          </span>
          <span aria-hidden="true" className={`${styles.countYears} col-start-1 row-start-1`}>
            {countText}
          </span>
        </strong>
        <span className="block text-xs leading-tight font-medium">{label}</span>
      </div>
    </div>
  );
}
