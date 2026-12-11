
type ProfessionalSummaryProps = {
  description: string;
};

export function ProfessionalSummary({
  description,
}: ProfessionalSummaryProps) {
  return (
    <div className="flex w-full items-stretch gap-5 sm:gap-6">
      <span
        aria-hidden="true"
        className="
          w-[3px] shrink-0
          bg-gradient-to-b
          from-[#76B83E] to-[#A3FA4B]
          shadow-[0_0_6px_#A3FA4B40]
        "
      />

      <p
        className="
          font-sans text-base font-normal
          leading-relaxed text-[#F5F5F5]
          sm:text-lg lg:text-xl
          [text-shadow:0_2px_3px_rgba(0,0,0,0.8)]
        "
      >
        {description}
      </p>
    </div>
  );
}
