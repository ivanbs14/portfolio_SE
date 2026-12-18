"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./CardEntranceList.module.css";

type CardEntranceListProps = {
  as?: "ul" | "div";
  children: ReactNode;
  className: string;
  sequential?: boolean;
};

export function CardEntranceList({
  as: Container = "ul",
  children,
  className,
  sequential = false,
}: CardEntranceListProps) {
  const containerRef = useRef<HTMLUListElement | HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !("IntersectionObserver" in window)) return;

    let observing = true;
    let queue = Promise.resolve();

    async function enter(card: Element) {
      card.setAttribute("data-card-entrance", "running");
      await Promise.allSettled(card.getAnimations().map((animation) => animation.finished));
      card.removeAttribute("data-card-entrance");
    }

    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;

        observer.unobserve(target);
        if (target.matches(":focus-within")) continue;

        if (!sequential) {
          void enter(target);
          continue;
        }

        target.setAttribute("data-card-entrance", "waiting");
        queue = queue.then(() => {
          if (observing && target.getAttribute("data-card-entrance") === "waiting") {
            return enter(target);
          }
        });
      }
    });

    for (const card of container.children) observer.observe(card);

    return () => {
      observing = false;
      observer.disconnect();
    };
  }, [sequential]);

  return (
    <Container
      ref={(element: HTMLUListElement | HTMLDivElement | null) => {
        containerRef.current = element;
      }}
      role={Container === "ul" ? "list" : undefined}
      className={`${styles.list} ${className}`}
      onFocus={(event) => {
        if (event.target.matches(":focus-visible")) {
          event.target.closest("[data-card-entrance]")?.removeAttribute("data-card-entrance");
        }
      }}
    >
      {children}
    </Container>
  );
}
