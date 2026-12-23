// Runs before every `git push` from this computer (.githooks/pre-push). It checks the commits being
// pushed, not the working folder, so uncommitted edits can't hide a problem or cause one.
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { unreviewedUi } from "./ui-reviews.mjs";

const root = execFileSync("git", ["rev-parse", "--show-toplevel"], { encoding: "utf8" }).trim();
const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8", maxBuffer: 1 << 26 }).trim();
const NONE = /^0+$/;
// Changes to these can alter what visitors see, so the site is built and scanned.
const SITE = /^(src|content|data|tokens|public|quality|scripts)\/|^(index\.html|package(-lock)?\.json|(vite|tailwind|postcss)\.config\.\w+)$/;

// Git sends one line per branch: <local ref> <local commit> <remote ref> <remote commit>.
const pushes = fs.readFileSync(0, "utf8").split("\n").filter(Boolean).map((line) => line.split(" "));
const commits = new Map();
for (const [, local, , remote] of pushes) {
  if (NONE.test(local)) continue; // Deleting a branch.
  let base = remote;
  try {
    if (NONE.test(remote)) base = git("merge-base", local, "origin/main");
    else git("cat-file", "-e", remote);
  } catch {
    base = null; // Nothing to compare with, so check everything.
  }
  const files = base ? git("diff", "--name-only", base, local).split("\n") : ["src/"];
  if (files.some((file) => SITE.test(file))) commits.set(local, true);
}
if (!commits.size) process.exit(0);

let failed = false;
for (const commit of commits.keys()) {
  console.log(`Checking ${commit.slice(0, 7)} before it's pushed. This takes about a minute.`);
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-check-"));
  try {
    const archive = path.join(folder, "site.tar");
    const site = path.join(folder, "site");
    fs.mkdirSync(site);
    git("archive", "--format=tar", "-o", archive, commit);
    execFileSync("tar", ["-xf", archive, "-C", site]);
    if (!fs.existsSync(path.join(site, "scripts/quality/check-copy.mjs"))) {
      console.log("  This commit is from before the quality checks were added. Skipping it.");
      continue;
    }
    fs.symlinkSync(path.join(root, "node_modules"), path.join(site, "node_modules"), "dir");
    const run = (command, args, quiet) => {
      const result = spawnSync(command, args, {
        cwd: site,
        encoding: "utf8",
        env: { ...process.env, QUALITY_REPORT_DIR: path.join(root, ".quality") },
      });
      const passed = result.status === 0;
      if (!quiet || !passed) process.stdout.write(`${result.stdout ?? ""}${result.stderr ?? ""}${result.error ?? ""}`);
      return passed;
    };
    if (!run(process.execPath, ["scripts/check-tokens.mjs"])) failed = true;
    if (!run(process.execPath, ["scripts/quality/check-copy.mjs"])) failed = true;
    if (!run(process.execPath, ["node_modules/vite/bin/vite.js", "build", "--logLevel", "error"], true)) {
      console.log("The site didn't build, so it couldn't be scanned.");
      failed = true;
    } else if (!run(process.execPath, ["scripts/quality/a11y-scan.mjs"])) failed = true;
  } finally {
    fs.rmSync(folder, { recursive: true, force: true });
  }
}

const waiting = unreviewedUi(root);
if (waiting.length) {
  console.log(`Note: the accessibility agent hasn't reviewed ${waiting.length} changed interface file(s). This doesn't block the push.`);
}
if (failed) {
  console.log("\nPush stopped. Nothing was sent to GitHub.");
  console.log("In Claude Code, run /final-review to go through what's above, or push with `git push --no-verify` to skip the checks once.");
  process.exit(1);
}
