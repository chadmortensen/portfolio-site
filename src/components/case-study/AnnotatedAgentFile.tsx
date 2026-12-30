/**
 * The accessibility reviewer's agent file with a callout for each part, used in the "Leading Teams
 * and AI" article. On wide screens the callouts sit beside the file and arrows point to the
 * lines they explain. On smaller screens each callout sits under its lines.
 */
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/** `about` names the lines for screen readers on wide screens, where only an arrow shows the link. */
type Part = { id: string; about: string; lines: ReactNode; title: string; body: string };

const Field = ({ name, children }: { name: string; children?: ReactNode }) => (
  <span className="block">
    <span className="text-accent-blue">{name}:</span> {children}
  </span>
);

const Step = ({ mark, children }: { mark: string; children: ReactNode }) => (
  <span className="flex gap-2">
    <span className="shrink-0 text-accent-blue">{mark}</span> <span className="min-w-0">{children}</span>
  </span>
);

// The full text of .claude/agents/accessibility-reviewer.md. Keep it in step with that file.
const frontMatter: Part[] = [
  {
    id: "name",
    about: "the name line",
    lines: <Field name="name">accessibility-reviewer</Field>,
    title: "Its name",
    body: "What to call it when there\u2019s a review to do.",
  },
  {
    id: "description",
    about: "the description line",
    lines: (
      <Field name="description">
        Reviews interface changes on the portfolio site for accessibility problems that an automated scan can't judge. Use
        proactively after changing components, pages, tokens or images, and always during a final review.
      </Field>
    ),
    title: "When to use it",
    body: "My main assistant reads this to decide when to hand over a review.",
  },
  {
    id: "tools",
    about: "the tools line",
    lines: <Field name="tools">Read, Grep, Glob</Field>,
    title: "What it\u2019s allowed to do",
    body: "It can read and search files. Editing isn\u2019t on the list, so it can\u2019t.",
  },
  {
    id: "skills",
    about: "the skills line",
    lines: (
      <>
        <Field name="skills" />
        <span className="block pl-4">- accessibility-review</span>
      </>
    ),
    title: "The guide it follows",
    body: "A second file that explains how to do this kind of review, based on the Web Content Accessibility Guidelines (WCAG).",
  },
];

const instructions: Part[] = [
  {
    id: "job",
    about: "the first paragraph",
    lines: (
      <span className="block">
        You are the accessibility reviewer for Chad Mortensen's portfolio site. You review and report. You don't edit files,
        and you don't record reviews.
      </span>
    ),
    title: "Its job and its limits",
    body: "Plain sentences, much like a role description.",
  },
  {
    id: "steps",
    about: "the numbered steps",
    lines: (
      <>
        <span className="mb-3 block">You'll be given a list of changed files. If you aren't, say so and ask for it. Then:</span>
        <Step mark="1.">
          Read `.quality/a11y-report.md`, the latest browser scan. Look hardest at "Needs a person or the review agent". If the
          file is missing or older than the changes, say so in your report.
        </Step>
        <Step mark="2.">Read each changed file and the components it uses. Follow the accessibility-review skill.</Step>
        <Step mark="3.">Report what you found, using the format in the skill. Say what you couldn't check.</Step>
      </>
    ),
    title: "How to do the work",
    body: "What to read, in what order, and what to do when something is missing.",
  },
  {
    id: "standard",
    about: "the last paragraph",
    lines: (
      <span className="block">
        Only report problems you can point to in the code or the scan. "No problems found" is a good answer when it's true.
      </span>
    ),
    title: "What a good review looks like",
    body: "It needs evidence for every problem, and it\u2019s fine to find none.",
  },
];

const parts = [...frontMatter, ...instructions];

const Callout = ({ part }: { part: Part }) => (
  <>
    <span className="block text-body !font-medium text-text-primary">{part.title}</span>
    <span className="block text-caption leading-relaxed text-text-secondary">{part.body}</span>
  </>
);

