interface GaugeProps {
  value: number;
  color?: string;
  showLabels?: boolean;
  min?: string | number;
  max?: string | number;
}

export default function Gauge({
  value,
  color = "#ef4d23",
  showLabels = false,
  min = "0",
  max = "100"
}: GaugeProps) {
  const totalTicks = 40;
  const activeTicksCount = Math.round((value / 100) * totalTicks);

  // Generate ticks spanning a 180-degree arc from angle Math.PI to 2 * Math.PI
  const ticks = Array.from({ length: totalTicks }).map((_, i) => {
    const angle = Math.PI + (i / (totalTicks - 1)) * Math.PI;
    const rInner = 70; // r - 10
    const rOuter = 80; // r
    const cx = 100;
    const cy = 100;

    const x1 = cx + rInner * Math.cos(angle);
    const y1 = cy + rInner * Math.sin(angle);
    const x2 = cx + rOuter * Math.cos(angle);
    const y2 = cy + rOuter * Math.sin(angle);

    const isActive = i < activeTicksCount;

    return {
      x1,
      y1,
      x2,
      y2,
      isActive
    };
  });

  return (
    <div className="flex flex-col items-center w-full max-w-[140px] mx-auto">
      <svg
        viewBox="0 0 200 120"
        className="w-full h-auto overflow-visible"
        aria-hidden="true"
      >
        {/* Ticks arc */}
        {ticks.map((tick, idx) => (
          <line
            key={idx}
            x1={tick.x1}
            y1={tick.y1}
            x2={tick.x2}
            y2={tick.y2}
            stroke={tick.isActive ? color : "#d4d4d8"}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        ))}

        {/* Center value text */}
        <text
          x="100"
          y="105"
          textAnchor="middle"
          fontSize="22"
          fontWeight="600"
          className="fill-neutral-900"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          {value}%
        </text>
      </svg>

      {/* Show Labels if requested */}
      {showLabels && (
        <div className="flex justify-between w-full text-[11px] text-neutral-500 px-3 mt-1 font-medium font-sans">
          <span>{min}</span>
          <span>{max}</span>
        </div>
      )}
    </div>
  );
}
