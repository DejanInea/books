// Study-section build:  node tools/study/build.mjs [book-id]   (default: thinking-in-systems-a-primer)
//  1. Behavior-over-time charts: fills every  <!-- auto:bot:MODEL:SCENARIO --> … <!-- /auto:bot:MODEL:SCENARIO -->
//     block in wiki/study/<book>/ with a Mermaid xychart computed from app/public/study/models.js,
//     so the wiki graphs and the site's simulations always show the same numbers.
// Later steps (manifest, concept graph, lint) are added below as the section grows.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const BOOK = process.argv.slice(2).find((a) => !a.startsWith("--")) || "thinking-in-systems-a-primer";
const DIR = path.join(ROOT, "wiki", "study", BOOK);
const { MODELS, run } = await import(pathToFileURL(path.join(ROOT, "app/public/study/models.js")).href);

export const COLORS = ["#2f6f8f", "#c0632d", "#3d7a4a", "#8a6d1f"];
const COLOR_NAMES = { en: ["blue", "orange", "green", "ochre"], sl: ["modra", "oranžna", "zelena", "okrasta"] };

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : e.name.endsWith(".md") ? [path.join(dir, e.name)] : []);
}
export const langOf = (file) => (file.endsWith(".en.md") ? "en" : "sl");

const niceMax = (v) => { const m = 10 ** Math.floor(Math.log10(v || 1)); return Math.ceil(v / m) * m; };
const fmt = (v) => {
  const s = Math.abs(v) >= 100 ? v.toFixed(0) : Math.abs(v) >= 10 ? v.toFixed(1) : v.toFixed(2);
  return s.includes(".") ? s.replace(/\.?0+$/, "") : s; // trim decimals only: 100 stays 100
};

export function botChart(modelId, scenario, lang) {
  const m = MODELS[modelId];
  if (!m) throw new Error(`unknown model "${modelId}"`);
  if (!(scenario in m.scenarios)) throw new Error(`model "${modelId}" has no scenario "${scenario}"`);
  const r = run(m, m.scenarios[scenario], { samples: 20 });
  const shown = m.series.filter((s) => s.wiki);
  const max = niceMax(Math.max(...shown.flatMap((s) => r.series[s.id])));
  const xs = r.t.map((t) => fmt(t));
  const palette = COLORS.slice(0, shown.length).join(", ");
  const lines = [
    "```mermaid",
    `%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "${palette}"}}}}%%`,
    "xychart-beta",
    `  title "${m.title[lang]}"`,
    `  x-axis "${m.time[lang]}" [${xs.join(", ")}]`,
    `  y-axis "${shown.length === 1 ? shown[0].label[lang] : ""}" 0 --> ${max}`,
    ...shown.map((s) => `  line [${r.series[s.id].map(fmt).join(", ")}]`),
    "```",
  ];
  const legend = shown.map((s, i) => `${COLOR_NAMES[lang][i]} = ${s.label[lang]}`).join(" · ");
  return lines.join("\n") + `\n\n*${lang === "en" ? "Lines" : "Črte"}: ${legend}*`;
}

function fillBot(file) {
  const lang = langOf(file);
  const text = fs.readFileSync(file, "utf8");
  const re = /<!-- auto:bot:([\w-]+):([\w-]+) -->[\s\S]*?<!-- \/auto:bot:\1:\2 -->/g;
  let n = 0;
  const out = text.replace(re, (_, model, sc) => { n++; return `<!-- auto:bot:${model}:${sc} -->\n${botChart(model, sc, lang)}\n<!-- /auto:bot:${model}:${sc} -->`; });
  if (out !== text) fs.writeFileSync(file, out, "utf8");
  return n;
}

// Frontmatter values are written JSON-style (key: "value" / key: ["a"] / key: 3), as in the rest of the wiki.
export function frontmatter(text) {
  const m = text.replace(/\r\n/g, "\n").match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) return {};
  return Object.fromEntries(m[1].split("\n").filter((l) => l.includes(":")).map((l) => {
    const i = l.indexOf(":"), k = l.slice(0, i).trim(), v = l.slice(i + 1).trim();
    try { return [k, JSON.parse(v)]; } catch { return [k, v]; }
  }));
}

// 2. Manifest of existing pages (static hosting can't list folders): data/study/<book>/manifest.json
function writeManifest(files) {
  const pages = {};
  for (const f of files) {
    const rel = path.relative(DIR, f).split(path.sep).join("/");
    const lang = langOf(f), key = rel.replace(/(\.en)?\.md$/, "");
    const fm = frontmatter(fs.readFileSync(f, "utf8"));
    (pages[key] ||= {})[lang] = { title: fm.title || key, type: fm.type || "", chapter: fm.chapter ?? null, confidence: fm.confidence || "" };
  }
  const out = path.join(ROOT, "data", "study", BOOK, "manifest.json");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, JSON.stringify({ book: BOOK, pages }, null, 1) + "\n", "utf8");
  return Object.keys(pages).length;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const files = walk(DIR);
  let charts = 0;
  for (const f of files) charts += fillBot(f);
  const n = writeManifest(files);
  // 3. List of books with a study section (the library links to them): data/study/index.json
  const idx = fs.readdirSync(path.join(ROOT, "data", "study"), { withFileTypes: true }).filter((e) => e.isDirectory())
    .map((e) => ({ id: e.name, title: JSON.parse(fs.readFileSync(path.join(ROOT, "data", "study", e.name, "book.json"), "utf8")).title }));
  fs.writeFileSync(path.join(ROOT, "data", "study", "index.json"), JSON.stringify(idx, null, 1) + "\n", "utf8");
  console.log(`${BOOK}: ${files.length} files, ${n} pages in manifest, ${charts} behavior-over-time charts generated.`);
}
