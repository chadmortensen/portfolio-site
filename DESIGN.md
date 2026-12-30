# Design guide

> Draft, December 2026. The principles are inferred from choices already made on the site. Chad should
> edit them into his own words.

What this site is trying to be, and how its parts fit together. `CLAUDE.md` has the working rules for code.

## Principles

1. **Show real work.** Use actual screens, boards and artifacts. Generated scenes don't stand in for work.
2. **Lead with the point.** Each page, section and card opens with what matters. Detail follows for
   people who want it.
3. **Keep it calm.** Few colors, generous space, and one clear action at a time. Motion supports the
   content and stops when someone asks for less of it.
4. **Give it some personality.** The Portland weather photos, the night theme and the career map make it
   Chad's. Imagery looks natural, with soft, believable light.
5. **Design for the phone separately.** Simplify or remove what doesn't work on a small screen.
6. **Make it work for everyone.** WCAG 2.2 AA is the minimum in every theme.

## Tokens

Every color, type style, shadow and radius comes from `tokens/`. See `tokens/README.md`.

- **Color:** nine families in steps of 5. Components use semantic tokens such as `text.primary`, never the
  raw palette.
- **Themes:** light, dark ("Portland Night", a blue slate) and Fireside (warm charcoal, kept as an
  alternate). Check any color change in all three.
- **Type:** Young Serif for headlines, Outfit for everything else. Body text is 17.6px.

## Components

Start with `src/components/ds`. The `/ds` page shows each one with its variants, and
`design-system/figma-map.md` maps them to Figma. The code is the source of truth.

| Component | Use it for |
| --- | --- |
| Button | Actions. Default for the main one, tertiary for quiet ones such as "View all" |
| Section, SectionHeader, Eyebrow, SubsectionTitle | Page structure and headings |
| CaseStudyCard | Case studies and articles |
| TextCard, TextCardGrid | A set of parallel ideas, such as principles or lessons. Quotes use the cream quote block instead |
| SegmentedControl | Switching between a few views. Add `arrows` when the options happen in order |
| DataTable | Tables: an outlined card with a cream header band and row lines only. One column can be highlighted in a light blue-grey |
| MarkerStroke | A hand-drawn accent, used sparingly |

## Case studies

- Short paragraphs under clear headlines and subheads. Use bullets only for real lists.
- Keep the card title, Work menu title and page subtitle the same.
- Real screenshots and artifacts, with alt text that explains what they show.

## Video

- A looping video always has a pause button in its top right corner: the Secondary icon button, switching
  between pause and play.
- It starts when it scrolls into view, plays three times and stops. Play starts it again.
- With reduced motion on, it waits for play.
- Use `CaseStudyVideo` (`src/components/case-study/CaseStudyVideo.tsx`), which does all of this.

## Versions of a design

- Show how a design changed with `CaseStudyVersions`: one image at a time, with an arrowed segmented
  control underneath. It plays through once, 8 seconds a version, and stops on the last one. Like video, it
  has a pause button and doesn't autoplay with reduced motion on.

## Voice

- First person, plain and direct, with some dry humor.
- Chad is a hands-on design leader. Copy talks about leading, coaching and building alongside designers.
  It doesn't claim he does the design work of an individual contributor.
- Experience is "13+ years leading design teams".
- Results need a real number or a concrete example. Say so when a result was mixed.
- New copy gets a humanizer edit before it's published.

## Quality checks

`quality/README.md` explains the accessibility scan, the copy review and the push check.
