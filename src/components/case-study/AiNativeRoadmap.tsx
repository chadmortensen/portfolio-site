/**
 * AI-native design team case study, "The Path to Builders": four gated phases
 * from diagnosis to designers shipping code. Built in HTML from theme tokens so it
 * reads in light and dark mode and reflows on phones.
 */
type Phase = { name: string; time: string; lines: [string, string]; gate?: string };

const phases: Phase[] = [
  {
    name: "1. Diagnose",
    time: "Weeks 1 to 4",
    lines: [
      "Map the process with the team; baseline handoff time and rework",
      "Survey AI use and concerns; train design leads; pick low-risk pilot steps",
    ],
    gate: "Baselines recorded and pilot steps agreed",
  },
  {
    name: "2. Pilot with volunteers",
    time: "Months 2 to 3",
    lines: [
      "Volunteers in 2 or 3 areas prototype in code, off the critical path",
      "Weekly show-and-tell; score each tool on input, output and reuse",
    ],
    gate: "Pilot beats baseline on time with no drop in quality",
  },
  {
    name: "3. Codify and connect",
    time: "Months 4 to 6",
    lines: [
      "Connect the design system to code: guidelines, templates, MCP",
      "Champions and engineering buddies; a shared prompt and pattern playbook",
    ],
    gate: "Prototypes come out on-system reliably enough for production UI",
  },
  {
    name: "4. Designers ship",
    time: "Months 7 to 18",
    lines: [
      "Designers ship UI changes as pull requests, with engineering review",
      "AI fluency added to critique and the career ladder; outcomes reported",
    ],
  },
];

export const AiNativeRoadmap = () => (
  <div className="not-prose" role="figure" aria-label="Four gated phases take designers to shipping code">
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
            {phase.gate && (
              <div className="flex items-center gap-3 py-3 pl-8">
                <span aria-hidden="true" className="h-8 w-0 shrink-0 border-l border-emphasis" />
                <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rotate-45 bg-accent-blue opacity-60" />
                <span className="text-caption text-text-secondary">
                  <span className="font-medium text-text-primary">Gate:</span> {phase.gate}
                </span>
              </div>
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
