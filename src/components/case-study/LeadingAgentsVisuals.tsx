/**
 * Diagrams for the "Leading Teams and AI" article. Built in HTML from theme tokens so they
 * read in light and dark mode and reflow on phones. Use divs and spans only: the case study prose
 * styles override p and li even inside not-prose.
 */
import { ArrowDown, ArrowRight, Check } from "lucide-react";
import { DataTable } from "@/components/ds";
import { cn } from "@/lib/utils";
import { CaseStudyVersions } from "./CaseStudyVersions";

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

/* ---------- Tradeoffs: what adding an agent gives you and what it costs ---------- */

const gains = [
  { name: "A clear head", body: "Each agent starts with only what its job needs, instead of hours of earlier conversation." },
  { name: "A second opinion", body: "A reviewer that didn't do the work has no earlier choices to defend." },
  { name: "Firm limits", body: "You can let one agent edit files and keep another to reading them." },
  { name: "Work side by side", body: "Separate tasks can run at the same time." },
];

const costs = [
  { name: "More usage", body: "Every agent has to read the background before it can help." },
  { name: "Lost context", body: "An agent only knows what it's handed, and details can drop out along the way." },
  { name: "More coordination", body: "Someone has to hand out the work and bring the results together." },
  { name: "More to look after", body: "Each agent has its own instructions to keep up to date." },
];

export const AgentTradeoffs = () => (
  <div className="not-prose pb-4 grid gap-6 md:grid-cols-2">
    {[
      { label: "What adding an agent gives you", items: gains, panel: "border-2 border-accent-blue bg-surface-secondary", tone: "text-accent-blue" },
      { label: "What it costs", items: costs, panel: "border border-dashed border-emphasis", tone: "text-text-secondary" },
    ].map((side) => (
      <div key={side.label} role="group" aria-label={side.label} className={cn("rounded-2xl p-5", side.panel)}>
        <span className={cn(eyebrow, "mb-4", side.tone)}>{side.label}</span>
        <div className="grid gap-3">
          {side.items.map((item) => (
            <div key={item.name} className="rounded-xl border border-emphasis bg-surface-primary px-5 py-3">
              <span className={cardTitle}>{item.name}</span>
              <span className={cardBody}>{item.body}</span>
            </div>
          ))}
        </div>
      </div>
    ))}
  </div>
);

/* ---------- Team design: what an agent can help with in each role, and what takes a person ---------- */

const roles = [
  { name: "UX researcher", agent: "Sorting notes and pulling out themes", person: "Sitting with people and noticing what they don't say" },
  { name: "Product designer", agent: "Turning a brief into a rough prototype", person: "Creative ideation, and deciding which problem is worth solving" },
  { name: "Content designer", agent: "Checking copy against a style guide", person: "Knowing what someone needs to hear in a hard moment" },
  { name: "Design systems designer", agent: "Flagging one-off colors and components", person: "Getting teams to agree on a shared way of working" },
  { name: "Visual designer", agent: "Comparing screenshots across screen sizes", person: "Taste, and a feel for the brand" },
  { name: "Accessibility specialist", agent: "Finding likely problems in the code", person: "Testing with disabled people and learning from them" },
];

export const TeamAndAgents = () => (
  <DataTable
    className="not-prose pb-4"
    headers={["On a design team", "An agent can help with", "Still takes a person"]}
    rows={roles.map((role) => [role.name, role.agent, role.person])}
    boldColumns={[0]}
    highlightColumns={[2]}
    stackOnPhones
  />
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
    <div role="group" aria-label="A brief AI can check itself against" className="rounded-2xl border-2 border-accent-blue bg-surface-secondary p-5">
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

/* ---------- Outcomes: the career map's versions, as shown in the Chad, mapped case study ---------- */

const careerMapVersions = [
  { name: "Radial", src: "/img/chad-mapped/career-1-radial.png", alt: "The first Career view: a circle labeled Chad, with roles and story titles fanning out around it at every angle.", caption: "Titles run in every direction, with no clear place to start." },
  { name: "Timeline", src: "/img/chad-mapped/career-2-timeline.png", alt: "The second Career view: a horizontal timeline that starts with Visitalk, Succeed and Vegas.com, with stories branching above and below.", caption: "It reads left to right, but opens on my oldest role." },
  { name: "Shipped", src: "/img/chad-mapped/career-3-shipped.png", alt: "The shipped Career view: the timeline starts with Brightside Health, and its line stretches to fit the stories that branch from it.", caption: "My most recent role comes first, with room for every story." },
];

export const CareerMapVersions = () => <CaseStudyVersions label="Versions of the Career view" versions={careerMapVersions} />;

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
      <span className={cardBody}>The assistant picks up from decisions we&rsquo;ve already made.</span>
    </div>
  </div>
);

/* ---------- Trust: what the agent decides and what comes to me ---------- */

const lanes = [
  { label: "The assistant decides", title: "Clear accessibility fixes", body: "A missing label, for example. It fixes the problem and tells me." },
  { label: "The assistant asks first", title: "Anything visitors would notice", body: "Fixes that change how the site looks or behaves." },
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
