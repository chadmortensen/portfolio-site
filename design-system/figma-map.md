# Figma to code map

The Figma library is **Portfolio Design System**:
https://www.figma.com/design/wYGC0aiDXKccXIW5X8llkf

It was built from this repo (`tokens/*.json` and `src/components/ds`), and the names match the code,
so a design read through the Figma MCP translates by name. This file covers the rest: which Figma
part is which component, and how its properties become props. The Starter plan has no Code Connect,
so this file stands in for it.

When code and Figma disagree, the code wins. Change the tokens or the component first, then update Figma
and this file.

## Variables

| Figma | Code | Rule |
| --- | --- | --- |
| Collection **Primitives**, `color/<family>/<step>` | `--color-<family>-<step>` in `tokens/primitives.json` | Hidden from pickers. Use a semantic color instead |
| Collection **Semantic** (Light), `color/<group>/<name>` | `--<group>-<name>` (e.g. `color/text/primary` is `var(--text-primary)`, class `text-text-primary`) | What components use |
| Collections **Semantic (Portland Night)** and **Semantic (Fireside)** | The same names in `tokens/semantic/dark.json` and `fireside.json` | Starter allows one mode per collection, so each theme is its own collection. In code it's one variable that changes with `.dark` / `.dark.fireside` |
| `radius/pill`, `radius/base` | `--radius-pill` (`rounded-pill`), `--radius-base` | |
| `space/18`, `space/22` | `--space-18`, `--space-22` | |
| `font/size/<n>`, `font/weight/*`, `font/family/sans`, `font/family/serif` | `--font-size-<n>`, `--font-weight-*`, `--font-family-sans` (Outfit), `--font-family-serif` (Young Serif) | Font sizes are named for rounded px: `font/size/18` is 17.6px (1.1rem). Young Serif is the headline font (Display, Headline; h1 and h2), Outfit everything else |

Every variable's WEB code syntax holds its CSS variable, so the MCP returns `var(--text-primary)`
rather than a hex value.

Some Tailwind classes use older alias names. They resolve to the same semantic token:

| Class in code | Semantic token in Figma |
| --- | --- |
| `bg-surface-primary`, `text-surface-primary` | `color/surface/page` |
| `bg-surface-secondary` | `color/surface/tint` |
| `border-swiss-light` | `color/border/strong` |
| `text-accent-blue`, `outline-accent-blue` | `color/accent/link` |
| `bg-button-primary-hover` | `color/button/primary-hover` |
| `--swiss-charcoal` (shadows) | `color/ink/shadow` |

The full alias list is under `$extensions["site.cssAliases"]` in `tokens/semantic/light.json`.

## Text styles

Figma shows the desktop size. The code steps down below 768px where noted in each style's description.

| Figma style | Class |
| --- | --- |
| Display | `text-display` (Young Serif) |
| Headline | `text-headline` (Young Serif) |
| Title | `text-title` |
| Title 2 | `text-title2` |
| Subsection title | `text-title font-light` (use `<SubsectionTitle>`) |
| Case study/Title | `text-case-study-title` |
| Case study/Label | `text-case-study-label` |
| Case study/Body | `text-case-study-body` |
| Body | `text-body` |
| Body/Medium | `text-body font-medium` |
| Nav | `text-nav` |
| Caption | `text-caption` |
| Eyebrow | `text-caption font-medium uppercase tracking-[0.08em]` (use `<Eyebrow>`) |
| Button/Label | `text-sm font-medium` (set by `<Button>`) |

## Effect styles

| Figma style | Code |
| --- | --- |
| Shadow/Button, Shadow/Button hover | `.btn-shadow` (set by `<Button>` for default and secondary) |
| Shadow/Card, Shadow/Card hover | `.case-study-slide` (set by `<CaseStudyCard>`) |
| Shadow/Nav pill | `shadow-nav-pill` / `var(--shadow-nav-pill)` |
| Shadow/Nav indicator | `shadow-nav-indicator` / `var(--shadow-nav-indicator)` |

## Components

All are imported from `@/components/ds`. A Figma property called State shows hover for reference:
in code it is CSS hover, never a prop.

