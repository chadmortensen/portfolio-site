---
name: accessibility-review
description: How to review this portfolio site for accessibility. Use when checking interface changes, images, color, keyboard use or motion against WCAG 2.2 AA.
---

# Accessibility review

The target is WCAG 2.2 AA. `npm run check:a11y` builds the site and scans every public page with
axe-core, in light and dark mode, on desktop and phone. This review covers what that scan can't judge.

## What to check

- **Alt text:** Does it say what the image shows and why it's there? Research boards, diagrams and
  screenshots need the point, not "image of a board". Decorative images need `alt=""`.
- **Names:** Do buttons, links and controls have a name that makes sense out of context and includes
  the words shown on screen?
- **Keyboard:** Can everything clickable be reached and used with Tab, Enter, Space, Escape and arrow
  keys? Is the focus order sensible, and does focus return to the trigger when a menu or dialog closes?
  Sideways-scrolling areas need to be focusable.
- **Focus style:** Is it visible in light and dark mode?
- **Structure:** One `h1`, no skipped heading levels, real lists, tables and buttons.
- **Color:** Is anything shown by color alone? Text needs 4.5:1 (3:1 at 24px, or 18.7px bold), and
  icons and control borders need 3:1. Text over photos and translucent surfaces needs a person to look.
- **Motion:** Does every animation respect `prefers-reduced-motion`, including scrolling started in
  JavaScript? Nothing should move for more than 5 seconds without a way to stop it.
- **Phones:** Touch targets are at least 24px, 44px for main navigation. Nothing is lost at 320px wide.
- **Changing content:** Are updates that matter announced, without announcing every frame?

## Site context

- `docs/accessibility-audit.md` records the October 2026 audit and the choices Chad approved. Don't
  reopen those without a new reason.
- `quality/a11y-known-issues.json` lists problems already known. Don't report them again unless a change
  makes one worse.
- Colors come from `tokens/`. Fix a contrast problem in the token, and check every theme that uses it.

## Report format

Start with one line: how many problems, and whether any should stop publishing. Then, for each one,
most serious first:

- **What's wrong**, in plain language, and who it affects
- **Where:** file and line
- **Fix:** the smallest change that solves it. Say if it changes how the site looks or behaves, because
  Chad approves those first
- **WCAG:** the success criterion

End with what you couldn't check from the code, such as real screen reader output.
