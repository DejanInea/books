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

export const COLORS = ["#2f6f8f", "#c0632d", "#3d7a4a", "#8a6d1f", "#7a5c99"];
const COLOR_NAMES = { en: ["blue", "orange", "green", "ochre", "purple"], sl: ["modra", "oranžna", "zelena", "okrasta", "vijolična"] };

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

// 5. Study data for the site, both languages: flashcards, concept graph, items to check against the book.
//    cards.json  — every folded question callout "> [!question]- Q / > A" (recall + self-check) and every
//                  glossary entry "- **Term** (*other language*): definition → [[link]]"; cards without a real
//                  answer (personal reflection, answer in brackets) are skipped.
//    graph.json  — pages as nodes (type, chapter, titles) and wiki links between them as edges.
//    checks.json — "⚠️" items: bullets of "[!warning] ⚠️" callouts and inline "(… ⚠️ …)" remarks, per page.
const relKey = (f) => path.relative(DIR, f).split(path.sep).join("/").replace(/(\.en)?\.md$/, "");
const plain = (s) => s.replace(/\[\[[^\]|\\]+(?:\\?\|([^\]]+))?\]\]/g, (m, label) => label || m.slice(2, -2).split("/").pop()).trim();

function writeStudyData(files) {
  const cards = { en: [], sl: [] }, checks = { en: [], sl: [] }, nodes = {}, edges = new Set();
  for (const f of files) {
    const key = relKey(f), lang = langOf(f);
    if (key.startsWith("my-notes/")) continue;
    const text = fs.readFileSync(f, "utf8").replace(/\r\n/g, "\n");
    const fm = frontmatter(text);
    const lines = text.split("\n");
    let qn = 0, tn = 0;
    for (let i = 0; i < lines.length; i++) {
      const q = lines[i].match(/^>\s*\[!question\]-\s*(.+)$/);
      if (q) {
        const body = [];
        while (i + 1 < lines.length && /^>/.test(lines[i + 1])) body.push(lines[++i].replace(/^>\s?/, ""));
        const a = body.join("\n").trim();
        qn++; // numbered before filtering, so SL and EN cards of the same question share an id
        if (a && !/^\(.*\)$/.test(a)) cards[lang].push({ id: key + "#" + qn, page: key, kind: "recall", q: plain(q[1]), a: plain(a) });
        continue;
      }
      const g = fm.type === "glossary" && lines[i].match(/^- \*\*(.+?)\*\*(?: \(\*(.+?)\*\))?: (.+?)(?: →\s*\[\[([^\]|\\]+).*)?$/);
      if (g) {
        const target = g[4] ? g[4].replace(`study/${BOOK}/`, "").replace(/\.en$/, "") : key;
        cards[lang].push({ id: "term#" + ++tn, page: target, kind: "term", q: g[1] + (g[2] ? ` (${g[2]})` : ""), a: plain(g[3]) });
      }
      if (/^>\s*\[!warning\].*⚠️/.test(lines[i])) {
        while (i + 1 < lines.length && /^>/.test(lines[i + 1])) {
          const item = lines[++i].replace(/^>\s?/, "").replace(/^[-*]\s+/, "").trim();
          if (item) checks[lang].push({ page: key, chapter: fm.chapter ?? null, text: plain(item) });
        }
        continue;
      }
      for (const m of lines[i].matchAll(/\(([^()]*⚠️[^()]*)\)/g)) checks[lang].push({ page: key, chapter: fm.chapter ?? null, text: plain(m[1].replace(/^[*\s]+|[*\s]+$/g, "")), inline: true });
    }
    if (lang === "sl" || !nodes[key]) nodes[key] = { ...(nodes[key] || {}), type: fm.type || "", chapter: fm.chapter ?? null };
    (nodes[key].title ||= {})[lang] = fm.title || key;
    if (lang === "sl") for (const m of text.matchAll(/\[\[study\/[^/]+\/([^\]|\\]+?)(?:\.en)?(?:\\?\|[^\]]*)?\]\]/g)) {
      const to = m[1].trim();
      if (to !== key && !to.startsWith("my-notes/")) edges.add([key, to].sort().join("→"));
    }
  }
  const out = (name, data) => fs.writeFileSync(path.join(ROOT, "data", "study", BOOK, name), JSON.stringify(data, null, 1) + "\n", "utf8");
  const links = [...edges].map((e) => e.split("→")).filter(([a, b]) => nodes[a] && nodes[b]);
  out("cards.json", cards);
  out("graph.json", { nodes: Object.entries(nodes).map(([id, n]) => ({ id, ...n })), links });
  out("checks.json", checks);
  return { cards: cards.sl.length + "/" + cards.en.length, links: links.length, checks: checks.sl.length + "/" + checks.en.length };
}

