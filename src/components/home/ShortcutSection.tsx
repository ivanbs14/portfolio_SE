
import { useId } from "react";
import {
  ShortcutCard,
  type ShortcutCardProps,
} from "../component/ShortcutCard";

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

      <ul
        className="
          grid w-full grid-cols-1
          gap-4
          md:grid-cols-2
          lg:grid-cols-3
        "
      >
        {items.map((item) => (
          <li key={item.href} className="min-w-0">
            <ShortcutCard {...item} />
          </li>
        ))}
      </ul>
    </section>
  );
}
