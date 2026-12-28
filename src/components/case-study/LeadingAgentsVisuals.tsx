/**
 * Diagrams for the "Leading Teams and Agents" article. Built in HTML from theme tokens so they
 * read in light and dark mode and reflow on phones. Use divs and spans only: the case study prose
 * styles override p and li even inside not-prose.
 */
import { ArrowDown, ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";

const box = "rounded-xl border border-emphasis bg-surface-primary p-5";
const featured = "rounded-xl border-2 border-accent-blue bg-surface-secondary p-5";
const eyebrow = "block text-caption font-medium uppercase tracking-wider";
const cardTitle = "block text-body !font-medium text-text-primary";
const cardBody = "block text-caption leading-relaxed text-text-secondary";

/** Arrow that points right on wide screens and down on phones. */
const Flow = () => (
  <span aria-hidden="true" className="flex items-center justify-center py-1.5 text-text-secondary lg:px-2 lg:py-0">
    <ArrowDown size={18} className="lg:hidden" />
    <ArrowRight size={18} className="hidden lg:block" />
  </span>
);

const Down = () => (
  <span aria-hidden="true" className="flex justify-center py-2 text-text-secondary">
    <ArrowDown size={18} />
  </span>
);

/* ---------- Anatomy: the real accessibility reviewer file, line by line ---------- */

// Excerpts from .claude/agents/accessibility-reviewer.md. Keep them in step with that file.
const agentFile = [
  { line: "name: accessibility-reviewer", meaning: "Its role", body: "What to call it when there's a review to do." },
  { line: "tools: Read, Grep, Glob", meaning: "What it's allowed to do", body: "It can read and search files. Editing isn't on the list, so it can't." },
  { line: "skills: accessibility-review", meaning: "The guide it follows", body: "A second file that explains how to do this kind of review." },
  { line: "You review and report. You don't edit files, and you don't record reviews.", meaning: "What I expect from it", body: "The instructions are plain sentences, much like a role description." },
];

export const AgentFile = () => (
  <div className="not-prose pb-4">
    <div className="overflow-hidden rounded-2xl border border-emphasis bg-surface-primary">
      <div className="border-b border-emphasis bg-surface-secondary px-5 py-4">
        <span className={cn(eyebrow, "text-accent-blue")}>Inside an agent file</span>
        <span className={cn(cardTitle, "mt-1")}>My accessibility reviewer, in excerpts</span>
      </div>
      <div role="list" aria-label="Lines from the accessibility reviewer's file and what each one means">
        {agentFile.map((item) => (
          <div key={item.meaning} role="listitem" className="grid gap-2 border-b border-emphasis px-5 py-4 last:border-b-0 md:grid-cols-2 md:gap-6">
            <span className="block break-words font-mono text-caption leading-relaxed text-text-primary">{item.line}</span>
            <span className="block">
              <span className={cardTitle}>{item.meaning}</span>
              <span className={cardBody}>{item.body}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

/* ---------- Team design: what an agent can help with in each role, and what takes a person ---------- */

const roles = [
  { name: "UX researcher", agent: "Sorting notes and pulling out themes", person: "Sitting with people and noticing what they don't say" },
  { name: "Product designer", agent: "Turning a brief into a rough prototype", person: "Deciding which problem is worth solving" },
  { name: "Content designer", agent: "Checking copy against a style guide", person: "Knowing what someone needs to hear in a hard moment" },
  { name: "Design systems designer", agent: "Flagging one-off colors and components", person: "Getting teams to agree on a shared way of working" },
  { name: "Visual designer", agent: "Comparing screenshots across screen sizes", person: "Taste, and a feel for the brand" },
  { name: "Accessibility specialist", agent: "Finding likely problems in the code", person: "Testing with disabled people and learning from them" },
];

/** Column names: a heading row on wide screens, repeated inside each role on phones. */
const agentLabel = "An agent can help with";
const personLabel = "Still takes a person";
const roleGrid = "md:grid md:grid-cols-[minmax(0,4fr)_minmax(0,5fr)_minmax(0,6fr)]";

export const TeamAndAgents = () => (
  <div className="not-prose pb-4">
    <div className="overflow-hidden rounded-2xl border border-emphasis bg-surface-primary">
      <div aria-hidden="true" className={cn("hidden border-b border-emphasis", roleGrid)}>
        <span className={cn(eyebrow, "px-5 py-4 text-text-secondary")}>On a design team</span>
        <span className={cn(eyebrow, "px-5 py-4 text-text-secondary")}>{agentLabel}</span>
        <span className={cn(eyebrow, "bg-surface-secondary px-5 py-4 text-accent-blue")}>{personLabel}</span>
      </div>
      <div role="list" aria-label="Design team roles, what an agent can help with and what still takes a person">
        {roles.map((role) => (
          <div key={role.name} role="listitem" className={cn("border-b border-emphasis last:border-b-0", roleGrid)}>
            <span className={cn(cardTitle, "px-5 pt-4 md:pb-4")}>{role.name}</span>
            <span className="block px-5 py-3 md:py-4">
              <span className="block text-caption font-medium text-text-secondary md:sr-only">{agentLabel}</span>
              <span className={cardBody}>{role.agent}</span>
            </span>
            <span className="block bg-surface-secondary px-5 py-3 md:py-4">
              <span className="block text-caption font-medium text-accent-blue md:sr-only">{personLabel}</span>
              <span className="block text-caption leading-relaxed text-text-primary">{role.person}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

/* ---------- Outcomes: a vague brief next to one an agent can check ---------- */

const criteria = [
  "Text contrast of at least 4.5:1",
  "Every control reachable by keyboard",
  "Nothing lost at 320 pixels wide",
];

export const BriefComparison = () => (
  <div className="not-prose pb-4 grid gap-6 md:grid-cols-2 md:items-start">
    <div role="group" aria-label="A brief that leaves too much open" className="rounded-2xl border border-dashed border-emphasis p-5">
      <span className={cn(eyebrow, "mb-4 text-text-secondary")}>Leaves too much open</span>
      <div className={box}>
        <span className="block text-body text-text-primary">Make this page accessible.</span>
      </div>
    </div>
    <div role="group" aria-label="A brief the agent can check itself against" className="rounded-2xl border-2 border-accent-blue bg-surface-secondary p-5">
      <span className={cn(eyebrow, "mb-4 text-accent-blue")}>Something to check against</span>
      <div className={box}>
        <span className="block text-body text-text-primary">Make this page accessible. It&rsquo;s done when it has:</span>
        {criteria.map((item) => (
          <span key={item} className="mt-3 flex items-start gap-3 text-body text-text-primary">
            <Check size={20} aria-hidden="true" className="mt-1 shrink-0 text-accent-blue" />
            <span>{item}</span>
          </span>
        ))}
      </div>
    </div>
  </div>
);

/* ---------- Context: the files an agent reads before it starts ---------- */

const files = [
  { name: "CLAUDE.md", body: "How the project works: commands, where things live and the rules for changing them." },
  { name: "DESIGN.md", body: "Design principles, tokens and components, and how the writing should sound." },
  { name: "Skill files", body: "How to do one kind of work, such as an accessibility review." },
];

export const ContextFiles = () => (
  <div className="not-prose pb-4">
    <div className="rounded-2xl border border-dashed border-emphasis p-5">
      <span className={cn(eyebrow, "mb-4 text-text-secondary")}>Kept in the project</span>
      <div className="grid gap-3 md:grid-cols-3">
        {files.map((file) => (
          <div key={file.name} className={box}>
            <span className="mb-2 block text-body !font-medium text-accent-blue">{file.name}</span>
            <span className={cardBody}>{file.body}</span>
          </div>
        ))}
      </div>
    </div>
    <Down />
    <div className={cn(featured, "text-center")}>
      <span className={cardTitle}>A new session starts with the context</span>
      <span className={cardBody}>The agent picks up from decisions we&rsquo;ve already made.</span>
    </div>
  </div>
);

/* ---------- Trust: what the agent decides and what comes to me ---------- */

const lanes = [
  { label: "The agent decides", title: "Clear accessibility fixes", body: "A missing label, for example. It fixes the problem and tells me." },
  { label: "The agent asks first", title: "Anything visitors would notice", body: "Fixes that change how the site looks or behaves." },
  { label: "I decide", title: "Copy and publishing", body: "Every copy suggestion waits for my answer, and I publish the site myself." },
];

export const TrustLanes = () => (
  <div className="not-prose pb-4 grid gap-4 md:grid-cols-3" role="list" aria-label="Who decides during a final review">
    {lanes.map((lane, index) => (
      <div key={lane.label} role="listitem" className={index === lanes.length - 1 ? featured : box}>
        <span className={cn(eyebrow, "text-accent-blue")}>{lane.label}</span>
        <span className={cn(cardTitle, "mb-1 mt-2")}>{lane.title}</span>
        <span className={cardBody}>{lane.body}</span>
      </div>
    ))}
  </div>
);

/* ---------- Feedback: from a chat correction to an automated check ---------- */

const path = [
  { label: "The first time", title: "Correct it in the chat", body: "It helps now, but it can disappear when the session ends." },
  { label: "The second time", title: "Write it down with the reason", body: "It goes in DESIGN.md or the skill file, where the next session will find it." },
  { label: "If it can be tested", title: "Turn it into a check", body: "A script fails any hard-coded color, so I don't have to look for them." },
];

export const FeedbackPath = () => (
  <div
    className="not-prose pb-4 grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)]"
    role="group"
    aria-label="How a correction becomes permanent"
  >
    {path.map((step, index) => (
      <div key={step.label} className="contents">
        <div className={index === path.length - 1 ? featured : box}>
          <span className={cn(eyebrow, "text-accent-blue")}>{step.label}</span>
          <span className={cn(cardTitle, "mb-1 mt-2")}>{step.title}</span>
          <span className={cardBody}>{step.body}</span>
        </div>
        {index < path.length - 1 && <Flow />}
      </div>
    ))}
  </div>
);
