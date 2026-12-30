import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import type { PublicData, PublicNode } from "@/components/chad-mapped/types";

/** Kept in step with ME_PHOTO in chad-mapped/MindMap.tsx (copied, not imported, so the home page stays light). */
const ME_PHOTO = "/img/chad-mapped/chad-avatar.webp";
import "./mapped-intro.css";

/**
 * A still picture of the map's Themes view for the home page: "Chad" in the middle, themes branching
 * left and right, a dot and a one-line title per story. Nothing in it is clickable.
 * It follows the live map's layout (MindMap.tsx, useBranchLayout) in a simpler form, and draws itself in
 * the same way the live map does when it opens, once, when it scrolls into view.
 */

const SKIP = new Set(["Other notes"]);

/** The map's data, loaded on demand so it stays out of the home page's first download. */
export function useMapData() {
  const [data, setData] = useState<PublicData | null>(null);
  useEffect(() => {
    let live = true;
    import("../../../data/chad-mapped.json").then((m) => live && setData(m.default as PublicData));
    return () => {
      live = false;
    };
  }, []);
  return data;
}

/** Stories grouped under their main theme, in the map's theme order. */
export function useThemeGroups(data: PublicData | null) {
  return useMemo(() => {
    if (!data) return [];
    return data.themes
      .filter((t) => !SKIP.has(t))
      .map((theme) => ({ theme, items: data.nodes.filter((n) => n.themes[0] === theme) }))
      .filter((g) => g.items.length);
  }, [data]);
}

type Group = { theme: string; items: PublicNode[] };

const HUB_OUT = 280; // outer edge of the nearer theme boxes, either side of the centre
const STAGGER = 100; // every other theme sits this much further out
const LEAF_GAP = 30; // from a theme box to its story dots
const LINE = 19;
const ROW = 17; // between stories in one theme
const GAP = 56; // between themes on the same side
const HUB_H = 40;
const CHARS = 38; // titles are cut to one line
const CHAR_W = 7.2;
const FONT = 13;
const ME = 48; // radius of the centre photo

