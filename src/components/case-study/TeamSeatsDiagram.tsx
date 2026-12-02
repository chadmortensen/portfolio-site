/**
 * Walmart case study, "Assembling the Team": Adam plus four open seats,
 * grouped by where they came from. Drawn as SVG from theme tokens so it
 * reads in light and dark mode without a paper mat.
 */
const ink = "hsl(var(--foreground))";
const muted = "hsl(var(--muted-foreground))";
const line = "hsl(var(--foreground) / 0.32)";
const groupFill = "hsl(var(--foreground) / 0.035)";
const groupStroke = "hsl(var(--border))";
const accent = "hsl(var(--accent-blue))";

type Seat = { x: number; y: number; label: string };

const seats: Seat[] = [
  { x: 385, y: 106, label: "Designer" },
  { x: 530, y: 106, label: "Designer" },
  { x: 385, y: 300, label: "Contractor" },
  { x: 530, y: 300, label: "Contractor" },
];

const groups = [
  { y: 18, tag: "BORROWED · WEDDING REGISTRY" },
  { y: 214, tag: "CONTRACTOR POOL" },
];

export const TeamSeatsDiagram = () => (
  <figure className="not-prose my-0">
    <svg
      viewBox="0 0 640 400"
      className="block w-full h-auto"
      role="img"
      aria-label="Registry design team: Adam, the lead, connected to two open designer seats borrowed from the Wedding Registry team and two open seats from the contractor pool."
      style={{ fontFamily: "'Outfit', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" }}
    >
      {groups.map((g) => (
        <g key={g.tag}>
          <rect x={290} y={g.y} width={330} height={168} rx={18} fill={groupFill} stroke={groupStroke} />
          <text x={312} y={g.y + 30} fontSize={13} letterSpacing="0.1em" fill={muted}>
            {g.tag}
          </text>
        </g>
      ))}

      <path d="M158 200 H250 M250 106 V300 M250 106 H340 M250 300 H340" fill="none" stroke={line} strokeWidth={2} />

      <circle cx={110} cy={200} r={48} fill={accent} />
      <text
        x={110}
        y={214}
        textAnchor="middle"
        fontSize={38}
        fill="hsl(var(--background))"
        style={{ fontFamily: "'Young Serif', Georgia, serif" }}
      >
        A
      </text>
      <text x={110} y={284} textAnchor="middle" fontSize={22} fontWeight={500} fill={ink}>
        Adam
      </text>
      <text x={110} y={308} textAnchor="middle" fontSize={16} fill={muted}>
        Staff designer · Lead
      </text>

      {seats.map((s, i) => (
        <g key={i}>
          <circle cx={s.x} cy={s.y} r={36} fill="none" stroke={line} strokeWidth={2} strokeDasharray="6 6" />
          <g transform={`translate(${s.x} ${s.y + 2})`} fill="none" stroke={line} strokeWidth={2.2} strokeLinecap="round">
            <circle cx={0} cy={-8} r={8} />
            <path d="M-14 16 a14 13 0 0 1 28 0" />
          </g>
          <text x={s.x} y={s.y + 66} textAnchor="middle" fontSize={17} fill={ink}>
            {s.label}
          </text>
        </g>
      ))}
    </svg>
  </figure>
);
