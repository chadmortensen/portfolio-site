// Tracks which interface files the accessibility agent has reviewed on this computer.
//
//   npm run a11y:reviewed    record the current interface changes as reviewed by the agent
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const RECORD = ".quality/a11y-reviewed.json";
const UI = /^(src\/.*\.(tsx|css)|tokens\/.*\.json|content\/.*\.mdx|index\.html|tailwind\.config\.ts)$/;

const git = (root, ...args) =>
  execFileSync("git", args, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], maxBuffer: 1 << 26 });

/** Files that differ from what's on GitHub: unpushed commits, uncommitted edits and new files. */
const changedFiles = (root) => {
  let base = "HEAD";
  for (const ref of ["@{upstream}", "origin/main"]) {
    try {
      base = git(root, "merge-base", "HEAD", ref).trim();
      break;
    } catch {
      // This ref doesn't exist here. Try the next one.
    }
  }
  const tracked = git(root, "diff", "--name-only", "-z", "--diff-filter=d", base);
  const added = git(root, "ls-files", "--others", "--exclude-standard", "-z");
  return [...new Set(`${tracked}\0${added}`.split("\0").filter(Boolean))];
};

const hash = (root, file) => createHash("sha256").update(fs.readFileSync(path.join(root, file))).digest("hex");
const readRecord = (root) => {
  try {
    return JSON.parse(fs.readFileSync(path.join(root, RECORD), "utf8"));
  } catch {
    return {};
  }
};

/** Interface files changed since the accessibility agent last looked at them. */
export const unreviewedUi = (root) => {
  const record = readRecord(root);
  return changedFiles(root).filter((file) => UI.test(file) && record[file] !== hash(root, file));
};

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const root = process.cwd();
  const files = unreviewedUi(root);
  const record = { ...readRecord(root), ...Object.fromEntries(files.map((file) => [file, hash(root, file)])) };
  fs.mkdirSync(path.join(root, ".quality"), { recursive: true });
  fs.writeFileSync(path.join(root, RECORD), `${JSON.stringify(record, null, 2)}\n`);
  console.log(files.length ? `Recorded ${files.length} interface file(s) as reviewed.` : "No unreviewed interface changes.");
}
