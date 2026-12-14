// Shared logic: data store, Open Library lookups, store links, wiki sync.
// No dependencies (Node 18+ for global fetch).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DATA = path.join(ROOT, "data", "books.json");
const RECS = path.join(ROOT, "data", "recommendations.json");
const WIKI = path.join(ROOT, "wiki");

export * from "./public/shared.js";
import { STATUSES, STATUS_SL, slugify, today } from "./public/shared.js";

// ---------- data ----------
export function loadBooks() { return JSON.parse(fs.readFileSync(DATA, "utf8")); }
export function saveBooks(books) {
  const tmp = DATA + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(books, null, 2), "utf8");
  fs.renameSync(tmp, DATA);
}
export function loadRecs() { return fs.existsSync(RECS) ? JSON.parse(fs.readFileSync(RECS, "utf8")) : []; }


// ---------- wiki sync ----------
// Read as LF: on Windows git may check files out with CRLF, which would break the frontmatter/auto-block regexes.
const readText = (file) => fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");
// Generated content lives between <!-- auto:NAME --> ... <!-- /auto:NAME --> markers.
// Everything outside the markers is written by Claude or by hand and is preserved.
function writeAuto(file, name, content, template) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const block = `<!-- auto:${name} -->\n${content.trim()}\n<!-- /auto:${name} -->`;
  let text = fs.existsSync(file) ? readText(file) : template.replace(`{{${name}}}`, block);
  const re = new RegExp(`<!-- auto:${name} -->[\\s\\S]*?<!-- /auto:${name} -->`);
  text = re.test(text) ? text.replace(re, () => block) : text.trimEnd() + "\n\n" + block + "\n";
  fs.writeFileSync(file, text, "utf8");
}
const yaml = (o) => "---\n" + Object.entries(o).map(([k, v]) => `${k}: ${JSON.stringify(v ?? "")}`).join("\n") + "\n---\n";
const authorSlug = (a) => slugify(a.trim());
const authors = (b) => (b.author || "").split(";").map((s) => s.trim()).filter(Boolean);
const stars = (r) => (r ? "★".repeat(r) + "☆".repeat(5 - r) : "");

export function syncBookPage(b) {
  const file = path.join(WIKI, "books", b.id + ".md");
  const fm = yaml({ title: b.title, author: b.author, status: b.status, rating: b.rating, year: b.year, language: b.language,
    isbn: (b.isbn || []).join("; "), topics: b.topics || [], dateFinished: b.dateFinished, updated: today() });
  const auto = [
    `# ${b.title}`, "",
    `**Avtor:** ${authors(b).map((a) => `[[authors/${authorSlug(a)}|${a}]]`).join(", ") || "—"}  `,
    `**Status:** ${STATUS_SL[b.status]}${b.rating ? " · " + stars(b.rating) : ""}${b.dateFinished ? " · prebrano " + b.dateFinished : ""}  `,
    `**Izdaja:** ${[b.publisher, b.year, b.language, b.format, b.pages && b.pages + " str."].filter(Boolean).join(" · ") || "—"}  `,
    `**ISBN:** ${(b.isbn || []).join(", ") || "—"}  `,
    `**Teme:** ${(b.topics || []).map((t) => `[[topics/${t}]]`).join(", ") || "—"}`,
    b.description ? `\n## Opis\n\n${b.description}` : "",
    b.subjects?.length ? `\n**Ključne besede:** ${b.subjects.join(", ")}` : "",
    b.notes || b.verification ? `\n> Bibliografija: ${[b.verification, b.notes, b.url].filter(Boolean).join(" — ")}` : "",
    b.myNotes ? `\n## Kratek zapis (iz aplikacije)\n\n${b.myNotes}` : "",
  ].filter((x) => x !== "").join("\n");
  const text = fs.existsSync(file) ? readText(file).replace(/^---\n[\s\S]*?\n---\n/, "") : null;
  if (text !== null) fs.writeFileSync(file, fm + text, "utf8");
  writeAuto(file, "book", auto, fm + "{{book}}\n\n## Zapiski\n\n_Prostor za povzetke, citate in misli. Ta del sinhronizacija ne prepiše._\n");
}

export function removeBookPage(b) {
  const file = path.join(WIKI, "books", b.id + ".md");
  if (!fs.existsSync(file)) return;
  const arch = path.join(WIKI, "_archive");
  fs.mkdirSync(arch, { recursive: true });
  fs.renameSync(file, path.join(arch, b.id + ".md")); // keep notes, never destroy wiki content
}

const bookLine = (b) => `- [[books/${b.id}|${b.title}]] — ${b.author || "?"} · ${STATUS_SL[b.status]}${b.rating ? " " + stars(b.rating) : ""}`;

export function syncIndexes(books) {
  // authors with their books
  const byAuthor = {};
  books.forEach((b) => authors(b).forEach((a) => (byAuthor[a] ||= []).push(b)));
  for (const [a, bs] of Object.entries(byAuthor))
    writeAuto(path.join(WIKI, "authors", authorSlug(a) + ".md"), "books", bs.map(bookLine).join("\n"),
      `# ${a}\n\n## Knjige v knjižnici\n\n{{books}}\n\n## O avtorju\n\n_Še ni zapisano._\n`);
  // topics
  const byTopic = {};
  books.forEach((b) => (b.topics || []).forEach((t) => (byTopic[t] ||= []).push(b)));
  for (const [t, bs] of Object.entries(byTopic))
    writeAuto(path.join(WIKI, "topics", t + ".md"), "books", bs.map(bookLine).join("\n"), `# ${t}\n\n## Knjige\n\n{{books}}\n`);
  // pages whose books were all deleted: keep the page (it may hold notes), empty its list
  for (const [dir, live] of [["authors", Object.keys(byAuthor).map(authorSlug)], ["topics", Object.keys(byTopic)]]) {
    const d = path.join(WIKI, dir);
    if (fs.existsSync(d)) for (const f of fs.readdirSync(d))
      if (f.endsWith(".md") && !live.includes(f.slice(0, -3))) writeAuto(path.join(d, f), "books", "_(trenutno ni knjig v knjižnici)_", "");
  }
  // index
  const count = (s) => books.filter((b) => b.status === s).length;
  const sec = (s) => `### ${STATUS_SL[s]} (${count(s)})\n\n` + books.filter((b) => b.status === s)
    .sort((a, b) => a.title.localeCompare(b.title, "sl")).map(bookLine).join("\n");
  const auto = [
    `_Samodejno posodobljeno ${today()} · ${books.length} knjig · ${Object.keys(byAuthor).length} avtorjev · ${Object.keys(byTopic).length} tem_`, "",
    "## Teme", "", Object.keys(byTopic).sort().map((t) => `- [[topics/${t}]] (${byTopic[t].length})`).join("\n"), "",
    "## Avtorji z več knjigami", "", Object.entries(byAuthor).filter(([, v]) => v.length > 1).sort((a, b) => b[1].length - a[1].length)
      .map(([a, v]) => `- [[authors/${authorSlug(a)}|${a}]] (${v.length})`).join("\n"), "",
    "## Knjige", "", ...STATUSES.filter(count).map(sec),
  ].join("\n");
  writeAuto(path.join(WIKI, "index.md"), "index", auto, "# Knjižni wiki — kazalo\n\n{{index}}\n");
}

export function appendLog(kind, title, lines = []) {
  const file = path.join(WIKI, "log.md");
  const entry = `\n## [${today()}] ${kind} | ${title}\n${lines.length ? "\n" + lines.join("\n") + "\n" : ""}`;
  fs.appendFileSync(file, entry, "utf8");
}
