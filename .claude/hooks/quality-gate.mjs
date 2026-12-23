// Claude Code hook (registered in .claude/settings.json). See quality/README.md.
//   Before Claude runs `git commit` or `git push`: stops it while copy or interface changes are unreviewed.
//   When Claude finishes a turn: shows Chad a one-line note about what still needs a final review.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const load = (file) => import(pathToFileURL(path.join(root, "scripts/quality", file)).href);
const input = JSON.parse(fs.readFileSync(0, "utf8"));

const { unreviewed } = await load("copy.mjs");
const { unreviewedUi } = await load("ui-reviews.mjs");
const copy = unreviewed(root).length;
const ui = unreviewedUi(root).length;
if (!copy && !ui) process.exit(0);

const waiting = [
  copy && `${copy} passage(s) of copy for the humanizer`,
  ui && `${ui} interface file(s) for the accessibility agent`,
].filter(Boolean).join(" and ");

if (input.hook_event_name === "PreToolUse") {
  const command = input.tool_input?.command ?? "";
  if (!/\bgit\b[^|;&\n]*\b(commit|push)\b/.test(command)) process.exit(0);
  console.error(`Not reviewed yet: ${waiting}. Use the final-review skill first. Don't record a review that didn't happen.`);
  process.exit(2);
}
console.log(JSON.stringify({ systemMessage: `Before you publish: ${waiting}. Run /final-review when this is ready.` }));
