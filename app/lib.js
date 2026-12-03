// Shared logic: data store, Open Library lookups, store links, wiki sync.
// No dependencies (Node 18+ for global fetch).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DATA = path.join(ROOT, "data", "books.json");
const RECS = path.join(ROOT, "data", "recommendations.json");
const WIKI = path.join(ROOT, "wiki");

export const STATUSES = ["reading", "want", "read", "abandoned"];
export const STATUS_SL = { reading: "V branju", want: "Čakalna lista", read: "Prebrano", abandoned: "Opuščeno" };

// ---------- data ----------
export function loadBooks() { return JSON.parse(fs.readFileSync(DATA, "utf8")); }
export function saveBooks(books) {
  const tmp = DATA + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(books, null, 2), "utf8");
  fs.renameSync(tmp, DATA);
}
export function loadRecs() { return fs.existsSync(RECS) ? JSON.parse(fs.readFileSync(RECS, "utf8")) : []; }

export function slugify(s) {
  return (s || "knjiga").normalize("NFKD").replace(/[̀-ͯ]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-|-$/g, "").toLowerCase()
    .split("-").slice(0, 6).join("-") || "knjiga";
}
export const today = () => new Date().toISOString().slice(0, 10);
export const norm = (s) => (s || "").toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");

// ---------- where to buy ----------
export const STORES = [
  { id: "emka", name: "Emka (Mladinska knjiga)", kind: "si", url: "https://emka.si/search?q={q}", publisher: /mladinska/i },
  { id: "felix", name: "Felix (Učila)", kind: "si", url: "https://www.felix.si/?s={q}&post_type=product", publisher: /u[čc]ila/i },
  { id: "buca", name: "Buča", kind: "si", url: "https://buca.si/?s={q}&post_type=product", publisher: /bu[čc]a/i },
  { id: "umco", name: "UMco", kind: "si", url: "https://www.umco.si/?s={q}", publisher: /umco/i },
  { id: "modrijan", name: "Modrijan", kind: "si", url: "https://www.modrijan.si/slv/Iskanje?q={q}", publisher: /modrijan/i },
  { id: "libristo", name: "Libristo.si", kind: "si-int", url: "https://www.libristo.si/sl/iskanje?t={q}", isbn: true },
  { id: "amazon", name: "Amazon.de", kind: "amazon", url: "https://www.amazon.de/s?k={q}", isbn: true },
  { id: "cobiss", name: "COBISS+ (izposoja v knjižnici)", kind: "library", url: "https://plus.cobiss.net/cobiss/si/sl/discover?q={q}" },
];

const isbn13 = (b) => (b.isbn || []).map((s) => s.replace(/[^0-9Xx]/g, "")).find((s) => s.length === 13 || s.length === 10) || "";

export function buyLinks(b) {
  const titleQ = encodeURIComponent(b.title.split(":")[0].trim());
  const fullQ = encodeURIComponent(`${b.title.split(":")[0].trim()} ${(b.author || "").split(";")[0]}`.trim());
  const isbn = isbn13(b);
  const slovene = /sloven/i.test(b.language || "");
  const links = STORES.map((s) => ({
    id: s.id, name: s.name, kind: s.kind,
    url: s.url.replace("{q}", s.isbn && isbn ? isbn : s.kind === "si" ? titleQ : fullQ),
    publisherShop: !!(s.publisher && s.publisher.test(b.publisher || "")),
  }));
  // order: publisher's own shop, then SI shops (for Slovenian books) or Libristo (English), then Amazon, then library
  const rank = (l) => (l.publisherShop ? 0 : l.kind === "si" ? (slovene ? 1 : 3) : l.kind === "si-int" ? (slovene ? 4 : 1) : l.kind === "amazon" ? 5 : 6);
  links.sort((a, b2) => rank(a) - rank(b2));
  if (b.url && /emka|amazon|felix|buca|umco|libristo|modrijan/i.test(b.url))
    links.unshift({ id: "saved", name: "Shranjena povezava (" + new URL(b.url).hostname.replace("www.", "") + ")", kind: "saved", url: b.url });
  return links;
}

// ---------- Open Library / Google Books ----------
const UA = { "User-Agent": "knjige-personal-library/1.0 (local app)" };
async function getJSON(url) {
  const r = await fetch(url, { headers: UA, signal: AbortSignal.timeout(15000) });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.json();
}
const OL_FIELDS = "key,title,subtitle,author_name,first_publish_year,isbn,number_of_pages_median,cover_i,subject,language,publisher";

function fromOL(d) {
  return {
    olKey: d.key, title: d.title + (d.subtitle ? ": " + d.subtitle : ""), author: (d.author_name || []).join("; "),
    year: d.first_publish_year ? String(d.first_publish_year) : "", isbn: (d.isbn || []).filter((i) => i.length === 13).slice(0, 3),
    pages: d.number_of_pages_median ? String(d.number_of_pages_median) : "", publisher: (d.publisher || [])[0] || "",
    cover: d.cover_i ? `https://covers.openlibrary.org/b/id/${d.cover_i}-M.jpg` : "",
    subjects: (d.subject || []).filter((s) => s.length < 40 && !/accessible|protected|lending|nyt:|fiction, general/i.test(s)).slice(0, 10),
    source: "Open Library",
  };
}

async function googleSearch(q) {
  const j = await getJSON(`https://www.googleapis.com/books/v1/volumes?maxResults=10&q=${encodeURIComponent(q)}`);
  return (j.items || []).map(({ volumeInfo: v }) => ({
    title: v.title + (v.subtitle ? ": " + v.subtitle : ""), author: (v.authors || []).join("; "),
    year: (v.publishedDate || "").slice(0, 4), publisher: v.publisher || "", pages: v.pageCount ? String(v.pageCount) : "",
    isbn: (v.industryIdentifiers || []).filter((i) => i.type === "ISBN_13").map((i) => i.identifier),
    cover: (v.imageLinks?.thumbnail || "").replace("http://", "https://"), description: v.description || "",
    subjects: v.categories || [], language: v.language === "sl" ? "Slovenian" : v.language === "en" ? "English" : v.language || "",
    source: "Google Books",
  }));
}

