import { useId } from "react";

type TechnicalProfileAttribute = {
  label: string;
  value: number;
};

type TechnicalProfileProps = {
  title: string;
  attributes: TechnicalProfileAttribute[];
};

export function TechnicalProfile({
  title,
  attributes,
}: TechnicalProfileProps) {
  const gradientId = useId();

  const centerX = 180;
  const centerY = 173;
  const radius = 115;
  const labelRadius = 150;

  const levels = [25, 50, 75, 100];

  const getAngle = (index: number) =>
    (Math.PI * 2 * index) / attributes.length -
    Math.PI / 2;

  const getPoint = (index: number, value: number) => {
    const angle = getAngle(index);
    const distance = (value / 100) * radius;

    return {
      x: centerX + Math.cos(angle) * distance,
      y: centerY + Math.sin(angle) * distance,
    };
  };

  const getPolygon = (values: number[]) =>
    values
      .map((value, index) => {
        const { x, y } = getPoint(index, value);

        return `${x},${y}`;
      })
      .join(" ");

  const values = attributes.map(({ value }) =>
    Math.min(100, Math.max(0, value)),
  );

  return (
    <section
      className="
        flex h-full min-w-0 w-full flex-col
        rounded-3xl
        border border-white/15
        bg-[#15181C]/90
        p-4 shadow-xl
        sm:p-5
      "
    >
      <h2
        className="
          font-display text-xl
          font-bold text-white
          sm:text-2xl
        "
      >
        {title}
      </h2>

      <div
        className="
          flex min-w-0 flex-1
          items-center justify-center
          py-4
        "
      >
        <svg
          viewBox="0 0 360 350"
          preserveAspectRatio="xMidYMid meet"
          className="
            block h-auto w-full
            max-w-[480px]
            overflow-visible
          "
          role="img"
          aria-label={`${title}: ${attributes
            .map(({ label }, index) =>
              `${label} ${values[index]}`,
            )
            .join(", ")}`}
        >
          {/* Gradiente de preenchimento */}
          <defs>
            <radialGradient id={gradientId}>
              <stop
                offset="0%"
                stopColor="#80FF45"
                stopOpacity={0.12}
              />

              <stop
                offset="100%"
                stopColor="#80FF45"
                stopOpacity={0.38}
              />
            </radialGradient>
          </defs>

          {/* Linhas da grade */}
          {levels.map((level) => (
            <polygon
              key={level}
              points={getPolygon(
                attributes.map(() => level),
              )}
              fill="none"
              stroke={
                level === 100
                  ? "#668A55"
                  : "#303B32"
              }
              strokeWidth={1.3}
            />
          ))}

          {/* Eixos */}
          {attributes.map(({ label }, index) => {
            const point = getPoint(index, 100);

            return (
              <line
                key={label}
                x1={centerX}
                y1={centerY}
                x2={point.x}
                y2={point.y}
                stroke="#303B32"
                strokeWidth={1}
              />
            );
          })}

          {/* Área de preenchimento */}
          <polygon
            points={getPolygon(values)}
            fill={`url(#${gradientId})`}
            stroke="#94FF62"
            strokeWidth={2}
            strokeLinejoin="round"
            className="
              drop-shadow-[0_0_8px_#80FF4570]
            "
          />

          {/* Pontos dos atributos */}
          {values.map((value, index) => {
            const point = getPoint(index, value);

            return (
              <circle
                key={index}
                cx={point.x}
                cy={point.y}
                r={3}
                fill="#A2FF77"
                className="
                  drop-shadow-[0_0_5px_#80FF45]
                "
              />
            );
          })}

          {/* Nomes e valores */}
          {attributes.map(({ label }, index) => {
            const angle = getAngle(index);

            const x =
              centerX + Math.cos(angle) * labelRadius;

            const y =
              centerY + Math.sin(angle) * labelRadius;

            return (
              <text
                key={label}
                x={x}
                y={y - 4}
                textAnchor="middle"
                fill="#F5F5F5"
                fontSize={14}
                className="font-sans font-medium"
              >
                <tspan x={x} dy={0}>
                  {label}
                </tspan>

                <tspan x={x} dy={17}>
                  ({values[index]})
                </tspan>
              </text>
            );
          })}
        </svg>
      </div>
    </section>
  );
}