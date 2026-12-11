
import { StackItem, type StackItemProps } from "./StackItem";

type StackListProps = {
  title: string;
  items: StackItemProps[];
};

export function StackList({ title, items }: StackListProps) {
  return (
    <section className="w-full min-w-0 space-y-5">
      <div className="flex items-center gap-4">
        <h2
          className="
            shrink-0 font-sans text-lg
            font-bold italic tracking-tight
            text-[#C5CDD3] sm:text-xl
            [text-shadow:0_2px_3px_rgba(0,0,0,0.8)]
          "
        >
          {title}
        </h2>

        <span
          aria-hidden="true"
          className="
            h-px flex-1
            bg-gradient-to-r
            from-[#7C898E] to-[#7C898E]/10
          "
        />
      </div>

      <ul className="flex flex-wrap justify-center gap-y-5 sm:flex-nowrap">
        {items.map((item) => (
          <li
            key={item.name}
            className="
              relative w-1/2 px-4
              sm:w-auto sm:flex-1

              sm:after:absolute
              sm:after:right-0
              sm:after:top-1/2
              sm:after:h-3/4
              sm:after:w-px
              sm:after:-translate-y-1/2
              sm:after:bg-[#7C898E]/50
              sm:after:content-['']

              last:after:hidden
            "
          >
            <StackItem {...item} />
          </li>
        ))}
      </ul>
    </section>
  );
}
