// Reads the design tokens (tokens/*.json) for the /ds documentation page, so the
// page always lists what the tokens actually hold. The site itself uses the CSS
// variables in src/styles/tokens.css, built from the same files.
import primitives from "../../tokens/primitives.json";
import light from "../../tokens/semantic/light.json";
import dark from "../../tokens/semantic/dark.json";
import fireside from "../../tokens/semantic/fireside.json";
import styles from "../../tokens/styles.json";

type TokenNode = { $type?: string; $value?: unknown; $description?: string; [key: string]: unknown };

export const THEMES = [
  { id: "light", label: "Light" },
  { id: "dark", label: "Portland Night" },
  { id: "fireside", label: "Fireside" },
] as const;
export type ThemeId = (typeof THEMES)[number]["id"];

const isToken = (node: unknown): node is TokenNode => !!node && typeof node === "object" && "$value" in node;

function* walk(node: Record<string, unknown>, trail: string[] = []): Generator<[string[], TokenNode]> {
  for (const [key, child] of Object.entries(node)) {
    if (key.startsWith("$")) continue;
    if (isToken(child)) yield [[...trail, key], child];
    else if (child && typeof child === "object") yield* walk(child as Record<string, unknown>, [...trail, key]);
  }
}

const primitiveByPath = new Map([...walk(primitives)].map(([trail, token]) => [trail.join("."), token]));
const refPath = (value: unknown) => String(value).replace(/^\{|\}$/g, "");
const primitive = (ref: unknown) => primitiveByPath.get(refPath(ref));

const formatDimension = (value: unknown) => {
  const v = value as { value: number; unit: string };
  return v.unit === "rem" ? `${v.value * 16}px` : `${v.value}${v.unit}`;
};

/** A semantic color: one CSS variable, pointing at a different primitive per theme. */
export type SemanticColor = {
  group: string;
  name: string;
  cssVar: string;
  description?: string;
  refs: Record<ThemeId, string>;
};

const semanticFiles: Record<ThemeId, Record<string, unknown>> = { light, dark, fireside };
const refsFor = (trail: string[]) =>
  Object.fromEntries(
    Object.entries(semanticFiles).map(([theme, file]) => {
      const token = trail.reduce<unknown>((node, key) => (node as Record<string, unknown>)?.[key], file) as TokenNode;
      return [theme, refPath(token.$value)];
    }),
  ) as Record<ThemeId, string>;

export const semanticColors: SemanticColor[] = [...walk(light)].map(([trail, token]) => ({
  group: trail[0],
  name: trail.join("."),
  cssVar: `--${trail.join("-")}`,
  description: token.$description,
  refs: refsFor(trail),
}));

/**
 * Primitive color families, in file order. Each step is named for its lightness.
 * Steps the site uses came from the original design; the rest were generated to
 * fill out the ramp (marked "site.generated" in the JSON).
 */
export const paletteFamilies = Object.entries(primitives.color).map(([family, steps]) => ({
  family,
  steps: Object.entries(steps as Record<string, TokenNode>).map(([step, token]) => ({
    name: `color.${family}.${step}`,
    step,
    cssVar: `--color-${family}-${step}`,
    generated: !!(token.$extensions as Record<string, unknown> | undefined)?.["site.generated"],
  })),
}));

/** Font families, in file order, with the type styles that use each one. */
export const fontFamilies = Object.entries(primitives.font.family).map(([name, token]) => {
  const stack = (token as TokenNode).$value as string[];
  return {
    name,
    family: stack[0],
    stack: stack.join(", "),
    cssVar: `--font-family-${name}`,
    className: `font-${name}`,
    description: (token as TokenNode).$description,
    usedBy: Object.entries(styles.type)
      .filter(([, t]) => refPath((t.$value as Record<string, string>).fontFamily) === `font.family.${name}`)
      .map(([style]) => `text-${style}`),
  };
});

export type TypeStyleDoc = {
  name: string;
  className: string;
  description?: string;
  family: string;
  size: string;
  sizeFromMd?: string;
  weight: number;
  lineHeight: number;
};

export const typeStyles: TypeStyleDoc[] = Object.entries(styles.type).map(([name, token]) => {
  const value = token.$value as Record<string, string>;
  const md = (token as TokenNode).$extensions as { "site.responsive"?: { md?: { fontSize?: string } } } | undefined;
  const mdSize = md?.["site.responsive"]?.md?.fontSize;
  return {
    name,
    className: `text-${name}`,
    description: token.$description,
    family: String((primitive(value.fontFamily)?.$value as string[] | undefined)?.[0] ?? ""),
    size: formatDimension(primitive(value.fontSize)?.$value),
    sizeFromMd: mdSize ? formatDimension(primitive(mdSize)?.$value) : undefined,
    weight: Number(primitive(value.fontWeight)?.$value),
    lineHeight: Number(primitive(value.lineHeight)?.$value),
  };
});

export const shadowStyles = Object.entries(styles.shadow).map(([name, token]) => ({
  name,
  cssVar: `--shadow-${name}`,
  description: token.$description,
}));

export const radii = Object.entries(primitives.radius).map(([name, token]) => ({
  name,
  cssVar: `--radius-${name}`,
  value: formatDimension(token.$value),
  description: (token as TokenNode).$description,
}));

export const spacing = Object.entries(primitives.space).map(([name, token]) => ({
  name,
  cssVar: `--space-${name}`,
  value: formatDimension(token.$value),
}));
