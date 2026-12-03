# Design tokens

The single source for the site's colors, type, shadows, radius and spacing. Files use the
[W3C Design Tokens (DTCG)](https://www.designtokens.org/) format.

| File | Tier | What's in it |
| --- | --- | --- |
| `primitives.json` | Primitives | Raw values with no meaning: the color palette: nine families (neutral, slate, stone, cream, blue, cyan, teal, orange, red), each a ramp in steps of 5 lightness (5 to 95; neutral runs 0 to 100), e.g. `color.slate.15`. Use only these steps. Steps marked `site.generated` aren't used by any semantic token yet, radius, font family, spacing |
| `semantic/light.json` | Semantic | What each color is for (`text.primary`, `surface.page`, `border.default`, `accent.link`, ...), pointing at primitives |
| `semantic/dark.json` | Semantic | The same tokens for dark mode (Portland Night) |
| `semantic/fireside.json` | Semantic | The same tokens for the Fireside dark palette |
| `styles.json` | Styles | Type styles (`type.body`, `type.display`, ...) and named shadows, the same in every theme |

Every semantic file must define the same tokens. Component-level tokens (`nav.track`,
`photo.print-paper`, `button.primary-hover`) live in the semantic files
for now, under their own groups.

## Editing

1. Change a value in the JSON.
2. Run `npm run tokens` to regenerate `src/styles/tokens.css`.
3. Commit both.

Never edit `src/styles/tokens.css` by hand.

## Using tokens

- Colors: Tailwind classes (`text-text-primary`, `bg-surface-secondary`, `border-on-image/10`) or `hsl(var(--token))` in CSS.
- Shadows: `hsl(var(--shadow-color) / 0.2)` for the color, or a named shadow such as `shadow-nav-pill`.
- Type: the `.text-display`, `.text-headline`, `.text-title`, `.text-body`, `.text-caption` classes read the `--type-*` variables.

`npm run lint` starts with `npm run lint:tokens` (`scripts/check-tokens.mjs`), which fails on
Tailwind palette classes (`text-gray-500`), arbitrary values with raw colors (`text-[#FBF4EA]`)
and raw color literals in CSS or TS. A line can opt out with a `token-ok: <reason>` comment.

## Earlier variable names

The site still uses names like `--background`, `--swiss-charcoal` and `--accent-blue`.
Each is listed under `$extensions["site.cssAliases"]` on its semantic token in
`semantic/light.json`, and the build writes it as an alias (for example
`--accent-blue: var(--accent-link)`), so nothing breaks. New code should use the
semantic names. The aliases go away as step 2 of the design system plan cleans up
the code.

The Chad Mapped page's own `--cm-*` variables are not tokens yet.

## Figma

The same tokens are Figma variables and styles in the
[Portfolio Design System](https://www.figma.com/design/wYGC0aiDXKccXIW5X8llkf) library.
`design-system/figma-map.md` says which Figma part is which token or component. When you add or
rename a token, change it in Figma too.
