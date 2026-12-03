// Flags colors that bypass the design tokens. Run with `npm run lint:tokens`
// (also part of `npm run lint`).
//
// It catches three things in src/:
//   1. Tailwind palette classes such as text-gray-500, bg-white or border-black/10.
//      Use a token class instead: text-text-secondary, bg-surface-primary, border-on-image/10.
//   2. Arbitrary values with a raw color, such as text-[#FBF4EA] or shadow-[0_1px_2px_rgba(0,0,0,0.1)].
//      Add a token (tokens/*.json) and a named class in tailwind.config.ts.
//   3. Raw color literals (#hex, rgb(), hsl() with numbers) in CSS and TS files.
//      Use hsl(var(--token)) instead; shadows use hsl(var(--shadow-color) / 0.2).
//
// To allow one line on purpose, add a comment containing "token-ok" and the reason.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// Files that are allowed to hold raw colors, and why.
const ALLOWED_FILES = {
  "src/styles/tokens.css": "generated from the tokens",
  "src/pages/CaseStudy4Editor.tsx": "local-only editor, not part of the public site",
  "src/pages/ChadMappedEditor.tsx": "local-only editor, not part of the public site",
  "src/components/chad-mapped/map3d.config.ts": "Chad Mapped 3D scene colors, kept local to that app",
  "src/components/HolidaySnow.tsx": "canvas drawing of white snow",
};

const PALETTE = "white|black|gray|slate|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose";
const UTIL = "text|bg|border|border-[trblxy]|ring|ring-offset|fill|stroke|from|via|to|outline|divide|shadow|decoration|placeholder|caret|accent";
const RULES = [
  {
    name: "Tailwind palette class",
    re: new RegExp(`(?<![\\w-])(?:[\\w-]+:)*(?:${UTIL})-(?:${PALETTE})(?:-\\d{2,3})?(?:\\/\\d+)?(?![\\w-])`, "g"),
    files: /\.(tsx|ts|mdx)$/,
  },
  {
    name: "arbitrary value with a raw color",
    re: /(?<![\w-])[\w:-]+-\[[^\]\s"'`]*(?:#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(\d)[^\]\s"'`]*\]/g,
    files: /\.(tsx|ts|mdx)$/,
  },
  {
    name: "raw color literal",
    re: /#[0-9a-fA-F]{3,8}(?![\w-])|rgba?\(\s*\d|hsla?\(\s*\d/g,
    files: /\.(css|tsx|ts)$/,
  },
];

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });

const problems = [];
for (const file of walk(path.join(root, "src"))) {
  const rel = path.relative(root, file).split(path.sep).join("/");
  if (ALLOWED_FILES[rel]) continue;
  const lines = fs.readFileSync(file, "utf8").split("\n");
  lines.forEach((line, i) => {
    if (line.includes("token-ok")) return;
    const seen = new Set();
    for (const rule of RULES) {
      if (!rule.files.test(rel)) continue;
      for (const m of line.matchAll(rule.re)) {
        if (seen.has(m.index)) continue;
        seen.add(m.index);
        problems.push(`${rel}:${i + 1}  ${rule.name}: ${m[0]}`);
      }
    }
  });
}

if (problems.length) {
  console.error(`Found ${problems.length} color${problems.length === 1 ? "" : "s"} that bypass the design tokens:\n`);
  console.error(problems.map((p) => `  ${p}`).join("\n"));
  console.error(`\nUse a token instead (see tokens/README.md), or add a "token-ok: <reason>" comment to allow a line.`);
  process.exit(1);
}
console.log("check-tokens: no raw colors found.");
