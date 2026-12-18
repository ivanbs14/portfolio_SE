
import Image from "next/image";
import styles from "./ProfileCard.module.css";

type ProfileCardProps = {
  image: string;
  alt: string;
};

export function ProfileCard({ image, alt }: ProfileCardProps) {
  return (
    <section
      aria-label={alt}
      className="
        relative flex w-full min-w-0
        items-center justify-center
        lg:col-start-1 lg:row-start-1
      "
    >
      <Image
        src={image}
        alt={alt}
        width={1056}
        height={1421}
        priority
        className={`
          ${styles.entrance}
          h-auto w-full
          max-w-[420px]
          object-contain
          select-none
        `}
        sizes="(max-width: 768px) 90vw, 420px"
        draggable={false}
      />
    </section>
  );
}
