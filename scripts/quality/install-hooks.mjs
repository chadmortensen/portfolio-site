// Runs after `npm install` and points Git at .githooks, which turns on the push check.
// Build servers don't push, so they skip it.
import { execFileSync } from "node:child_process";
import fs from "node:fs";

if (!process.env.CI && fs.existsSync(".git")) {
  try {
    execFileSync("git", ["config", "core.hooksPath", ".githooks"]);
  } catch {
    console.warn("Couldn't turn on the push check. Run: git config core.hooksPath .githooks");
  }
}
