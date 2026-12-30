import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { usePageMeta } from "@/hooks/use-page-meta";
import { ArrowRight, Download } from "lucide-react";
import { Button, CaseStudyCard, DataTable, Eyebrow, MarkerStroke, SectionHeader, SegmentedControl, SubsectionTitle, TextCard, TextCardGrid } from "@/components/ds";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ScrollRegion } from "@/components/ui/scroll-region";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { SectionLibraryShowcase } from "@/components/case-study/SectionLibraryShowcase";
import { cn } from "@/lib/utils";
import {
  THEMES,
  paletteFamilies,
  radii,
  semanticColors,
  fontFamilies,
  shadowStyles,
  spacing,
  typeStyles,
  type ThemeId,
} from "@/lib/design-tokens";

/**
 * /ds: living documentation for the design system. Colors, type and shadows are
 * read from tokens/*.json, and every component below is the real one the site
 * uses, so this page can't drift from the code.
 */

const NAV = [
  { id: "color", label: "Color" },
  { id: "palette", label: "Palette" },
  { id: "type", label: "Typography" },
  { id: "effects", label: "Shadow, radius, space" },
  { id: "button", label: "Button" },
  { id: "section-header", label: "Section header" },
  { id: "subsection-title", label: "Subsection title" },
  { id: "table", label: "Table" },
  { id: "case-study-card", label: "Case study card" },
  { id: "text-card", label: "Text card" },
  { id: "segmented-control", label: "Segmented control" },
  { id: "marker", label: "Marker stroke" },
  { id: "case-study-sections", label: "Case study sections" },
  { id: "primitives", label: "Primitives" },
];

/** Preview a theme on this page without saving it as the visitor's choice. */
const useThemePreview = () => {
  const [theme, setTheme] = useState<ThemeId>(() =>
    document.documentElement.classList.contains("fireside") ? "fireside" : document.documentElement.classList.contains("dark") ? "dark" : "light",
  );

  useEffect(() => {
    const root = document.documentElement;
    const before = { dark: root.classList.contains("dark"), fireside: root.classList.contains("fireside") };
    return () => {
      root.classList.toggle("dark", before.dark);
      root.classList.toggle("fireside", before.fireside);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme !== "light");
    root.classList.toggle("fireside", theme === "fireside");
  }, [theme]);

  return { theme, setTheme };
};

