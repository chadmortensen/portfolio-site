// Checks that all public copy has had its final review. See quality/README.md.
//
//   npm run check:copy                      list copy that is new or reworded since its last review
//   npm run copy:reviewed                   record that copy as reviewed, once Chad has approved it
//   npm run copy:reviewed -- <file> [...]   the same, for certain files only
import fs from "node:fs";
import path from "node:path";
import { LOG, allPassages, readLog, unreviewed } from "./copy.mjs";

const root = process.cwd();
const args = process.argv.slice(2);
const save = (log) => {
  fs.mkdirSync(path.join(root, "quality"), { recursive: true });
  fs.writeFileSync(path.join(root, LOG), `${JSON.stringify(log, null, 2)}\n`);
};

if (args[0] === "--baseline") {
  if (fs.existsSync(path.join(root, LOG))) {
    console.error(`${LOG} already exists. A baseline is only for the first setup.`);
    process.exit(1);
  }
  const ids = [...new Set(allPassages(root).map(({ id }) => id))].sort();
  save({ baseline: ids, reviews: [] });
  console.log(`Recorded ${ids.length} existing passages as the starting point.`);
  process.exit(0);
}

let pending = unreviewed(root);

if (args[0] === "--record") {
  const files = args.slice(1).map((file) => path.relative(root, path.resolve(root, file)).split(path.sep).join("/"));
  if (files.length) pending = pending.filter(({ file }) => files.includes(file));
  if (!pending.length) {
    console.log("No unreviewed copy to record.");
    process.exit(0);
  }
  const log = readLog(root);
  log.reviews.push({
    date: new Date().toISOString().slice(0, 10),
    files: [...new Set(pending.map(({ file }) => file))],
    passages: [...new Set(pending.map(({ id }) => id))],
  });
  save(log);
  console.log(`Recorded ${pending.length} passage(s) as reviewed. Commit ${LOG} with the copy.`);
  process.exit(0);
}

if (pending.length) {
  console.error(`Copy check failed: ${pending.length} passage(s) changed since their last review.`);
  let last = "";
  for (const { file, text } of pending.slice(0, 15)) {
    if (file !== last) console.error(`  ${file}`);
    last = file;
    console.error(`    "${text.length > 110 ? `${text.slice(0, 110)}...` : text}"`);
  }
  if (pending.length > 15) console.error(`  ...and ${pending.length - 15} more`);
  console.error(`Ask Claude for a final review, or run \`npm run copy:reviewed\` if you're happy with it as is, then commit ${LOG}.`);
  process.exit(1);
}
console.log("Copy check passed: all public copy has been reviewed.");
