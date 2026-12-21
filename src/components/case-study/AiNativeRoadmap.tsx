/**
 * AI-native design team case study, "The Path to Builders": four gated phases
 * from diagnosis to designers shipping code. Built in HTML from theme tokens so it
 * reads in light and dark mode and reflows on phones.
 */
type Phase = { name: string; time: string; summary: string; lines: [string, string]; gate?: string; decision: string };

const phases: Phase[] = [
  {
    name: "1. Diagnose",
    time: "Weeks 1 to 4",
    summary: "Map today's process with the team and set a baseline",
    lines: [
      "Map the process with the team; baseline handoff time and rework",
      "Survey AI use and concerns; train design leads; pick low-risk pilot steps",
    ],
    gate: "Baselines recorded and pilot steps agreed",
    decision: "Approve pilot seats and protected time for 8 to 12 volunteers, plus engineering time to connect the design system, or rethink the plan if the baseline shows no real pain to fix.",
  },
  {
    name: "2. Pilot with volunteers",
    time: "Months 2 to 3",
    summary: "Volunteers try AI on a few low-risk steps and score what works",
    lines: [
      "Volunteers in 2 or 3 areas prototype in code, off the critical path",
      "Weekly show-and-tell; score each tool on input, output and reuse",
    ],
    gate: "Pilot beats baseline on time with no drop in quality",
    decision: "Fund seats for the whole team, or run another pilot round on different steps.",
  },
  {
    name: "3. Codify and connect",
    time: "Months 4 to 6",
    summary: "Turn what worked into team practice, with a shared playbook and engineering buddies",
    lines: [
      "Finish connecting the design system to code: guidelines, templates, MCP",
      "Champions and engineering buddies; a shared prompt and pattern playbook",
    ],
    gate: "Prototypes come out on-system reliably enough for production UI",
    decision: "Approve designers shipping UI changes within agreed limits, or keep them prototyping while the system is fixed.",
  },
  {
    name: "4. Designers ship",
    time: "Months 7 to 18",
    summary: "AI is part of everyday work, and designers ship UI changes with engineering review",
    lines: [
      "Designers ship UI changes as pull requests, with engineering review",
      "AI fluency added to critique and the career ladder; outcomes reported",
    ],
    decision: "Each quarter, widen what designers can ship, hold steady, or narrow scope where quality slips.",
  },
];

type AiNativeRoadmapProps = {
  /** Phase names, timing and one line each, without gates: the big picture for the top of the page. */
  compact?: boolean;
};

const CompactRoadmap = () => (
  <div className="not-prose" role="figure" aria-label="Four phases from today's process to an AI native one">
    <div role="list" className="grid gap-4 md:grid-cols-4">
      {phases.map((phase, index) => (
        <div
          role="listitem"
          key={phase.name}
          className={
            index === phases.length - 1
              ? "rounded-xl border-2 border-accent-blue bg-surface-secondary p-5"
              : "rounded-xl border border-emphasis p-5"
          }
        >
          <span className="block text-body !font-medium text-text-primary">{phase.name}</span>
          <span className="block text-caption text-text-secondary">{phase.time}</span>
          <span className="mt-3 block text-body text-text-primary">{phase.summary}</span>
        </div>
      ))}
    </div>
    <div className="mt-4 grid gap-4 md:grid-cols-4">
      <div className="rounded-xl border border-dashed border-emphasis p-5 md:col-span-3">
        <span className="block text-body !font-medium text-text-primary">Connect the design system to code</span>
        <span className="block text-caption text-text-secondary">Runs alongside phases 1 to 3</span>
        <span className="mt-3 block text-body text-text-primary">
          Design and engineering connect the Figma components to coded ones, so AI tools produce on-system work. It's finished before designers ship.
        </span>
      </div>
    </div>
    <span className="mt-4 block text-caption text-text-secondary">
      Each phase has to show evidence before the next one starts. The details are further down.
    </span>
  </div>
);

export const AiNativeRoadmap = ({ compact }: AiNativeRoadmapProps) => compact ? <CompactRoadmap /> : (
  <div className="not-prose" role="figure" aria-label="Four gated phases, each ending in a leadership decision">
    <div role="list">
      {phases.map((phase, index) => {
        const last = index === phases.length - 1;
        return (
          <div role="listitem" key={phase.name}>
            <div
              className={
                last
                  ? "grid gap-2 rounded-xl border-2 border-accent-blue bg-surface-secondary p-5 md:grid-cols-[12rem_1fr] md:gap-6"
                  : "grid gap-2 rounded-xl border border-emphasis p-5 md:grid-cols-[12rem_1fr] md:gap-6"
              }
            >
              <div>
                <span className="block text-body !font-medium text-text-primary">{phase.name}</span>
                <span className="block text-caption text-text-secondary">{phase.time}</span>
              </div>
              <div className="space-y-1">
                {phase.lines.map((line) => (
                  <span key={line} className="block text-body text-text-primary">{line}</span>
                ))}
              </div>
            </div>
            {phase.gate ? (
              <div className="flex items-center gap-3 py-3 pl-8">
                <span aria-hidden="true" className="h-8 w-0 shrink-0 border-l border-emphasis" />
                <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rotate-45 bg-accent-blue opacity-60" />
                <span className="text-caption text-text-secondary">
                  <span className="font-medium text-text-primary">Gate:</span> {phase.gate}
                  <span className="mt-1 block">{phase.decision}</span>
                </span>
              </div>
            ) : (
              <span className="block py-3 pl-8 text-caption text-text-secondary">{phase.decision}</span>
            )}
          </div>
        );
      })}
    </div>
    <span className="mt-4 block text-caption text-text-secondary">
      Each phase must show evidence before the next begins.
    </span>
  </div>
);
