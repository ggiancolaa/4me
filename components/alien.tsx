import type { AlienId } from "@/lib/play";

const FILLS: Record<AlienId, string> = {
  moss: "#3DDC4A",
  dusk: "#B44CFF",
  clay: "#FF5A36",
  ink: "#2F6BFF",
  sand: "#FFC107",
  sea: "#14C8D4",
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
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="32" cy="8" r="3.2" fill={fill} />
      </g>
      <circle cx="25" cy="35" r="3.3" fill="#fff" />
      <circle cx="39" cy="35" r="3.3" fill="#fff" />
      <circle cx="25.8" cy="35.4" r="1.5" fill="#1b1916" />
      <circle cx="39.8" cy="35.4" r="1.5" fill="#1b1916" />
      <path
        d="M24 42c2.6 4.2 13.4 4.2 16 0"
        stroke="#fff"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