const truncate = (text: string, max: number) => {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:]$/, "")}…`;
};

/** Same branch shape as the live map: leaves sideways, arrives sideways. */
const branch = (x1: number, y1: number, x2: number, y2: number) => {
  const mid = (x1 + x2) / 2;
  return `M${x1} ${y1}C${mid} ${y1} ${mid} ${y2} ${x2} ${y2}`;
};

function layout(groups: Group[]) {
  const hubW = (label: string) => label.length * (FONT * 0.6) + 28;
  const sized = groups.map((g) => {
    const raw = g.items.length * (LINE + ROW) - ROW;
    return { g, raw, h: Math.max(raw, HUB_H) };
  });
  // Balance the two sides: tallest first onto the shorter side, then keep theme order within each side.
  const sides: (typeof sized)[] = [[], []];
  const heights = [0, 0];
  [...sized].sort((a, b) => b.h - a.h).forEach((s) => {
    const side = heights[0] <= heights[1] ? 0 : 1;
    sides[side].push(s);
    heights[side] += s.h + GAP;
  });
  sides.forEach((col) => col.sort((a, b) => sized.indexOf(a) - sized.indexOf(b)));

  const hubs: { theme: string; x: number; y: number; w: number; dir: 1 | -1 }[] = [];
  const leaves: { id: string; x: number; y: number; dir: 1 | -1; hubX: number; hubY: number; label: string }[] = [];
  let reach = 0;
  sides.forEach((col, si) => {
    const dir = si ? -1 : 1;
    let y = -(heights[si] - GAP) / 2;
    col.forEach(({ g, raw, h }, j) => {
      const w = hubW(g.theme);
      // Neighbouring themes alternate between a nearer and a further position, the two sides out of step.
      const out = HUB_OUT + ((j + si) % 2 ? STAGGER : 0);
      const hub = { theme: g.theme, x: dir * (out - w / 2), y: y + h / 2, w, dir: dir as 1 | -1 };
      hubs.push(hub);
      let row = y + (h - raw) / 2;
      g.items.forEach((n) => {
        const label = truncate(n.title, CHARS);
        leaves.push({ id: n.id, x: dir * (out + LEAF_GAP), y: row + LINE / 2, dir: dir as 1 | -1, hubX: hub.x + (dir * w) / 2, hubY: hub.y, label });
        reach = Math.max(reach, out + LEAF_GAP + 14 + label.length * CHAR_W);
        row += LINE + ROW;
      });
      y += h + GAP;
    });
  });
  const half = (Math.max(...heights, 0) - GAP) / 2;
  const pad = 14;
  return { hubs, leaves, box: { x: -reach - pad, y: -half - pad, w: 2 * (reach + pad), h: 2 * half + 2 * pad } };
}

/** Entrance delay for one element, read by the CSS animations. */
const delay = (seconds: number) => ({ "--d": `${seconds.toFixed(2)}s` }) as CSSProperties;
/** How much slower than the live map the entrance plays. Raise it to slow the whole reveal down; keep the total under 5 seconds. */
const PACE = 1.8;
/* The live map's entrance timing (MindMap.tsx), in seconds: the first delay, then the step between neighbours. */
const TRUNK = [0.15, 0.07];
const HUB = [0.3, 0.07];
const TWIG = [0.55, 0.035];
const LEAF = [0.8, 0.035];
const at = ([start, step]: number[], i: number) => delay((start + i * step) * PACE);

type Entrance = "waiting" | "entering" | "done";

/** Holds the map back until a good part of it is on screen, then plays its entrance once. */
function useEntrance(ready: boolean, leafCount: number) {
  const ref = useRef<SVGSVGElement>(null);
  const [entrance, setEntrance] = useState<Entrance>(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "done" : "waiting",
  );
  useLayoutEffect(() => {
    const svg = ref.current;
    if (!ready || !svg || entrance !== "waiting") return;
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setEntrance("entering"), { threshold: 0.35 });
    observer.observe(svg);
    return () => observer.disconnect();
  }, [ready, entrance]);
  useEffect(() => {
    if (entrance !== "entering") return;
    const timer = window.setTimeout(() => setEntrance("done"), (LEAF[0] + leafCount * LEAF[1] + 0.6) * PACE * 1000);
    return () => window.clearTimeout(timer);
  }, [entrance, leafCount]);
  return { ref, entrance };
}

export function MapPreview({ groups, className }: { groups: Group[]; className?: string }) {
  const { hubs, leaves, box } = useMemo(() => layout(groups), [groups]);
  const { ref, entrance } = useEntrance(groups.length > 0, leaves.length);
  if (!groups.length) return <div className={`mp mp--empty ${className ?? ""}`} aria-hidden="true" />;
  return (
    <svg
      ref={ref}
      style={{ "--pace": PACE } as CSSProperties}
      className={`mp ${entrance === "done" ? "" : `is-${entrance}`} ${className ?? ""}`}
      viewBox={`${box.x} ${box.y} ${box.w} ${box.h}`}
      role="img"
      aria-label={`A map of ${leaves.length} career stories, grouped into ${hubs.length} themes: ${hubs.map((h) => h.theme).join(", ")}.`}
    >
      <g>
        {hubs.map((h, i) => (
          <path key={h.theme} className="mp-edge" pathLength={1} style={at(TRUNK, i)} d={branch(h.dir * ME, 0, h.x - (h.dir * h.w) / 2, h.y)} />
        ))}
        {leaves.map((l, i) => (
          <path key={l.id} className="mp-edge" pathLength={1} style={at(TWIG, i)} d={branch(l.hubX, l.hubY, l.x, l.y)} />
        ))}
      </g>
      <g>
        {leaves.map((l, i) => (
          <g key={l.id} className="mp-leaf" style={at(LEAF, i)}>
            <circle cx={l.x} cy={l.y} r={6} />
            <text x={l.x + l.dir * 14} y={l.y + 4.5} textAnchor={l.dir > 0 ? "start" : "end"}>
              {l.label}
            </text>
          </g>
        ))}
      </g>
      <g>
        {hubs.map((h, i) => (
          <g key={h.theme} className="mp-hub" style={at(HUB, i)} transform={`translate(${h.x} ${h.y})`}>
            <rect x={-h.w / 2} y={-HUB_H / 2} width={h.w} height={HUB_H} rx={11} />
            <text textAnchor="middle" y={FONT * 0.36} style={{ fontSize: FONT }}>
              {h.theme}
            </text>
          </g>
        ))}
      </g>
      <g className="mp-me" aria-hidden="true">
        <defs>
          <clipPath id="mp-me-photo">
            <circle r={ME} />
          </clipPath>
        </defs>
        <circle className="mp-me-ring" r={ME + 3} />
        <image href={ME_PHOTO} x={-ME} y={-ME} width={ME * 2} height={ME * 2} clipPath="url(#mp-me-photo)" preserveAspectRatio="xMidYMid slice" />
        <g className="mp-me-tag" transform={`translate(0 ${ME + 4})`}>
          <rect x={-25} y={-11} width={50} height={22} rx={11} />
          <text textAnchor="middle" y={4.5}>
            Chad
          </text>
        </g>
      </g>
    </svg>
  );
}
