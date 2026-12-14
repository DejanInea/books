// Turn notes exported from the study site (Export JSON) into wiki pages.
//   node tools/study/ingest-notes.mjs study-notes-<book>-<date>.json
// For every note: wiki/study/<book>/my-notes/<page-path-with-dashes>.md (your words, never edited by Claude),
// plus a link to it in an <!-- auto:my-notes --> block on the concept/chapter page (both languages).
// Re-running with a newer export overwrites the note pages with the newer text. Logged in wiki/log.md.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const file = process.argv[2];
if (!file) { console.error("usage: node tools/study/ingest-notes.mjs <exported-notes.json>"); process.exit(1); }
const data = JSON.parse(fs.readFileSync(file, "utf8"));
if (data.app !== "books-study" || !data.book) throw new Error("Not a study-notes export (expected app: books-study).");
const DIR = path.join(ROOT, "wiki", "study", data.book);
if (!fs.existsSync(DIR)) throw new Error(`No study section for book "${data.book}".`);
const today = new Date().toISOString().slice(0, 10);
const readText = (f) => fs.readFileSync(f, "utf8").replace(/\r\n/g, "\n");

function titleOf(p) {
  for (const f of [path.join(DIR, p + ".md"), path.join(DIR, p + ".en.md")]) {
    if (fs.existsSync(f)) { const m = readText(f).match(/^title:\s*"(.*)"$/m); if (m) return m[1]; }
  }
  return p;
}
function setAuto(f, name, content) {
  if (!fs.existsSync(f)) return false;
  const block = `<!-- auto:${name} -->\n${content}\n<!-- /auto:${name} -->`;
  const re = new RegExp(`<!-- auto:${name} -->[\\s\\S]*?<!-- /auto:${name} -->`);
  let text = readText(f);
  text = re.test(text) ? text.replace(re, () => block) : text.trimEnd() + "\n\n" + block + "\n";
  fs.writeFileSync(f, text, "utf8");
  return true;
}

const written = [];
for (const [p, note] of Object.entries(data.notes || {})) {
  if (!note || !note.trim()) continue;
  const slug = p.replace(/\//g, "--");
  const title = titleOf(p);
  const out = path.join(DIR, "my-notes", slug + ".md");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, [
    "---", `type: "my-note"`, `title: ${JSON.stringify("Moji zapiski: " + title)}`, `book: ${JSON.stringify(data.book)}`,
    `about: ${JSON.stringify(p)}`, `exported: ${JSON.stringify(data.exported || "")}`, `ingested: "${today}"`, "---",
    `# Moji zapiski: ${title}`, "",
    `O strani: [[study/${data.book}/${p}|${title}]] · izvoz ${data.exported || "?"}`, "",
    "> Uporabnikove besede, uvožene iz študijske strani. Claude jih ne spreminja; analiza gre na stran pojma.", "",
    note.trim(), "",
  ].join("\n"), "utf8");
  const link = `> [!note] Moji zapiski / My notes\n> [[study/${data.book}/my-notes/${slug}|${title}]] (${data.exported || today})`;
  const linked = [p + ".md", p + ".en.md"].map((x) => setAuto(path.join(DIR, x), "my-notes", link)).some(Boolean);
  written.push(`- [[study/${data.book}/my-notes/${slug}]]${linked ? "" : " (stran pojma še ne obstaja)"}`);
}
const read = Object.entries(data.read || {}).map(([p, d]) => `- ${p}: ${d}`);
fs.appendFileSync(path.join(ROOT, "wiki", "log.md"),
  `\n## [${today}] ingest | Moji zapiski: ${data.book} (izvoz ${data.exported || "?"})\n\n${written.join("\n") || "- (ni zapiskov)"}\n${read.length ? `- Prebrano (${read.length}):\n${read.map((r) => "  " + r).join("\n")}\n` : ""}`, "utf8");
console.log(`${written.length} notes ingested into wiki/study/${data.book}/my-notes/, ${read.length} read marks logged.`);