const DesignSystem = () => {
  const { theme, setTheme } = useThemePreview();

  usePageMeta();

  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen bg-surface-primary text-text-primary">
      <header className="sticky top-0 z-40 border-b border-swiss-light bg-surface-primary">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5">
          <div>
            <Link to="/" className="text-caption text-text-secondary hover:text-accent-blue">
              ← chadmortensen.com
            </Link>
            <h1 className="text-title2 text-text-primary">Design system</h1>
          </div>
          <div role="group" aria-label="Preview theme" className="flex rounded-pill bg-nav-track p-1">
            {THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={theme === t.id}
                onClick={() => setTheme(t.id)}
                className={cn(
                  "rounded-pill px-4 py-1.5 text-sm font-medium transition-colors focus:outline-2 focus:outline-accent-blue focus:outline-offset-2",
                  theme === t.id ? "bg-surface-primary text-text-primary shadow-nav-indicator" : "text-nav-muted hover:text-text-primary",
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-12 lg:grid-cols-[200px_1fr]">
        <nav aria-label="Design system sections" className="hidden lg:block">
          <ul className="sticky top-32 space-y-2 text-sm">
            {NAV.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="text-text-secondary hover:text-accent-blue">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0 space-y-20">
          <p className="max-w-3xl text-body text-text-secondary">
            The tokens and components behind this site. Colors, type and shadows on this page are read straight from{" "}
            <Code>tokens/*.json</Code>, and each component is the one the site renders, imported from{" "}
            <Code>@/components/ds</Code>. Switch the theme above to see every token in Light, Portland Night and Fireside.
          </p>

          <Foundations />
          <Components />

          <div id="case-study-sections" className="scroll-mt-28">
            <SectionLibraryShowcase />
          </div>

          <Primitives />
        </div>
      </div>
    </main>
  );
};

/* ---------- Page building blocks ---------- */

const Code = ({ children }: { children: ReactNode }) => (
  <code className="rounded-sm bg-surface-secondary px-1.5 py-0.5 font-mono text-[0.85em] text-text-primary">{children}</code>
);

const DocSection = ({ id, title, description, children }: { id: string; title: string; description?: ReactNode; children: ReactNode }) => (
  <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-28">
    <h2 id={`${id}-title`} className="text-title2 text-text-primary">
      {title}
    </h2>
    {description && <p className="mt-2 max-w-3xl text-body text-text-secondary">{description}</p>}
    <div className="mt-8">{children}</div>
  </section>
);

/** A live example of a component with the code that renders it. */
const Example = ({ label, code, children, className }: { label?: string; code: string; children: ReactNode; className?: string }) => (
  <figure className="overflow-hidden rounded-lg border border-swiss-light">
    {label && <figcaption className="border-b border-swiss-light px-4 py-2 text-caption text-text-secondary">{label}</figcaption>}
    <div className={cn("bg-surface-primary p-6", className)}>{children}</div>
    <ScrollRegion label="Code example" className="border-t border-swiss-light bg-surface-secondary">
      <pre className="w-max min-w-full px-4 py-3 text-xs leading-relaxed text-text-primary">
        <code>{code}</code>
      </pre>
    </ScrollRegion>
  </figure>
);

const Swatch = ({ cssVar, className }: { cssVar: string; className?: string }) => (
  <span className={cn("block rounded-sm border border-swiss-light", className)} style={{ background: `hsl(var(${cssVar}))` }} />
);

/* ---------- Foundations ---------- */

const Foundations = () => {
  const groups = [...new Set(semanticColors.map((c) => c.group))];
  return (
    <>
      <DocSection
        id="color"
        title="Color"
        description={
          <>
            Use these semantic tokens in components. Each one points at a palette color, and the theme decides which. In CSS write{" "}
            <Code>hsl(var(--text-primary))</Code>; <Code>npm run lint:tokens</Code> flags raw colors.
          </>
        }
      >
        <div className="space-y-10">
          {groups.map((group) => (
            <div key={group}>
              <h3 className="mb-3 text-caption font-medium uppercase tracking-[0.08em] text-text-secondary">{group}</h3>
              <div className="divide-y divide-swiss-light rounded-lg border border-swiss-light">
                {semanticColors
                  .filter((c) => c.group === group)
                  .map((c) => (
                    <div key={c.name} className="grid items-center gap-4 p-3 sm:grid-cols-[56px_minmax(0,1.2fr)_minmax(0,1fr)]">
                      <Swatch cssVar={c.cssVar} className="h-10 w-14" />
                      <div className="min-w-0">
                        <p className="font-mono text-sm text-text-primary">{c.cssVar}</p>
                        {c.description && <p className="text-sm text-text-secondary">{c.description}</p>}
                      </div>
                      <dl className="grid grid-cols-[auto_1fr] gap-x-3 font-mono text-xs text-text-secondary">
                        {THEMES.map((t) => (
                          <div key={t.id} className="contents">
                            <dt>{t.label}</dt>
                            <dd className="truncate">{c.refs[t.id]}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </DocSection>

      <DocSection
        id="palette"
        title="Palette"
        description="The raw colors (primitives), nine families with a full ramp each. A step's number is its lightness, from 0 (black) to 100 (white). Steps with a dot are the ones the semantic tokens use; the others fill out the ramp. Components never use these directly; semantic tokens point at them."
      >
        <div className="space-y-5">
          {paletteFamilies.map(({ family, steps }) => (
            <div key={family} className="grid gap-3 sm:grid-cols-[96px_1fr] sm:items-center">
              <p className="font-mono text-sm text-text-secondary">{family}</p>
              <div className="flex flex-wrap gap-2">
                {steps.map((step) => (
                  <div key={step.name} className="w-12">
                    <Swatch cssVar={step.cssVar} className="h-10" />
                    <p className="mt-1 flex items-center justify-center gap-1 font-mono text-xs text-text-secondary">
                      {!step.generated && <span className="size-1.5 rounded-full bg-accent-blue" aria-hidden="true" />}
                      {step.step}
                      {!step.generated && <span className="sr-only">in use</span>}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </DocSection>

      <DocSection
        id="type"
        title="Typography"
        description={
          <>
            Two families: Young Serif for h1 and h2 headlines, {fontFamilies.find((f) => f.name === "sans")?.family} for everything else. Each style is a class that sets family, size, weight
            and line height together; the larger ones step up at 768px.
          </>
        }
      >
        <div className="mb-12 grid gap-6 md:grid-cols-2">
          {fontFamilies.map((f) => (
            <div key={f.name} className="rounded-xl border border-swiss-light p-6">
              <p className="text-text-primary" style={{ fontFamily: `var(${f.cssVar})`, fontSize: "4rem", lineHeight: 1 }}>
                Aa
              </p>
              <p className="mt-4 text-title text-text-primary" style={{ fontFamily: `var(${f.cssVar})` }}>
                {f.family}
              </p>
              {f.description && <p className="mt-2 text-sm text-text-secondary">{f.description}</p>}
              <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 font-mono text-xs text-text-secondary">
                <dt>CSS</dt>
                <dd className="text-text-primary">{f.cssVar}</dd>
                <dt>Class</dt>
                <dd className="text-text-primary">.{f.className}</dd>
                {f.usedBy.length > 0 && (
                  <>
                    <dt>Styles</dt>
                    <dd className="text-text-primary">{f.usedBy.map((c) => `.${c}`).join(", ")}</dd>
                  </>
                )}
              </dl>
            </div>
          ))}
        </div>
        <div className="divide-y divide-swiss-light border-y border-swiss-light">
          {typeStyles.map((t) => (
            <div key={t.name} className="grid gap-4 py-6 md:grid-cols-[220px_1fr]">
              <div className="space-y-1">
                <p className="font-mono text-sm text-text-primary">.{t.className}</p>
                <p className="font-mono text-xs text-text-secondary">
                  {t.family} · {t.size}
                  {t.sizeFromMd && ` → ${t.sizeFromMd}`} · {t.weight} · {t.lineHeight}
                </p>
                {t.description && <p className="text-sm text-text-secondary">{t.description}</p>}
              </div>
              <p className={cn(t.className, "min-w-0 text-text-primary")}>Design that lowers the temperature</p>
            </div>
          ))}
        </div>
      </DocSection>

      <DocSection id="effects" title="Shadow, radius, space">
        <div className="grid gap-6 md:grid-cols-2">
          {shadowStyles.map((s) => (
            <div key={s.name} className="rounded-lg border border-swiss-light p-6">
              <div className="flex h-24 items-center justify-center rounded-lg bg-surface-secondary">
                <div className="h-12 w-40 rounded-pill bg-surface-primary" style={{ boxShadow: `var(${s.cssVar})` }} />
              </div>
              <p className="mt-4 font-mono text-sm text-text-primary">{s.cssVar}</p>
              {s.description && <p className="text-sm text-text-secondary">{s.description}</p>}
            </div>
          ))}
          <div className="rounded-lg border border-swiss-light p-6">
            <div className="flex h-24 items-center justify-center rounded-lg bg-surface-secondary">
              <span className="btn-shadow h-12 w-40 rounded-pill bg-surface-primary" />
            </div>
            <p className="mt-4 font-mono text-sm text-text-primary">.btn-shadow</p>
            <p className="text-sm text-text-secondary">Filled and outlined buttons. Deepens and lifts 2px on hover.</p>
          </div>
          <div className="rounded-lg border border-swiss-light p-6">
            <div className="space-y-3">
              {radii.map((r) => (
                <div key={r.name} className="flex items-center gap-4">
                  <span className="h-10 w-24 shrink-0 border border-swiss-light bg-surface-secondary" style={{ borderRadius: `var(${r.cssVar})` }} />
                  <dl>
                    <dt className="font-mono text-sm text-text-primary">{r.cssVar}</dt>
                    <dd className="text-sm text-text-secondary">{r.value}{r.description && ` · ${r.description}`}</dd>
                  </dl>
                </div>
              ))}
              {spacing.map((s) => (
                <div key={s.name} className="flex items-center gap-4">
                  <span className="w-24 shrink-0">
                    <span className="block h-3 bg-accent-blue" style={{ width: `var(${s.cssVar})` }} />
                  </span>
                  <dl>
                    <dt className="font-mono text-sm text-text-primary">{s.cssVar}</dt>
                    <dd className="text-sm text-text-secondary">{s.value}</dd>
                  </dl>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm text-text-secondary">Other spacing uses Tailwind's 4px scale.</p>
          </div>
        </div>
      </DocSection>
    </>
  );
};

/* ---------- Components ---------- */

const Components = () => (
  <>
    <DocSection
      id="button"
      title="Button"
      description="The pill button. Pair a filled button with an outlined one for a main and a second action. Use the grey tertiary button (size md) for a quiet supporting action, like View all work in the Work menu. Use size lg in the hero and the default size inside sections."
    >
      <div className="space-y-6">
        <Example
          label="Variants"
          className="flex flex-wrap items-center gap-3"
          code={`<Button>View My Work</Button>
<Button variant="secondary">More About Me</Button>
<Button variant="tertiary" size="md">View all work <ArrowRight /></Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>`}
        >
          <Button>View My Work</Button>
          <Button variant="secondary">More About Me</Button>
          <Button variant="tertiary" size="md">View all work <ArrowRight /></Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
        </Example>
        <Example
          label="Sizes"
          className="flex flex-wrap items-center gap-3"
          code={`<Button size="lg">Large</Button>
<Button size="md">Medium</Button>
<Button>Default</Button>
<Button size="sm">Small</Button>
<Button size="icon" aria-label="Next"><ArrowRight /></Button>`}
        >
          <Button size="lg">Large</Button>
          <Button size="md">Medium</Button>
          <Button>Default</Button>
          <Button size="sm">Small</Button>
          <Button size="icon" aria-label="Next">
            <ArrowRight />
          </Button>
        </Example>
        <Example
          label="As a link, with an icon, disabled"
          className="flex flex-wrap items-center gap-3"
          code={`<Button asChild><Link to="/chad-mapped">Explore the career map</Link></Button>
<Button variant="secondary">Download résumé <Download /></Button>
<Button disabled>Disabled</Button>`}
        >
          <Button asChild>
            <Link to="/chad-mapped">Explore the career map</Link>
          </Button>
          <Button variant="secondary">
            Download résumé <Download />
          </Button>
          <Button disabled>Disabled</Button>
        </Example>
      </div>
    </DocSection>

    <DocSection
      id="section-header"
      title="Section header"
      description="Opens each homepage section: an optional eyebrow, the headline and a short description. width sets how far the description runs; children go underneath."
    >
      <div className="space-y-6">
        <Example
          label="Standard"
          className="grid grid-cols-12"
          code={`<SectionHeader
  className="mb-16"
  title="Value I Bring"
  description="As a product design leader, I wear many hats…"
  width="3xl"
/>`}
        >
          <SectionHeader
            title="Value I Bring"
            description="As a product design leader, I wear many hats and I focus on the work that drives clarity, alignment, and impact across the organization."
            width="3xl"
          />
        </Example>
        <Example
          label="With an eyebrow and actions"
          className="grid grid-cols-12"
          code={`<SectionHeader eyebrow="An experiment · work in progress" title="Stories about the work" description="…">
  <div className="mt-8 flex justify-center gap-3">…</div>
</SectionHeader>`}
        >
          <SectionHeader
            eyebrow="An experiment · work in progress"
            title="Stories about the work"
            description="More than 13 years leading design teams, mapped as the stories behind the work."
          >
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button>Explore the career map</Button>
              <Button variant="secondary">View résumé</Button>
            </div>
          </SectionHeader>
        </Example>
        <Example label="Eyebrow on its own" code={`<Eyebrow>An experiment · work in progress</Eyebrow>`}>
          <Eyebrow>An experiment · work in progress</Eyebrow>
        </Example>
      </div>
    </DocSection>

    <DocSection id="subsection-title" title="Subsection title" description="The light h3 that heads a block inside a section.">
      <Example code={`<SubsectionTitle className="mb-4">Transparency builds trust</SubsectionTitle>`}>
        <SubsectionTitle className="mb-4">Transparency builds trust</SubsectionTitle>
        <p className="max-w-2xl text-body text-text-secondary">
          Body text under a subsection title uses .text-body in the secondary text color.
        </p>
      </Example>
    </DocSection>

    <DocSection
      id="table"
      title="Table"
      description="Case study tables. An outlined card with rounded corners, a cream header band with bold caption-size headings and thin dividers between the header columns. Body rows have horizontal lines only. Pass boldColumns (for example [0]) only when a column labels the rows, and highlightColumns to set one column on a flat, very light blue-grey. The header band stays cream across every column. Cells take text or rich content. Wide tables scroll sideways on phones, or stack when stackOnPhones is set."
    >
      <Example
        code={`<DataTable
  headers={["Goals", "Results"]}
  rows={[
    ["Increase sharing by 20%", <strong>+8% increase</strong>],
    …
  ]}
/>`}
      >
        <DataTable
          headers={["Goals", "Results"]}
          rows={[
            ["Increase quality registry creations", <strong key="a" className="text-text-primary">+28% vs. last year</strong>],
            ["Increase curation by 10%", <strong key="b" className="text-text-primary">+20% increase</strong>],
            ["Increase sharing by 20%", <strong key="c" className="text-text-primary">+8% increase</strong>],
          ]}
        />
      </Example>
      <Example
        code={`<DataTable
  headers={["Role", "An agent can help with", "Still takes a person"]}
  rows={[
    ["Visual designer", "Comparing screenshots", "Taste, and a feel for the brand"],
    …
  ]}
  boldColumns={[0]}
  highlightColumns={[2]}
  stackOnPhones
/>`}
      >
        <DataTable
          headers={["Role", "An agent can help with", "Still takes a person"]}
          rows={[
            ["Content designer", "Checking copy against a style guide", "Knowing what someone needs to hear in a hard moment"],
            ["Visual designer", "Comparing screenshots across screen sizes", "Taste, and a feel for the brand"],
          ]}
          boldColumns={[0]}
          highlightColumns={[2]}
          stackOnPhones
        />
      </Example>
      <p className="mt-4 text-sm text-text-secondary">
        In MDX case studies use <code>{"<CaseStudyTable headers={[…]} rows={[…]} />"}</code>, which renders DataTable.
        The primitives (<code>Table</code>, <code>TableHeader</code>, <code>TableRow</code>, <code>TableHead</code>, <code>TableCell</code>) are
        exported from the ds library too and carry the same style.
      </p>
    </DocSection>

    <DocSection
      id="case-study-card"
      title="Case study card"
      description="A slide in the homepage carousel. It lifts on hover, and the image sits on a paper mat. Leave company empty for work that isn't tied to one employer."
    >
      <Example
        className="flex overflow-x-auto"
        code={`<CaseStudyCard
  route="/work/brightside-product-vision"
  company="Brightside Health"
  title="…"
  summary="…"
  image="/img/…"
/>`}
      >
        <CaseStudyCard
          route="/work/how-i-lead"
          title="How I Lead and Grow High Performing Teams"
          summary="Examples of how I build teams, grow designers and shape product strategy through design leadership."
          image="/img/case-additional-projects.jpg?auto=format&fit=crop&w=800&q=80"
          linkLabel="View Examples"
        />
      </Example>
    </DocSection>

    <DocSection
      id="text-card"
      title="Text card"
      description="A light blue card with a headline and text below, for a set of parallel ideas such as principles, focus areas or lessons. Three to a row for short text, two when the cards hold lists. Quotes keep the cream quote block."
    >
      <Example
        code={`<TextCardGrid>
  <TextCard title="Plan for Reality">Sequenced the work with rough estimates…</TextCard>
  …
</TextCardGrid>`}
      >
        <TextCardGrid>
          <TextCard title="Plan for Reality">
            Sequenced the work with rough estimates to balance ambition with feasibility, so the team stayed focused without overcommitting.
          </TextCard>
          <TextCard title="Lead with Empathy">
            Built on existing research and kept user needs front and center in every decision.
          </TextCard>
          <TextCard title="Make Space to Explore">
            Ideated and iterated quickly in low fidelity before polishing, which kept feedback loops short and inclusive.
          </TextCard>
        </TextCardGrid>
      </Example>
      <p className="mt-4 text-sm text-text-secondary">
        MDX case studies can use both tags directly. Set <code>headingLevel={"{4}"}</code> when the cards sit under an h3, and{" "}
        <code>columns={"{2}"}</code> for longer text.
      </p>
    </DocSection>

    <DocSection
      id="segmented-control"
      title="Segmented control"
      description="Picks one of a few options, like the filter above the homepage carousel. Same track and sliding white thumb as the nav pill. It is a radio group, so arrow keys move the selection."
    >
      <Example
        code={`<SegmentedControl
  label="Show"
  options={[{ value: "all", label: "All" }, …]}
  value={filter}
  onChange={setFilter}
/>`}
      >
        <SegmentedControlDemo />
      </Example>
      <Example label="With arrows, for options that happen in order" code={`<SegmentedControl arrows label="Versions" options={versions} value={version} onChange={setVersion} />`}>
        <SegmentedControlArrowsDemo />
      </Example>
    </DocSection>

    <DocSection
      id="marker"
      title="Marker stroke"
      description="A hand-drawn swipe under big titles. It takes the text color, so set it with a text-* class."
    >
      <Example
        className="flex flex-wrap gap-10"
        code={`<MarkerStroke className="h-3 w-40 text-accent-blue" />`}
      >
        {["text-accent-blue", "text-accent-teal", "text-accent-orange", "text-text-primary"].map((color) => (
          <div key={color}>
            <MarkerStroke className={cn("block h-3 w-40", color)} />
            <p className="mt-2 font-mono text-xs text-text-secondary">{color}</p>
          </div>
        ))}
      </Example>
    </DocSection>
  </>
);

const DEMO_FILTERS = [
  { value: "case-study", label: "Case studies" },
  { value: "article", label: "Articles" },
  { value: "all", label: "All" },
] as const;

const SegmentedControlDemo = () => {
  const [value, setValue] = useState<(typeof DEMO_FILTERS)[number]["value"]>("case-study");
  return <SegmentedControl label="Show" options={DEMO_FILTERS} value={value} onChange={setValue} />;
};

const DEMO_VERSIONS = [
  { value: "sketch", label: "Sketch" },
  { value: "prototype", label: "Prototype" },
  { value: "shipped", label: "Shipped" },
] as const;

const SegmentedControlArrowsDemo = () => {
  const [value, setValue] = useState<(typeof DEMO_VERSIONS)[number]["value"]>("sketch");
  return <SegmentedControl arrows label="Versions" options={DEMO_VERSIONS} value={value} onChange={setValue} />;
};

/* ---------- Primitives ---------- */

const Primitives = () => {
  const [open, setOpen] = useState(false);
  return (
    <DocSection
      id="primitives"
      title="Primitives"
      description="Lower-level pieces from shadcn/ui (Radix underneath), restyled with the tokens. The case study pages and the nav use these."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Example label="Dialog" code={`<Dialog>…<DialogContent>…</DialogContent></Dialog>`}>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button variant="secondary">Open dialog</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Dialog title</DialogTitle>
                <DialogDescription>A short description of what this dialog is for.</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button onClick={() => setOpen(false)}>Done</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </Example>
        <Example label="Tooltip" code={`<Tooltip><TooltipTrigger>…</TooltipTrigger><TooltipContent>…</TooltipContent></Tooltip>`}>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="secondary">Hover me</Button>
            </TooltipTrigger>
            <TooltipContent>A short hint</TooltipContent>
          </Tooltip>
        </Example>
        <Example label="Badge" className="flex flex-wrap gap-2" code={`<Badge>Default</Badge> <Badge variant="secondary">Secondary</Badge> <Badge variant="outline">Outline</Badge>`}>
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
        </Example>
      </div>
    </DocSection>
  );
};

export default DesignSystem;
