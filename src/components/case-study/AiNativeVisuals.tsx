/**
 * Diagrams for the "Designers to Builders" case study. Built in HTML from theme tokens so they
 * read in light and dark mode and reflow on phones. Use divs and spans only: the case study prose
 * styles override p and li even inside not-prose.
 */
import { ArrowDown, ArrowRight, ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

const box = "rounded-xl border border-emphasis bg-surface-primary p-4";
const featured = "rounded-xl border-2 border-accent-blue bg-surface-secondary p-4";

/** Down arrow between stacked steps. */
const Down = () => (
  <span aria-hidden="true" className="flex justify-center py-1.5 text-text-secondary">
    <ArrowDown size={18} />
  </span>
);

/** Arrow that points right on wide screens and down on phones. */
const Flow = () => (
  <span aria-hidden="true" className="flex items-center justify-center py-1.5 text-text-secondary lg:px-1 lg:py-0">
    <ArrowDown size={18} className="lg:hidden" />
    <ArrowRight size={18} className="hidden lg:block" />
  </span>
);

/* ---------- The design process: five stages, one loop ---------- */

const stagesOfDesign = [
  { name: "Empathize", body: "Research and observe users to understand their needs, feelings and behaviors." },
  { name: "Define", body: "Analyze the findings and state the core problem from the user's point of view." },
  { name: "Ideate", body: "Brainstorm a wide range of ideas and challenge assumptions." },
  { name: "Prototype", body: "Build simple, low-cost versions of the ideas to explore solutions." },
  { name: "Test", body: "Try the prototypes with real users, gather feedback, and refine the work." },
];

const loopLabel = "Testing sends the work back to earlier stages";

const productFlow = [
  { name: "Problem or idea" },
  { name: "Design", featured: true },
  { name: "Handoff" },
  { name: "Build" },
  { name: "Ship" },
];

const fiveCols =
  "grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)]";

/** The five design stages with the loop from Test back to Define. */
const StagesLoop = () => (
  <div>
    <div className={fiveCols}>
      {stagesOfDesign.map((stage, index) => (
        <div key={stage.name} className="contents">
          <div className={box}>
            <span className="mb-1 block text-body !font-medium text-text-primary">{stage.name}</span>
            <span className="block text-caption leading-relaxed text-text-secondary">{stage.body}</span>
          </div>
          {index < stagesOfDesign.length - 1 && <Flow />}
        </div>
      ))}
      {/* The feedback loop from Test back to Define, drawn under the row on wide screens. */}
      <div className="hidden lg:col-start-3 lg:block" aria-hidden="true">
        <div className="relative ml-[50%] h-8 border-b border-l border-emphasis">
          <ArrowUp size={16} className="absolute -left-2 -top-2 bg-surface-accent text-text-secondary" />
        </div>
      </div>
      {[4, 5, 6, 7, 8].map((col) => (
        <div key={col} className="hidden h-8 border-b border-emphasis lg:block" aria-hidden="true" />
      ))}
      <div className="hidden lg:block" aria-hidden="true">
        <div className="mr-[50%] h-8 border-b border-r border-emphasis" />
      </div>
      <span className="hidden pt-2 text-center text-caption text-text-secondary lg:col-start-3 lg:col-end-10 lg:block">
        {loopLabel}
      </span>
    </div>
    <span className="mt-3 flex items-center gap-2 text-caption text-text-secondary lg:hidden">
      <ArrowUp size={16} aria-hidden="true" />
      {loopLabel}
    </span>
  </div>
);

export const DesignProcessLoop = () => (
  <div
    className="not-prose"
    role="figure"
    aria-label={`How a product change moves: ${productFlow.map((s) => s.name).join(", ")}. Inside Design, product, design and engineering work through ${stagesOfDesign.map((s) => s.name).join(", ")}. ${loopLabel}.`}
  >
    <div className={fiveCols}>
      {productFlow.map((stage, index) => (
        <div key={stage.name} className="contents">
          <div className={stage.featured ? featured : box}>
            <span className={cn("block text-body !font-medium", stage.featured ? "text-accent-blue" : "text-text-primary")}>
              {stage.name}
            </span>
          </div>
          {index < productFlow.length - 1 && <Flow />}
        </div>
      ))}
      {/* Dashed connector from the Design step down into the panel below. */}
      <div className="hidden lg:col-start-3 lg:block" aria-hidden="true">
        <div className="ml-[50%] h-8 border-l-2 border-dashed border-accent-blue" />
      </div>
    </div>
    <div className="mt-6 rounded-2xl border-2 border-dashed border-accent-blue bg-surface-accent p-5 lg:mt-0">
      <span className="block text-caption font-medium uppercase tracking-wider text-accent-blue">Inside Design</span>
      <span className="mb-4 mt-1 block text-body !font-medium text-text-primary">
        Product, design and engineering work through it together
      </span>
      <StagesLoop />
    </div>
  </div>
);

/* ---------- The Challenge: before vs. with this plan ---------- */

const today = [
  "Design in Figma",
  "Hand off static files to engineering",
  "Engineers rebuild the UI by hand",
  "Designers review what engineering built",
  "Ship",
];

const target = [
  "Design in Figma with the connected design system",
  "Prototype in real code, on-system from the start",
  "Engineers review and ship",
];

const step = "flex items-center rounded-xl border border-emphasis bg-surface-primary p-4 text-body text-text-primary";

const ProcessColumn = ({ label, steps, summary, better }: { label: string; steps: string[]; summary: string; better?: boolean }) => (
  <div
    role="group"
    aria-label={`${label}: ${summary}`}
    className={cn("rounded-2xl p-5", better ? "border-2 border-accent-blue bg-surface-secondary" : "border border-dashed border-emphasis")}
  >
    <span className={cn("block text-caption font-medium uppercase tracking-wider", better ? "text-accent-blue" : "text-text-secondary")}>
      {label}
    </span>
    <span className="mb-4 mt-1 block text-body !font-medium text-text-primary">{summary}</span>
    {steps.map((text, index) => (
      <div key={text}>
        <span className={step}>{text}</span>
        {index < steps.length - 1 && <Down />}
      </div>
    ))}
  </div>
);

export const ProcessComparison = () => (
  <div className="not-prose grid gap-6 md:grid-cols-2 md:items-start" role="figure" aria-label="The process before, next to the process with this plan">
    <ProcessColumn label="Before" summary="5 steps, with a rebuild and a review loop" steps={today} />
    <ProcessColumn label="With this plan" summary="3 steps, no rebuild" steps={target} better />
  </div>
);

/* ---------- Principles grid ---------- */

const principles = [
  {
    title: "Design fundamentals are the foundation",
    body: "Human-centered research, problem framing and critique stay at the core. AI is layered on top of that process to speed up the work. IDEO put it plainly: AI is “far too important to leave just to the technologists.”",
  },
  { title: "Change the workflow before the tooling", body: "We decide where AI improves the work, then pick tools." },
  {
    title: "The design system is the bridge",
    body: "If AI can read our components, tokens and rules, what it produces is on-system. If it can't, we get fast, inconsistent output.",
  },
  { title: "Earn trust with evidence, not mandates", body: "Each change is tried by volunteers, measured, and only then spread." },
  {
    title: "Measure outcomes, not usage",
    body: "What counts is faster, better work reaching users. License and prompt counts say little.",
  },
  {
    title: "Tools change; the approach doesn't",
    body: "I name example tools throughout, but any of them can be swapped without changing the plan.",
  },
];

export const PrinciplesGrid = () => (
  <div className="not-prose grid gap-4 md:grid-cols-2 lg:grid-cols-3" role="list" aria-label="Six principles">
    {principles.map((p) => (
      <div key={p.title} role="listitem" className="rounded-xl bg-surface-accent p-6">
        <span className="mb-2 block text-body !font-medium text-text-primary">{p.title}</span>
        <span className="block text-body text-text-secondary">{p.body}</span>
      </div>
    ))}
  </div>
);

/* ---------- Design system to code ---------- */

const inputs = [
  {
    action: "Close the mapping gap",
    body: "Map every Figma component to its coded counterpart (for example with Figma Code Connect), and log the gaps as design-system backlog.",
  },
  {
    action: "Write the rules down for machines",
    body: "One guidelines file covering components, tokens, layout, content and accessibility rules, with the most important rules at the top.",
  },
  {
    action: "Give AI tools direct access",
    body: "Expose the system through an MCP server so AI coding tools can look up the right component instead of guessing. Carrefour's design system serves 16 tools and 5 system prompts this way; Gusto built a design-system MCP plus a prototyping sandbox.",
  },
  {
    action: "Provide starting templates",
    body: "A small set of templates with real components, data and navigation, so prototypes start on-system.",
  },
];

const Card = ({ title, body }: { title: string; body: string }) => (
  <div className={cn(box, "p-5")}>
    <span className="mb-2 block text-body !font-medium text-accent-blue">{title}</span>
    <span className="block text-caption leading-relaxed text-text-secondary">{body}</span>
  </div>
);

export const SystemToCodeDiagram = () => (
  <div
    className="not-prose"
    role="figure"
    aria-label="Figma components, a guidelines file, a design-system MCP server and starting templates feed AI coding tools, which produce on-system UI code that engineers review."
  >
    <div className="rounded-2xl border border-dashed border-emphasis p-4 md:p-5">
      <span className="mb-4 block text-caption font-medium uppercase tracking-wider text-text-secondary">
        Design system, connected
      </span>
      <div className="grid gap-3 md:grid-cols-2">
        {inputs.map((i) => (
          <Card key={i.action} title={i.action} body={i.body} />
        ))}
      </div>
      <div className="mt-4 border-t border-emphasis pt-4">
        <span className="mb-1 block text-body !font-medium text-accent-blue">Reframe the design system team</span>
        <span className="block text-caption leading-relaxed text-text-secondary">
          Their job widens from maintaining a library to enabling builders, with one named owner accountable for
          connecting the system to code. Gusto renamed its design systems team &ldquo;Builder Enablement.&rdquo;
        </span>
      </div>
    </div>
    <div className="grid items-stretch gap-0 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)]">
      {/* The arrow from the design system lands on the first step of the flow. */}
      <div className="lg:col-start-1">
        <Down />
      </div>
      <div className="hidden lg:col-span-4 lg:block" aria-hidden="true" />
      <Card title="AI coding tools" body="For example Claude Code or Cursor, guided by the designer, read the connected system instead of guessing." />
      <Flow />
      <Card title="On-system UI code" body="Prototypes and UI changes that use the team's real components and tokens." />
      <Flow />
      <Card
        title="Engineering review"
        body="A realistic bar: Atlassian reports about 70% design-system accuracy in one pass from screenshot to prototype, improving with iteration. So designers still review, and engineers still review the code."
      />
    </div>
  </div>
);

/* ---------- Measuring Value: four-stage ladder ---------- */

const stages = [
  { name: "Exploring", metric: "Designers using AI weekly in their real work" },
  { name: "Optimizing", metric: "Handoff time and time spent on project work" },
  { name: "Enhancing", metric: "Rework after handoff and share of UI on the design system" },
  { name: "Transforming", metric: "Time from idea to shipped change; designer pull requests merged" },
];

// Each stage sits one step higher than the last on wide screens.
const lift = ["lg:mt-36", "lg:mt-24", "lg:mt-12", "lg:mt-0"];

export const MetricsLadder = () => (
  <div
    className="not-prose grid gap-3 lg:grid-cols-4 lg:items-start"
    role="figure"
    aria-label="Four stages, adapted from Atlassian: Exploring, Optimizing, Enhancing and Transforming, each with the metric it tracks."
  >
    {stages.map((s, index) => (
      <div key={s.name} className={cn(index === stages.length - 1 ? featured : box, lift[index], "p-5")}>
        <span className="block text-caption text-text-secondary">Stage {index + 1}</span>
        <span className="mb-2 block text-body !font-medium text-text-primary">{s.name}</span>
        <span className="block text-caption text-text-secondary">{s.metric}</span>
      </div>
    ))}
  </div>
);

/* ---------- Building Trust: an example week of practice ---------- */

const week = [
  { day: "Mon", name: "Practice block", body: "Protected time to try a new workflow on real work." },
  { day: "Tue", name: "Office hours", body: "Champions answer questions and help people get unstuck." },
  { day: "Wed", name: "Pairing", body: "Work through code and reviews with an engineering buddy." },
  { day: "Thu", name: "Playbook update", body: "Add what worked to the shared prompts and patterns." },
  { day: "Fri", name: "Show and tell", body: "Share what worked, and what didn't." },
];

export const WeeklyRhythm = () => (
  <div className="not-prose" role="figure" aria-label={`An example week of practice: ${week.map((d) => `${d.day}, ${d.name}`).join("; ")}.`}>
    <div className="grid gap-3 md:grid-cols-5">
      {week.map((d) => (
        <div key={d.day} className={box}>
          <span className="block text-caption font-medium uppercase tracking-wider text-accent-blue">{d.day}</span>
          <span className="mb-1 mt-2 block text-body !font-medium text-text-primary">{d.name}</span>
          <span className="block text-caption leading-relaxed text-text-secondary">{d.body}</span>
        </div>
      ))}
    </div>
    <span className="mt-3 block text-caption text-text-secondary">An example week. Each team picks its own days.</span>
  </div>
);
