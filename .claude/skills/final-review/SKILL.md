---
name: final-review
description: Runs the accessibility and humanizer reviews on everything that changed, before it's published. Use when Chad says work is final, ready, or ready to publish, and before any git commit or push.
---

# Final review

1. **Find what changed.** Run `npm run check:copy` and `npm run check:a11y`. The first lists new or
   reworded copy. The second scans the built site and writes `.quality/a11y-report.md`. Also list changed
   interface files with `git status --short` and `git diff --name-only @{upstream}`.
2. **Run the reviewers** with the Agent tool, both at once. Skip one if nothing changed for it.
   - `accessibility-reviewer`: give it the changed interface files.
   - `humanizer-editor`: give it the passages `check:copy` listed, with their files. If the list is cut
     short, also give it the changed files.
3. **Fix the clear accessibility problems**, then run `npm run check:a11y` again. Ask Chad first if a fix
   changes how the site looks or behaves. Don't add to `quality/a11y-known-issues.json` without his OK.
4. **Show Chad the copy suggestions** as now and suggested, and wait. Apply only the ones he approves.
5. **Record the reviews that happened:**
   - `npm run copy:reviewed` once Chad has answered on the copy. Name files after `--` to record only some.
   - `npm run a11y:reviewed` once the accessibility agent has reviewed the final files.
6. **Tell Chad** what was fixed, what's still open, and that `quality/copy-reviews.json` needs to be
   committed with the copy.

Never record a review that didn't happen. If a reviewer can't run, say so and leave it unrecorded.
