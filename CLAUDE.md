# Portfolio site

Chad Mortensen's portfolio: Vite, React, TypeScript, Tailwind 3 and shadcn/Radix.

## Commands

- `npm run dev`: local server
- `npm run build`: production build
- `npm run lint`: token check (`lint:tokens`), then eslint
- `npm run tokens`: rebuild `src/styles/tokens.css` from `tokens/*.json`
- `npm run check:a11y`: build the site and scan it for accessibility problems
- `npm run check:copy`: list copy that changed since its last review

## Quality checks

Read `DESIGN.md` before changing how the site looks or reads. When Chad says work is final or ready to
publish, and before any commit or push, use the `final-review` skill. It runs the
`accessibility-reviewer` and `humanizer-editor` agents. If your session can't load them, read
`.claude/skills/final-review/SKILL.md` and follow it, using the files in `.claude/agents/` as
instructions. Never record a review that didn't happen, and don't use `--no-verify` unless Chad asks.
`quality/README.md` explains what runs when.

## Design system

Styling comes from tokens and the component library. Don't add raw values.

- **Tokens** live in `tokens/` (DTCG JSON): primitives, semantic colors for three themes (light, dark
  "Portland Night", and fireside), and type and shadow styles. Edit the JSON, then run
  `npm run tokens`. Never edit `src/styles/tokens.css` by hand. See `tokens/README.md`.
- **Colors:** use the token classes the site already uses (`text-text-primary`, `text-text-secondary`, `bg-surface-primary`, `bg-surface-secondary`, `border-border-primary`)
  or `hsl(var(--token))` in CSS. Never use Tailwind palette classes (`text-gray-500`) or hex/rgb
  literals: `npm run lint:tokens` fails on them. The palette only has steps of 5 (`color.slate.15`).
- **Type:** use the type classes (`text-display`, `text-headline`, `text-title`, `text-body`,
  `text-caption` and the case-study ones), not `text-[13px]`. Base body text is 17.6px.
- **Components:** import from `@/components/ds` first: Button, Section, SectionHeader, Eyebrow,
  SubsectionTitle, CaseStudyCard, MarkerStroke and DataTable (tables; the `Table*` primitives are
  exported there too). Variants use `cva`. Combine classes with `cn()` from
  `@/lib/utils`. It knows the type classes are font sizes.
- **Docs:** `/ds` (`src/pages/DesignSystem.tsx`) shows every token and component and reads the token
  JSON directly. Add new components there.

## Figma

The [Portfolio Design System](https://www.figma.com/design/wYGC0aiDXKccXIW5X8llkf) library mirrors
the tokens and `ds` components by name. `design-system/figma-map.md` maps each Figma variable, style,
component and property to its code. Read it before you build from a Figma link.

- The code is the source of truth. Change tokens or components in code first, then update the Figma
  library and the map to match.
- Figma Starter plan: there's no Code Connect, one mode per variable collection (each theme is its own
  Semantic collection) and at most 3 pages per file.

## Working in this repo

- Chad usually commits to `main` himself. Do branch work on a branch and say how to review and merge it.
- The Chad Mapped page (`src/components/chad-mapped`) is a standalone app with its own `--cm-*`
  variables built on the shared tokens.