export async function searchBooks(q) {
  const isbn = q.replace(/[-\s]/g, "");
  const olq = /^\d{9}[\dXx]$|^\d{13}$/.test(isbn) ? `isbn=${isbn}` : `q=${encodeURIComponent(q)}`;
  let res = [];
  try { res = (await getJSON(`https://openlibrary.org/search.json?${olq}&limit=10&fields=${OL_FIELDS}`)).docs.map(fromOL); } catch {}
  if (res.length < 3) { try { res = res.concat(await googleSearch(/^\d+$/.test(isbn) ? `isbn:${isbn}` : q)); } catch {} }
  return res;
}

async function olDescription(key) {
  try {
    const w = await getJSON(`https://openlibrary.org${key}.json`);
    const d = typeof w.description === "string" ? w.description : w.description?.value || "";
    return d.split(/\n-{3,}|\(\[source\]|\n\n\*\*\*/)[0].trim();
  } catch { return ""; }
}

export async function isbnCover(isbn) {
  const url = `https://covers.openlibrary.org/b/isbn/${isbn}-M.jpg?default=false`;
  try { const r = await fetch(url, { method: "HEAD", headers: UA, redirect: "follow", signal: AbortSignal.timeout(10000) }); return r.ok ? url : ""; } catch { return ""; }
}

/** Fill blank fields of a book from Open Library (then Google Books). Never overwrites user data. */
export async function enrichBook(b) {
  const isbn = isbn13(b);
  let hit = null;
  const tries = [];
  if (isbn) tries.push(`isbn=${isbn}`);
  const byTitle = (t) => `title=${encodeURIComponent(t.split(":")[0])}&author=${encodeURIComponent((b.author || "").split(";")[0])}`;
  tries.push(byTitle(b.title));
  if (b.originalTitle) tries.push(byTitle(b.originalTitle)); // translations: fall back to the original work
  for (const t of tries) {
    try {
      const docs = (await getJSON(`https://openlibrary.org/search.json?${t}&limit=3&fields=${OL_FIELDS}`)).docs;
      if (docs.length) {
        hit = fromOL(docs[0]);
        if (t !== tries[0] && b.originalTitle && t === byTitle(b.originalTitle)) { hit.year = hit.pages = hit.publisher = ""; hit.isbn = []; } // edition data would be wrong
        break;
      }
    } catch {}
  }
  if (!hit) { try { hit = (await googleSearch(isbn ? `isbn:${isbn}` : `intitle:${b.title.split(":")[0]} inauthor:${(b.author || "").split(";")[0]}`))[0]; } catch {} }
  if (!hit) return { book: b, changed: [] };
  if (hit.olKey && !hit.description) hit.description = await olDescription(hit.olKey);
  if (isbn) { const c = await isbnCover(isbn); if (c) hit.cover = c; } // exact edition beats the work's generic cover
  const changed = [];
  for (const k of ["cover", "description", "subjects", "olKey", "pages", "year", "publisher"]) {
    const empty = Array.isArray(b[k]) ? !b[k].length : !b[k];
    const has = Array.isArray(hit[k]) ? hit[k]?.length : hit[k];
    if (empty && has) { b[k] = hit[k]; changed.push(k); }
  }
  if (!b.isbn?.length && hit.isbn?.length) { b.isbn = hit.isbn; changed.push("isbn"); }
  b.enrichedAt = today();
  return { book: b, changed };
}

/** Books similar to b: same author's other works + shared subjects, excluding the library. */
export async function similarBooks(b, books) {
  const have = new Set(books.map((x) => norm(x.title.split(":")[0])));
  const out = [], seen = new Set();
  const push = (r, why) => {
    const k = norm(r.title.split(":")[0]);
    if (!k || have.has(k) || seen.has(k)) return;
    seen.add(k); out.push({ ...r, why });
  };
  const author = (b.author || "").split(";")[0].trim();
  const subj = (b.subjects || []).filter((s) => !/^(nonfiction|history|general|fiction|english)/i.test(s)).slice(0, 2);
  const jobs = [];
  if (author) jobs.push(getJSON(`https://openlibrary.org/search.json?author=${encodeURIComponent(author)}&sort=editions&limit=8&fields=${OL_FIELDS}`)
    .then((j) => j.docs.filter((d) => norm(d.author_name?.[0]) === norm(author)).forEach((d) => push(fromOL(d), `Avtor: ${author}`))).catch(() => {}));
  for (const s of subj) jobs.push(getJSON(`https://openlibrary.org/search.json?subject=${encodeURIComponent(s)}&sort=editions&limit=8&fields=${OL_FIELDS}`)
    .then((j) => j.docs.forEach((d) => push(fromOL(d), `Tema: ${s}`))).catch(() => {}));
  await Promise.all(jobs);
  return out.slice(0, 12);
}

// ---------- wiki sync ----------
// Generated content lives between <!-- auto:NAME --> ... <!-- /auto:NAME --> markers.
// Everything outside the markers is written by Claude or by hand and is preserved.
function writeAuto(file, name, content, template) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const block = `<!-- auto:${name} -->\n${content.trim()}\n<!-- /auto:${name} -->`;
  let text = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : template.replace(`{{${name}}}`, block);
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
  const text = fs.existsSync(file) ? fs.readFileSync(file, "utf8").replace(/^---\n[\s\S]*?\n---\n/, "") : null;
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
