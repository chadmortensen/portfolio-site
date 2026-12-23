// Scans the built site with axe-core in a real browser. Run with `npm run check:a11y`,
// which builds first. The push check (scripts/quality/pre-push.mjs) runs it too.
//
// Every public page in src/lib/page-meta.ts is scanned in light and dark mode, at desktop and
// phone widths, plus the open Work menu. A WCAG 2.2 A/AA violation makes it exit 1, unless it is a
// known issue listed in quality/a11y-known-issues.json.
// The full report, including items axe can't decide on its own, goes to .quality/a11y-report.md.
//
// Each known issue has a rule, an optional page and detail text to match, the most elements it may
// affect in one scan, and a note. More elements than that fails, so a known issue can't spread.
// Delete an entry once it's fixed.
import { createServer } from "node:http";
import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { chromium } from "playwright-core";

const require = createRequire(import.meta.url);
const root = process.cwd();
const dist = path.join(root, "dist");
const reportDir = process.env.QUALITY_REPORT_DIR || path.join(root, ".quality");
const AXE = await readFile(require.resolve("axe-core/axe.min.js"), "utf8");
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
const WIDTHS = { desktop: { width: 1440, height: 900 }, phone: { width: 390, height: 844 } };
const THEMES = ["light", "dark"];
const PARALLEL = 6;

const TYPES = {
  ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".webp": "image/webp", ".mp4": "video/mp4", ".woff2": "font/woff2", ".pdf": "application/pdf",
};

const isFile = async (file) => stat(file).then((s) => s.isFile(), () => false);

// Static server that falls back to index.html, the way the host does for client-side routes.
const server = createServer(async (request, response) => {
  const route = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  const wanted = path.join(dist, path.normalize(route));
  let file = path.join(dist, "index.html");
  if (wanted.startsWith(dist + path.sep)) {
    if (await isFile(wanted)) file = wanted;
    else if (await isFile(`${wanted}.html`)) file = `${wanted}.html`;
  }
  response.writeHead(200, { "Content-Type": TYPES[path.extname(file)] ?? "application/octet-stream" });
  response.end(await readFile(file));
});

const launch = async () => {
  if (process.env.CHROME_PATH) return chromium.launch({ executablePath: process.env.CHROME_PATH });
  for (const channel of ["chrome", "msedge"]) {
    try {
      return await chromium.launch({ channel });
    } catch {
      // Not installed. Try the next one.
    }
  }
  throw new Error("The accessibility scan needs Google Chrome or Edge. Install one, or set CHROME_PATH.");
};

const readRoutes = async () => {
  const source = await readFile(path.join(root, "src/lib/page-meta.ts"), "utf8");
  const routes = [...source.matchAll(/^ {2}"(\/[^"]*)": \{/gm)].map((match) => match[1]);
  if (!routes.includes("/")) throw new Error("Couldn't read the page list from src/lib/page-meta.ts.");
  return [...routes, "/this-page-does-not-exist"];
};

