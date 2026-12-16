// Builds src/styles/tokens.css from the design tokens in tokens/.
//
//   tokens/primitives.json        raw values: palette, radius, font, spacing
//   tokens/semantic/<mode>.json   what each color is for, one file per theme
//   tokens/styles.json            type styles and shadows, the same in every theme
//
// Files use the W3C Design Tokens (DTCG) format. Semantic tokens point at
// primitives with {color.slate.11}-style references. Run `npm run tokens`
// after editing any of them; the generated CSS is committed.
//
// Colors are written as bare HSL channels ("215 28% 11%") because the site and
// Tailwind read them as hsl(var(--name)).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (file) => JSON.parse(fs.readFileSync(path.join(root, "tokens", file), "utf8"));
const OUT = path.join(root, "src/styles/tokens.css");

// Theme name -> CSS selector. Light is the default on :root.
const MODES = {
  light: ":root",
  dark: ".dark",
  // The parked first dark palette; add "fireside" next to "dark" on <html> to use it.
  fireside: ".dark.fireside",
};

const isToken = (node) => node && typeof node === "object" && "$value" in node;

// Walk a token tree, yielding [path, token] for every token.
function* walk(node, trail = []) {
  for (const [key, child] of Object.entries(node)) {
    if (key.startsWith("$")) continue;
    if (isToken(child)) yield [[...trail, key], child];
    else if (child && typeof child === "object") yield* walk(child, [...trail, key]);
  }
}

const cssName = (trail) => `--${trail.join("-")}`;

const formatValue = (token) => {
  const v = token.$value;
  switch (token.$type) {
    case "color": {
      if (v.colorSpace !== "hsl") throw new Error(`Only hsl colors are supported: ${JSON.stringify(v)}`);
      const [h, s, l] = v.components;
      return `${h} ${s}% ${l}%`;
    }
    case "dimension":
      return `${v.value}${v.unit}`;
    case "fontFamily":
      return (Array.isArray(v) ? v : [v]).map((f) => (/\s/.test(f) ? `'${f}'` : f)).join(", ");
    case "fontWeight":
    case "number":
      return String(v);
    case "shadow":
      return (Array.isArray(v) ? v : [v])
        .map((s) => {
          const [h, sat, l] = s.color.components;
          const color = `hsl(${h} ${sat}% ${l}% / ${s.color.alpha ?? 1})`;
          return `${s.inset ? "inset " : ""}${s.offsetX} ${s.offsetY} ${s.blur} ${s.spread} ${color}`;
        })
        .join(", ");
    default:
      throw new Error(`Unsupported token type ${token.$type}`);
  }
};

const primitives = read("primitives.json");
const primitivePaths = new Set();
const lines = (selector, body) => `${selector} {\n${body.map((l) => `  ${l}`).join("\n")}\n}\n`;

// Primitives: one variable each, plus any legacy aliases.
const primitiveLines = [];
const aliasLines = [];
for (const [trail, token] of walk(primitives)) {
  primitivePaths.add(trail.join("."));
  primitiveLines.push(`${cssName(trail)}: ${formatValue(token)};`);
  for (const alias of token.$extensions?.["site.cssAliases"] ?? []) aliasLines.push(`--${alias}: var(${cssName(trail)});`);
}

const reference = (value, where) => {
  const match = typeof value === "string" && value.match(/^\{([\w.-]+)\}$/);
  if (!match) throw new Error(`${where}: semantic tokens must reference a primitive, got ${JSON.stringify(value)}`);
  if (!primitivePaths.has(match[1])) throw new Error(`${where}: unknown primitive {${match[1]}}`);
  return `var(${cssName(match[1].split("."))})`;
};

// Semantic tokens: every mode must define the same set.
const modeBlocks = [];
let expected;
for (const [mode, selector] of Object.entries(MODES)) {
  const tokens = [...walk(read(`semantic/${mode}.json`))];
  const names = tokens.map(([t]) => t.join(".")).sort().join(",");
  if (expected && names !== expected) throw new Error(`semantic/${mode}.json does not define the same tokens as semantic/light.json`);
  expected ??= names;
  const body = tokens.map(([trail, token]) => `${cssName(trail)}: ${reference(token.$value, `${mode}:${trail.join(".")}`)};`);
  if (mode === "light") {
    for (const [trail, token] of tokens)
      for (const alias of token.$extensions?.["site.cssAliases"] ?? []) aliasLines.push(`--${alias}: var(${cssName(trail)});`);
  }
  modeBlocks.push({ mode, selector, body });
}

// Styles: typography composites become one variable per property
// (--type-body-family, --type-body-size, --type-body-weight, --type-body-line-height), plus a
// min-width media block for sizes that step up on wider screens.
const BREAKPOINTS = { md: "768px" };
const styleLines = [];
const responsiveLines = Object.fromEntries(Object.keys(BREAKPOINTS).map((bp) => [bp, []]));
const TYPE_PARTS = { fontFamily: "family", fontSize: "size", fontWeight: "weight", lineHeight: "line-height" };
for (const [trail, token] of walk(read("styles.json"))) {
  const where = `styles:${trail.join(".")}`;
  const name = cssName(trail);
  if (token.$type === "typography") {
    for (const [prop, suffix] of Object.entries(TYPE_PARTS)) styleLines.push(`${name}-${suffix}: ${reference(token.$value[prop], where)};`);
    for (const [bp, overrides] of Object.entries(token.$extensions?.["site.responsive"] ?? {})) {
      if (!BREAKPOINTS[bp]) throw new Error(`${where}: unknown breakpoint ${bp}`);
      for (const [prop, value] of Object.entries(overrides)) responsiveLines[bp].push(`${name}-${TYPE_PARTS[prop]}: ${reference(value, where)};`);
    }
  } else if (token.$type === "shadow") {
    styleLines.push(`${name}: ${formatValue(token)};`);
  } else {
    throw new Error(`${where}: unsupported style type ${token.$type}`);
  }
}

const header = `/* Generated by scripts/build-tokens.mjs from tokens/*.json. Do not edit by hand: run \`npm run tokens\`. */\n\n`;
let css = header;
css += `/* Primitives: raw values, the same in every theme. */\n${lines(":root", primitiveLines)}\n`;
for (const { mode, selector, body } of modeBlocks) css += `/* Semantic tokens: ${mode} theme. */\n${lines(selector, body)}\n`;
css += `/* Styles: type and shadows, the same in every theme. */\n${lines(":root", styleLines)}`;
for (const [bp, body] of Object.entries(responsiveLines))
  if (body.length) css += `@media (min-width: ${BREAKPOINTS[bp]}) {\n${lines(":root", body).replace(/^/gm, "  ").trimEnd()}\n}\n`;
css += `\n/* Earlier variable names, kept so existing classes and styles keep working.\n   Each resolves to the semantic token for the current theme. Prefer the semantic names in new code. */\n${lines(":root", aliasLines)}`;

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, css);
console.log(`Wrote ${path.relative(root, OUT)}: ${primitiveLines.length} primitives, ${modeBlocks[0].body.length} semantic tokens x ${modeBlocks.length} themes, ${styleLines.length} style variables, ${aliasLines.length} aliases.`);