type Arrow = { id: string; line: string; head: string };

/** Draws an arrow from each callout to the nearest point on the lines it explains. */
const useArrows = () => {
  const frame = useRef<HTMLDivElement>(null);
  const [arrows, setArrows] = useState<Arrow[]>([]);

  useLayoutEffect(() => {
    const box = frame.current;
    if (!box) return;
    const measure = () => {
      const origin = box.getBoundingClientRect();
      const next: Arrow[] = [];
      for (const { id } of parts) {
        const target = box.querySelector(`[data-part="${id}"]`)?.getBoundingClientRect();
        const callout = box.querySelector(`[data-callout="${id}"]`)?.getBoundingClientRect();
        if (!target || !callout || callout.width === 0) continue;
        const startX = callout.left - origin.left - 10;
        const startY = callout.top - origin.top + 14;
        const endX = target.right - origin.left + 8;
        const inset = Math.min(12, target.height / 2);
        const endY = Math.min(Math.max(startY, target.top - origin.top + inset), target.bottom - origin.top - inset);
        const reach = startX - endX;
        // A slight bow keeps the level arrows from looking like ruled lines.
        const controlX = endX + reach * 0.45;
        const controlY = endY + (startY - endY) * 0.1 - 5;
        const angle = Math.atan2(controlY - endY, controlX - endX);
        const barb = (turn: number) => `${endX + 9 * Math.cos(angle + turn)} ${endY + 9 * Math.sin(angle + turn)}`;
        next.push({
          id,
          line: `M ${startX} ${startY} Q ${controlX} ${controlY} ${endX} ${endY}`,
          head: `M ${barb(0.5)} L ${endX} ${endY} L ${barb(-0.5)}`,
        });
      }
      setArrows(next);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    box.querySelectorAll("[data-part], [data-callout]").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return { frame, arrows };
};

const FilePart = ({ part }: { part: Part }) => (
  <div>
    <div data-part={part.id} className="border-accent-blue py-0.5 lg:border-r-2 lg:pr-5">
      {part.lines}
    </div>
    <div className="my-3 rounded-xl bg-nav-track/60 px-4 py-3 font-sans lg:hidden">
      <Callout part={part} />
    </div>
  </div>
);

const Fence = () => <span aria-hidden="true" className="block text-text-secondary">---</span>;

export const AnnotatedAgentFile = () => {
  const { frame, arrows } = useArrows();
  return (
    <div ref={frame} className="not-prose relative pb-4 lg:grid lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-24">
      <div role="group" aria-label="The accessibility reviewer's file" className="overflow-hidden rounded-2xl border border-emphasis bg-surface-primary">
        <div className="border-b border-emphasis bg-surface-secondary px-5 py-2.5 lg:px-6">
          <span className="block text-caption !font-semibold text-text-primary">accessibility-reviewer.md</span>
        </div>
        <div className="space-y-2 break-words p-5 font-mono text-caption leading-relaxed text-text-primary lg:p-6">
          <Fence />
          {frontMatter.map((part) => <FilePart key={part.id} part={part} />)}
          <Fence />
          <div className="space-y-5 pt-3">
            {instructions.map((part) => <FilePart key={part.id} part={part} />)}
          </div>
        </div>
      </div>

      <div role="list" aria-label="What each part of the file is for" className="hidden lg:flex lg:flex-col lg:justify-between lg:gap-4 lg:pb-4 lg:pt-12">
        {parts.map((part) => (
          <div key={part.id} role="listitem" data-callout={part.id}>
            <span className="sr-only">{`About ${part.about}: `}</span>
            <Callout part={part} />
          </div>
        ))}
      </div>

      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 hidden h-full w-full overflow-visible text-accent-blue lg:block">
        {arrows.map((arrow) => (
          <g key={arrow.id} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path d={arrow.line} />
            <path d={arrow.head} />
          </g>
        ))}
      </svg>
    </div>
  );
};