### Button
Figma: [Button](https://www.figma.com/design/wYGC0aiDXKccXIW5X8llkf?node-id=2-365). Code: `src/components/ui/button.tsx`

| Figma | Prop |
| --- | --- |
| Variant = Default / Secondary / Ghost / Link | `variant="default"` / `"secondary"` / `"ghost"` / `"link"` |
| (not in Figma yet) Tertiary | `variant="tertiary" size="md"`: carousel-arrow grey, 44px, no shadow |
| Size = Default / Small / Large | `size="default"` / `"sm"` / `"lg"` (plus `"md"`, 44px, not in Figma yet) |
| Label text | children |
| State = Hover | none (CSS hover) |

`size="icon"` isn't drawn in Figma. For a link styled as a button, use `asChild` around a `<Link>`.

```tsx
<Button size="lg">View My Work</Button>
<Button variant="secondary" size="lg" asChild><Link to="/about">More About Me</Link></Button>
```

### Section header
Figma: [Section header](https://www.figma.com/design/wYGC0aiDXKccXIW5X8llkf?node-id=3-389). Code: `src/components/ds/SectionHeader.tsx`

| Figma | Prop |
| --- | --- |
| Title | `title` |
| Description | `description` |
| Show description = off | leave `description` out |
| Show eyebrow, Eyebrow text | `eyebrow` (leave out to hide) |
| Width = 2xl / 3xl / 4xl | `width="2xl"` / `"3xl"` / `"4xl"` (default `3xl`) |

Space below the header isn't in the component. Pass it as `className` (for example `mb-16`), and
give the section's `aria-labelledby` a `titleId`.

### Eyebrow
Figma: [Eyebrow](https://www.figma.com/design/wYGC0aiDXKccXIW5X8llkf?node-id=3-367). Code: `<Eyebrow>` in `src/components/ds/SectionHeader.tsx`. Text is children.

### Subsection title
Figma: [Subsection title](https://www.figma.com/design/wYGC0aiDXKccXIW5X8llkf?node-id=3-369). Code: `src/components/ds/SubsectionTitle.tsx`. Text is children.

### Case study card
Figma: [Case study card](https://www.figma.com/design/wYGC0aiDXKccXIW5X8llkf?node-id=4-29). Code: `src/components/ds/CaseStudyCard.tsx`

| Figma | Prop |
| --- | --- |
| Company | `company` |
| Show company = off | `company=""` (aria labels then say "Leadership") |
| Title | `title` |
| Summary | `summary` |
| Link label | `linkLabel` (default "View Case Study") |
| Image fill | `image` (a path under `public/img`) |
| State = Hover | none (CSS hover) |
| (not in Figma) | `route`, required; `position` for carousel slides |

### Text card
Figma: not built yet (code only). Code: `<TextCard>` and `<TextCardGrid>` in `src/components/ds/TextCard.tsx`

| Part | Code |
| --- | --- |
| Card | `bg-surface-accent`, corners `rounded-xl` (12px), 24px padding, no border or shadow |
| Title | `title`: `text-xl font-medium text-text-primary`; `headingLevel={4}` under an h3 (default 3) |
| Text | children: `text-case-study-body text-text-secondary`, paragraphs or a short list |
| Grid | `columns={3}` (default) or `{2}` on desktop, two on tablets, one on phones, 16px gap |

### Table
Figma: not built yet (code only). Code: `<DataTable>` in `src/components/ds/DataTable.tsx`; the style lives in the primitives in `src/components/ui/table.tsx`.

| Part | Code |
| --- | --- |
| Outline | the whole table is a card: 1px `color/border/emphasis` border, corners `rounded-2xl` (16px), `bg-surface-primary` |
| Header bar | `bg-surface-secondary` (`color/surface/tint`, cream) band across the top, 1px `color/border/emphasis` line under it, `text-caption font-semibold text-text-primary` (14px), 24px side and 10px vertical padding |
| Header column divider | 1px inset line, `color/border/strong` (`bg-surface-tertiary`), 10px from top and bottom; not on the first column |
| Bold column | optional, `boldColumns={[i]}`: `font-semibold text-text-primary` (e.g. a row label column) |
| Highlighted column | optional, `highlightColumns={[i]}`: flat `bg-nav-track/60` with `text-text-primary` on the body cells; the header stays cream |
| Phones | scrolls sideways, or with `stackOnPhones` each row stacks below 768px and repeats the column headings in its cells |
| Body cells | 24px side and 14px vertical padding |
| Body row divider | 1px bottom line, `color/border/emphasis`; none on the last row; no vertical lines |
| Props | `headers`, `rows` (arrays of cells), optional `boldColumns`, `highlightColumns` and `stackOnPhones`, optional `title` (a Subsection title above) |

### Marker stroke
Figma: [Marker stroke](https://www.figma.com/design/wYGC0aiDXKccXIW5X8llkf?node-id=4-36). Code: `src/components/ui/marker.tsx`

| Figma | Code |
| --- | --- |
| Color = Ink | no class: it takes the surrounding text color, usually `text-text-primary` |
| Color = Accent | `className="text-accent-blue"` |
| Width and height of the instance | size classes, e.g. `h-[0.4rem] w-[22rem]` (hero) or `h-[0.3rem] w-56` (case study sections) |

The code adds a rough-edge filter that Figma can't reproduce, so the Figma edges are smooth.

### Section
`<Section>` (`tone`, `spacing`) has no Figma component. A frame filled with `color/surface/page`
(`tone="page"`) or `color/surface/tint` (`tone="subtle"`, class `bg-surface-secondary`) with 96px vertical padding (64px when
`spacing="compact"` on mobile) maps to it.

## Keeping this in step

- New or renamed token: run `npm run tokens`, then add or rename the Figma variable with the same name and its code syntax.
- New component in `src/components/ds`: build it in Figma with the same name, then add a section here.
- Figma-only part with no component yet: build it in code first, or list it here as "Figma only".
