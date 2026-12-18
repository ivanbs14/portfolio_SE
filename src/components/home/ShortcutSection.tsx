
import { useId } from "react";
import { CardEntranceList } from "../component/CardEntranceList";
import {
  ShortcutCard,
  type ShortcutCardProps,
} from "../component/ShortcutCard";
import styles from "./ShortcutSection.module.css";

type ShortcutSectionProps = {
  title: string;
  items: ShortcutCardProps[];
};

export function ShortcutSection({
  title,
  items,
}: ShortcutSectionProps) {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="w-full"
    >
      <h2 id={headingId} className="sr-only">
        {title}
      </h2>

      <CardEntranceList
        className={`
          ${styles.list}
          grid w-full grid-cols-1
          gap-4
          md:grid-cols-2
          lg:grid-cols-3
        `}
      >
        {items.map((item) => (
          <li key={item.href} className="min-w-0">
            <ShortcutCard {...item} />
          </li>
        ))}
      </CardEntranceList>
    </section>
  );
}
