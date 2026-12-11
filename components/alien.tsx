import type { AlienId } from "@/lib/play";

const FILLS: Record<AlienId, string> = {
  moss: "#6e7f62",
  dusk: "#6d5b73",
  clay: "#a56b55",
  ink: "#2c3338",
  sand: "#b08958",
  sea: "#5e7580",
};

export function Alien({
  id,
  className,
}: {
  id: AlienId;
  className?: string;
}) {
  const fill = FILLS[id];
  const tilt = id === "dusk" || id === "sand" ? -8 : 8;

  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <ellipse cx="32" cy="38" rx="16" ry="18" fill={fill} />
      <g transform={`rotate(${tilt} 32 16)`}>
        <line
          x1="32"
          y1="20"
          x2="32"
          y2="11"
          stroke={fill}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="32" cy="8" r="3" fill={fill} />
      </g>
      <circle cx="26" cy="36" r="2.1" fill="#f3f0ea" />
      <circle cx="38" cy="36" r="2.1" fill="#f3f0ea" />
      <path
        d="M28 44c1.6 1.6 6.4 1.6 8 0"
        stroke="#f3f0ea"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
