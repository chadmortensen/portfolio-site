// Finds the site's visible copy and compares it with the passages already reviewed.
// Shared by check-copy.mjs, the Claude Code hooks and the push check.
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

export const LOG = "quality/copy-reviews.json";

// Where copy lives, and the files in those folders that don't hold public copy.
const FOLDERS = ["content", "src/components", "src/pages", "src/lib", "data"];
const SKIP = [
  /^src\/components\/ui\//,
  /^src\/pages\/(CaseStudy4Editor|ChadMappedEditor|DesignSystem)\.tsx$/,
  /^data\/(examples-)?hero-weather-backgrounds\.json$/,
  /\.d\.ts$/,
];
const MIN_WORDS = 4;

const words = (text) => text.split(/\s+/).filter((word) => /[a-z]/i.test(word)).length;
// Class lists and other code: most tokens have a hyphen, colon, bracket, slash or underscore inside.
const looksLikeCode = (text) => {
  const tokens = text.split(/\s+/);
  return tokens.filter((token) => /[a-z0-9\])][-:[_/=(][a-z0-9[(-]/i.test(token)).length > tokens.length * 0.4;
};
const clean = (text) => text.replace(/\s+/g, " ").trim();
const isCopy = (text) => words(text) >= MIN_WORDS && !looksLikeCode(text);

const CODE_ATTRIBUTES = /^(className|class|style|d|sizes|srcSet|src|href|to|id|viewBox|transform|points|data-.*|on[A-Z].*)$/;
const CODE_CALLS = /^(cn|cva|clsx|twMerge|track|require|querySelector|querySelectorAll|Error)$/;

const fromScript = (source, file) => {
  const found = [];
  const tree = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const visit = (node) => {
    if (ts.isImportDeclaration(node) || ts.isTypeNode(node)) return;
    if (ts.isJsxAttribute(node) && CODE_ATTRIBUTES.test(node.name.getText())) return;
    if (ts.isCallExpression(node) || ts.isNewExpression(node)) {
      const callee = node.expression;
      const name = ts.isPropertyAccessExpression(callee) ? callee.name.text : callee.getText();
      if (CODE_CALLS.test(name)) return;
    }
    if (ts.isJsxText(node)) found.push(node.text);
    else if (ts.isStringLiteralLike(node)) found.push(node.text);
    else if (ts.isTemplateExpression(node)) {
      found.push(node.head.text + node.templateSpans.map((span) => `{}${span.literal.text}`).join(""));
    }
    ts.forEachChild(node, visit);
  };
  visit(tree);
  return found;
};

const fromMdx = (source) =>
  source.split("\n").flatMap((line) => {
    const text = line.trim();
    if (!text || /^(import|export)\s/.test(text)) return [];
    // Strings in component props and frontmatter, such as subheader={"..."}, alt={"..."} or title: "...".
    if (/^[<\]}["']|^\w+: "|^\w+=|^\]/.test(text)) {
      const strings = [...text.matchAll(/(?:([\w-]+)=\{?)?"((?:[^"\\]|\\.)*)"/g)]
        .filter(([, name]) => !name || !CODE_ATTRIBUTES.test(name))
        .map(([, , value]) => value);
      const between = text.replace(/<[^>]*>/g, "\n").split("\n").filter((part) => !/["{}=<>]/.test(part));
      return [...strings, ...between];
    }
    return [text.replace(/^(#+|\*|-|\d+\.)\s+/, "")];
  });

const fromJson = (source) => {
  const found = [];
  const visit = (value) => {
    if (typeof value === "string") found.push(...value.split("\n"));
    else if (value && typeof value === "object") Object.values(value).forEach(visit);
  };
  visit(JSON.parse(source));
  return found;
};

const passagesIn = (file, source) => {
  const read = file.endsWith(".json") ? fromJson : file.endsWith(".mdx") ? fromMdx : fromScript;
  return [...new Set(read(source, file).map(clean).filter(isCopy))];
};

const fingerprint = (text) => createHash("sha256").update(text).digest("hex").slice(0, 12);

const walk = (root, dir) =>
  !fs.existsSync(path.join(root, dir)) ? [] : fs.readdirSync(path.join(root, dir), { withFileTypes: true }).flatMap((entry) => {
    const file = `${dir}/${entry.name}`;
    return entry.isDirectory() ? walk(root, file) : [file];
  });

export const allPassages = (root) =>
  FOLDERS.flatMap((folder) => walk(root, folder))
    .filter((file) => /\.(mdx|tsx?|json)$/.test(file) && !SKIP.some((skip) => skip.test(file)))
    .flatMap((file) =>
      passagesIn(file, fs.readFileSync(path.join(root, file), "utf8")).map((text) => ({ file, text, id: fingerprint(text) })));

export const readLog = (root) => {
  const file = path.join(root, LOG);
  return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : { baseline: [], reviews: [] };
};

const reviewedIds = (log) => new Set([...log.baseline, ...log.reviews.flatMap((review) => review.passages)]);

/** Copy that is new or reworded since its last review. Moving a passage to another file doesn't count. */
export const unreviewed = (root) => {
  const done = reviewedIds(readLog(root));
  return allPassages(root).filter(({ id }) => !done.has(id));
};