const readKnownIssues = async () => {
  try {
    return JSON.parse(await readFile(path.join(root, "quality/a11y-known-issues.json"), "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
};

if (!(await isFile(path.join(dist, "index.html")))) {
  console.error("There is no build to scan. Run `npm run check:a11y`, which builds first.");
  process.exit(1);
}

const knownIssues = await readKnownIssues();
const routes = await readRoutes();
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const origin = `http://127.0.0.1:${server.address().port}`;
const browser = await launch();

const openPage = async (theme, size) => {
  const context = await browser.newContext({ viewport: WIDTHS[size], colorScheme: theme, reducedMotion: "reduce" });
  await context.addInitScript((value) => localStorage.setItem("theme", value), theme);
  // Only the local build loads. Weather is fixed so the hero is the same on every run.
  await context.route("**/*", (route) => {
    const url = route.request().url();
    if (url.startsWith(origin) || url.startsWith("data:") || url.startsWith("blob:")) return route.continue();
    if (url.includes("api.open-meteo.com")) {
      return route.fulfill({ json: { current: { temperature_2m: 55, weather_code: 0, is_day: 1 } } });
    }
    return route.abort();
  });
  return { context, page: await context.newPage() };
};

const runAxe = (page) =>
  page.evaluate(async ([source, tags]) => {
    if (!window.axe) (0, eval)(source);
    const result = await window.axe.run(document, {
      runOnly: { type: "tag", values: tags },
      resultTypes: ["violations", "incomplete"],
    });
    const slim = (items) =>
      items.map((item) => ({
        id: item.id,
        impact: item.impact,
        help: item.help,
        helpUrl: item.helpUrl,
        nodes: item.nodes.map((node) => ({
          target: node.target.flat().join(" "),
          html: node.html.slice(0, 220),
          detail: node.any.concat(node.all, node.none).map((check) => check.message).join(" "),
        })),
      }));
    return { violations: slim(result.violations), incomplete: slim(result.incomplete) };
  }, [AXE, TAGS]);

const scans = routes.flatMap((route) =>
  THEMES.flatMap((theme) => Object.keys(WIDTHS).map((size) => ({ route, theme, size }))));
for (const theme of THEMES) for (const size of Object.keys(WIDTHS)) scans.push({ route: "/", theme, size, state: "Work menu open" });

const scanOne = async ({ route, theme, size, state }) => {
  const { context, page } = await openPage(theme, size);
  try {
    await page.goto(origin + route, { waitUntil: "load" });
    await page.locator("main, h1").first().waitFor({ state: "attached", timeout: 15000 });
    // Scroll through once so sections that load or fade in on scroll are present.
    await page.evaluate(async () => {
      const step = window.innerHeight * 0.8;
      for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((resolve) => setTimeout(resolve, 40));
      }
      window.scrollTo(0, 0);
    });
    if (state) await page.locator("nav button[aria-haspopup='menu']").click({ timeout: 5000 });
    await page.waitForTimeout(500);
    return await runAxe(page);
  } finally {
    await context.close();
  }
};

const violations = new Map();
const incomplete = new Map();
const known = new Map();
const errors = [];
const add = (map, item, node, where) => {
  const key = `${item.id} ${node.target}`;
  if (!map.has(key)) map.set(key, { ...item, node, where: [] });
  map.get(key).where.push(where);
};

const queue = [...scans];
await Promise.all(Array.from({ length: PARALLEL }, async () => {
  for (let scan = queue.shift(); scan; scan = queue.shift()) {
    const where = [scan.route, scan.theme, scan.size, scan.state].filter(Boolean).join(", ");
    try {
      const result = await scanOne(scan);
      for (const item of result.violations) {
        const counts = new Map();
        for (const node of item.nodes) {
          const issue = knownIssues.find((entry) => entry.rule === item.id && (!entry.page || entry.page === scan.route) &&
            (!entry.detail || node.detail.includes(entry.detail)));
          const count = (counts.get(issue) ?? 0) + 1;
          counts.set(issue, count);
          if (issue && count <= issue.max) known.set(issue, Math.max(known.get(issue) ?? 0, count));
          else add(violations, item, node, where);
        }
      }
      for (const item of result.incomplete) for (const node of item.nodes) add(incomplete, item, node, where);
    } catch (error) {
      errors.push(`${where}: ${error.message.split("\n")[0]}`);
    }
  }
}));
await browser.close();
server.close();

const describe = ({ id, impact, help, helpUrl, node, where }) =>
  `- **${help}** (${id}, ${impact})\n  - Element: \`${node.target}\`\n  - HTML: \`${node.html.replace(/`/g, "'")}\`\n` +
  `  - Detail: ${node.detail.replace(/\s+/g, " ")}\n  - Seen on: ${where.slice(0, 4).join("; ")}` +
  `${where.length > 4 ? ` and ${where.length - 4} more` : ""}\n  - Guidance: ${helpUrl}`;
// Axe leaves hundreds of these, mostly text over photos and translucent bars, so group the ones with one cause.
const summarize = (items) => {
  const groups = new Map();
  for (const item of items) {
    const key = `${item.id} ${item.node.detail.replace(/[\d.]+|#\w+/g, "")}`;
    groups.set(key, [...(groups.get(key) ?? []), item]);
  }
  return [...groups.values()].map((group) => describe(group[0]) + (group.length > 1
    ? `\n  - Also: ${group.length - 1} more, such as ${group.slice(1, 6).map(({ node }) => `\`${node.target}\``).join(", ")}` : ""));
};
const section = (title, items) => `## ${title}\n\n${items.length ? items.join("\n") : "None."}\n`;
await mkdir(reportDir, { recursive: true });
await writeFile(path.join(reportDir, "a11y-report.md"), [
  `# Accessibility scan\n\n${new Date().toISOString()}. ${scans.length} page states, axe-core, WCAG 2.2 A and AA.\n`,
  section("Violations (these block a push)", [...violations.values()].map(describe)),
  section("Needs a person or the review agent", summarize([...incomplete.values()])),
  section("Known issues still present (these don't block)",
    [...known].map(([issue, count]) => `- ${issue.rule}, up to ${count} element(s): ${issue.note}`)),
  section("Pages that couldn't be scanned", errors.map((line) => `- ${line}`)),
].join("\n"));

if (violations.size || errors.length) {
  console.error(`Accessibility scan failed: ${violations.size} violation(s), ${errors.length} page(s) not scanned.`);
  for (const { help, node, where } of [...violations.values()].slice(0, 10)) {
    console.error(`  ${help}\n    ${node.target}\n    on ${where[0]}`);
  }
  for (const line of errors.slice(0, 5)) console.error(`  Not scanned: ${line}`);
  console.error("Full report: .quality/a11y-report.md");
  process.exit(1);
}
console.log(`Accessibility scan passed: ${scans.length} page states, no new violations. ` +
  `${known.size} known issue(s) still open. ${incomplete.size} item(s) for the review agent in .quality/a11y-report.md.`);
for (const issue of knownIssues) {
  if (!known.has(issue)) console.log(`  Fixed? "${issue.note}" didn't show up. Remove it from quality/a11y-known-issues.json.`);
}
