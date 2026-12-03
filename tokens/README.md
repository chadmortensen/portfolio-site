# Design tokens

The single source for the site's colors, radius, font and spacing. Files use the
[W3C Design Tokens (DTCG)](https://www.designtokens.org/) format.

| File | Tier | What's in it |
| --- | --- | --- |
| `primitives.json` | Primitives | Raw values with no meaning: the color palette (named by family and lightness, e.g. `color.slate.11`), radius, font family, spacing |
| `semantic/light.json` | Semantic | What each color is for (`text.primary`, `surface.page`, `border.default`, `accent.link`, ...), pointing at primitives |
| `semantic/dark.json` | Semantic | The same tokens for dark mode (Portland Night) |
| `semantic/fireside.json` | Semantic | The same tokens for the parked Fireside dark palette |

Every semantic file must define the same tokens. Component-level tokens (`nav.track`,
`photo.print-paper`, `button.primary-hover`, `sidebar.*`) live in the semantic files
for now, under their own groups.

## Editing

1. Change a value in the JSON.
2. Run `npm run tokens` to regenerate `src/styles/tokens.css`.
3. Commit both.

Never edit `src/styles/tokens.css` by hand.

## Earlier variable names

The site still uses names like `--background`, `--swiss-charcoal` and `--accent-blue`.
Each is listed under `$extensions["site.cssAliases"]` on its semantic token in
`semantic/light.json`, and the build writes it as an alias (for example
`--accent-blue: var(--accent-link)`), so nothing breaks. New code should use the
semantic names. The aliases go away as step 2 of the design system plan cleans up
the code.

The Chad Mapped page's own `--cm-*` variables are not tokens yet.
