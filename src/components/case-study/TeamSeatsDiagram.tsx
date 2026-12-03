/**
 * Walmart case study, "Assembling the Team": Adam plus the four designers
 * who joined him, grouped by where they came from. Drawn as SVG from theme tokens so it
 * reads in light and dark mode without a paper mat.
 */
const ink = "hsl(var(--foreground))";
const muted = "hsl(var(--muted-foreground))";
const line = "hsl(var(--foreground) / 0.32)";
const groupFill = "hsl(var(--foreground) / 0.035)";
const groupStroke = "hsl(var(--border))";
const seatFill = "hsl(var(--background))";
const accent = "hsl(var(--accent-blue))";

type Seat = { x: number; y: number; name: string; role: string };

const seats: Seat[] = [
  { x: 125, y: 318, name: "Ashley", role: "Designer" },
  { x: 275, y: 318, name: "Kaushiki", role: "Designer" },
  { x: 125, y: 530, name: "Alex", role: "Contractor" },
  { x: 275, y: 530, name: "Juanfer", role: "Contractor" },
];

const groups = [
  { y: 230, tag: "BORROWED · WEDDING REGISTRY" },
  { y: 442, tag: "CONTRACTOR POOL" },
];

export const TeamSeatsDiagram = () => (
  <figure className="not-prose my-0">
    <svg
      viewBox="0 0 400 640"
      className="block w-full h-auto mx-auto max-w-[440px]"
      role="img"
      aria-label="Registry design team: Adam, the lead, joined by Ashley and Kaushiki, designers borrowed from the Wedding Registry team, and Alex and Juanfer from the contractor pool."
      style={{ fontFamily: "'Outfit', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" }}
    >
      {groups.map((g) => (
        <g key={g.tag}>
          <rect x={10} y={g.y} width={380} height={188} rx={18} fill={groupFill} stroke={groupStroke} />
          <text x={200} y={g.y + 32} textAnchor="middle" fontSize={13} letterSpacing="0.1em" fill={muted}>
            {g.tag}
          </text>
        </g>
      ))}

      <circle cx={200} cy={74} r={54} fill={accent} />
      <text
        x={200}
        y={89}
        textAnchor="middle"
        fontSize={42}
        fill="hsl(var(--background))"
        style={{ fontFamily: "'Young Serif', Georgia, serif" }}
      >
        A
      </text>
      <text x={200} y={160} textAnchor="middle" fontSize={22} fontWeight={500} fill={ink}>
        Adam
      </text>
      <text x={200} y={185} textAnchor="middle" fontSize={16} fill={muted}>
        Staff designer · Lead
      </text>

      {seats.map((s) => (
        <g key={s.name}>
          <circle cx={s.x} cy={s.y} r={34} fill={seatFill} stroke={line} strokeWidth={2} />
          <text
            x={s.x}
            y={s.y + 10}
            textAnchor="middle"
            fontSize={28}
            fill={ink}
            style={{ fontFamily: "'Young Serif', Georgia, serif" }}
          >
            {s.name[0]}
          </text>
          <text x={s.x} y={s.y + 58} textAnchor="middle" fontSize={17} fontWeight={500} fill={ink}>
            {s.name}
          </text>
          <text x={s.x} y={s.y + 78} textAnchor="middle" fontSize={14} fill={muted}>
            {s.role}
          </text>
        </g>
      ))}
    </svg>
  </figure>
);
