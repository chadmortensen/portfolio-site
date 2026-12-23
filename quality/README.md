# Quality checks

Two reviews happen before work is published: accessibility, and a final copy edit with the humanizer.

## How to use it

Say "final review" or run `/final-review` in Claude Code when something is ready. Claude runs both
reviewers, fixes clear accessibility problems and shows you the copy suggestions. Then push as usual.

The push check turns on when you run `npm install`. It needs Google Chrome or Edge.

## What runs when

| When | What happens | Can it be missed? |
| --- | --- | --- |
| You push from this computer, in any app | Checks colors and copy reviews, builds the site and scans it. A failure stops the push | Only with `git push --no-verify` |
| Claude Code runs `git commit` or `git push` | It's stopped while copy or interface changes are unreviewed | Rarely. It reads the command, so an unusual one could get past |
| Claude Code finishes a turn | You see a note about what still needs review | It's only a note |
| Someone says the work is final | Claude runs `/final-review` | Yes, it depends on Claude following instructions |

The push check only covers this computer. Merging a pull request on GitHub doesn't run it.

## What the checks prove

- **Accessibility scan:** no new problems that software can detect. It can't judge whether alt text is
  good or a menu makes sense, which is why there's also a review agent. A push without the agent's review
  shows a note but isn't stopped.
- **Copy review:** someone recorded a review of every new or reworded passage. It doesn't prove the
  writing is good. Passages shorter than four words aren't tracked.

## Commands

| Command | What it does |
| --- | --- |
| `npm run check:a11y` | Builds and scans the site. Report in `.quality/a11y-report.md` |
| `npm run check:copy` | Lists copy that changed since its last review |
| `npm run copy:reviewed` | Records that copy as reviewed. Use it yourself when you're happy with your own words |
| `npm run a11y:reviewed` | Records that the accessibility agent reviewed the current changes |

## Files

- `quality/a11y-known-issues.json`: problems that existed when the scan was added. They don't stop a push,
  but they can't spread. Delete an entry when it's fixed.
- `quality/copy-reviews.json`: which passages have been reviewed. `baseline` is the copy that was already
  on the site on December 23, 2026. It was not reviewed. Commit this file with your copy.
- `.claude/agents/`: the two reviewers. Both can read files but not change them.
- `.claude/skills/`: how each reviewer works, plus the final review steps. `humanizer` is a copy of the
  skill on Chad's Claude account, so update both when it changes.