// 4. Lint: broken links, links to pages that are not even planned, missing confidence / frontmatter.
function lint(files) {
  const book = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "study", BOOK, "book.json"), "utf8"));
  const planned = new Set(["index", "glossary", "cheat-sheet", ...Object.keys(book.chapters).map((c) => "chapters/" + c),
    ...Object.values(book.chapters).flatMap((c) => c.pages.map((p) => p[0]))]);
  const exists = (p) => fs.existsSync(path.join(DIR, p + ".md")) || fs.existsSync(path.join(DIR, p + ".en.md"));
  const problems = [], pending = new Set();
  for (const f of files) {
    const rel = path.relative(ROOT, f).split(path.sep).join("/");
    const text = fs.readFileSync(f, "utf8");
    const fm = frontmatter(text);
    if (!fm.type) problems.push(`${rel}: no frontmatter type`);
    if (fm.type !== "my-note" && !["high", "medium", "low"].includes(fm.confidence)) problems.push(`${rel}: confidence missing or invalid`);
    if (fm.lang !== langOf(f)) problems.push(`${rel}: lang should be "${langOf(f)}"`);
    if (fm.type !== "my-note") {
      const twin = langOf(f) === "en" ? f.replace(/\.en\.md$/, ".md") : f.replace(/\.md$/, ".en.md");
      if (!fs.existsSync(twin)) problems.push(`${rel}: missing ${langOf(f) === "en" ? "Slovenian" : "English"} version`);
    }
    for (const m of text.matchAll(/\[\[([^\]|\\]+)(?:\\?\|[^\]]*)?\]\]/g)) {
      const target = m[1].trim();
      if (target.startsWith(`study/${BOOK}/`)) {
        const p = target.slice(`study/${BOOK}/`.length).replace(/\.en$/, "");
        if (langOf(f) === "en" && !target.endsWith(".en") && !p.startsWith("my-notes/")) problems.push(`${rel}: link to Slovenian page from English page → ${target}`);
        if (langOf(f) === "sl" && target.endsWith(".en")) problems.push(`${rel}: link to English page from Slovenian page → ${target}`);
        if (!exists(p)) (planned.has(p) ? pending.add(p) : problems.push(`${rel}: link to unplanned page → ${target}`));
      } else if (!fs.existsSync(path.join(ROOT, "wiki", target + ".md"))) problems.push(`${rel}: broken link → ${target}`);
    }
  }
  return { problems, pending: [...pending].sort() };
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
  const sd = writeStudyData(files);
  console.log(`study data: ${sd.cards} flashcards (sl/en), ${sd.links} concept-map links, ${sd.checks} items to check (sl/en).`);
  const { problems, pending } = lint(files);
  console.log(`lint: ${problems.length} problem(s); ${pending.length} linked page(s) planned but not written yet.`);
  problems.forEach((x) => console.log("  ✗ " + x));
  if (process.argv.includes("--pending")) pending.forEach((x) => console.log("  … " + x));
  if (problems.length) process.exitCode = 1;
}
