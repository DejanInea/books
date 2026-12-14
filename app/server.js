// Local book library server.  Run:  node app/server.js   → http://localhost:5178
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import {
  ROOT, STATUSES, STATUS_SL, loadBooks, saveBooks, loadRecs, slugify, today, norm,
  buyLinks, searchBooks, enrichBook, similarBooks, syncBookPage, removeBookPage, syncIndexes, appendLog,
} from "./lib.js";

const PORT = Number(process.env.PORT) || 5178;
const MIME = { ".md": "text/markdown; charset=utf-8", ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml", ".json": "application/json; charset=utf-8" };
// Same files GitHub Pages serves: the pages at the root, the frontend, the data JSON and the study wiki pages.
const STATIC_OK = (rel) => rel === "index.html" || rel === "study.html" || rel.startsWith("app/public/") ||
  /^data\/[\w.\/-]+\.json$/.test(rel) || /^wiki\/study\/[\w.\/-]+\.md$/.test(rel);
const EDITABLE = ["title", "originalTitle", "author", "language", "year", "publisher", "format", "isbn", "pages", "source", "url", "notes",
  "status", "rating", "dateStarted", "dateFinished", "cover", "description", "subjects", "topics", "myNotes"];

const send = (res, code, body, type = "application/json; charset=utf-8") => {
  res.writeHead(code, { "Content-Type": type, "Cache-Control": "no-store" });
  res.end(typeof body === "string" || Buffer.isBuffer(body) ? body : JSON.stringify(body));
};
const readBody = (req) => new Promise((ok, fail) => {
  let s = ""; req.on("data", (c) => { s += c; if (s.length > 1e6) req.destroy(); });
  req.on("end", () => { try { ok(s ? JSON.parse(s) : {}); } catch (e) { fail(e); } });
});
const withLinks = (b) => ({ ...b, buy: buyLinks(b) });

function clean(input, base = {}) {
  const b = { ...base };
  for (const k of EDITABLE) if (k in input) b[k] = input[k];
  if (typeof b.isbn === "string") b.isbn = b.isbn.split(/[;,]/).map((s) => s.trim()).filter(Boolean);
  for (const k of ["subjects", "topics"]) if (typeof b[k] === "string") b[k] = b[k].split(",").map((s) => s.trim()).filter(Boolean);
  if (!STATUSES.includes(b.status)) b.status = "want";
  b.rating = b.rating ? Math.max(1, Math.min(5, Number(b.rating))) : null;
  b.title = String(b.title || "").trim();
  return b;
}

// status transitions stamp dates automatically
function stampStatus(prev, b) {
  if (prev === b.status) return;
  if (b.status === "reading" && !b.dateStarted) b.dateStarted = today();
  if (b.status === "read" && !b.dateFinished) b.dateFinished = today();
}

function persist(books, changed) {
  saveBooks(books);
  try { if (changed) syncBookPage(changed); syncIndexes(books); } catch (e) { console.error("wiki sync:", e.message); }
}

const csvCell = (v) => `"${String(Array.isArray(v) ? v.join("; ") : v ?? "").replace(/"/g, '""')}"`;

async function api(req, res, url) {
  const parts = url.pathname.split("/").filter(Boolean).slice(1); // after "api"
  const books = loadBooks();
  const find = (id) => books.find((b) => b.id === id);

  if (parts[0] === "books" && parts.length === 1) {
    if (req.method === "GET") return send(res, 200, books.map(withLinks));
    if (req.method === "POST") {
      const b = clean(await readBody(req));
      if (!b.title) return send(res, 400, { error: "Naslov je obvezen" });
      if (books.some((x) => norm(x.title) === norm(b.title))) return send(res, 409, { error: "Knjiga je že na seznamu" });
      let id = slugify(b.title); while (find(id)) id += "-2";
      const book = { id, author: "", language: "", year: "", publisher: "", format: "", isbn: [], pages: "", source: "", url: "",
        notes: "", verification: "", topics: [], rating: null, dateAdded: today(), dateStarted: "", dateFinished: "",
        cover: "", description: "", subjects: [], olKey: "", myNotes: "", ...b };
      stampStatus(null, book);
      books.push(book); persist(books, book);
      appendLog("app", `dodana: ${book.title}`, [`- Status: ${STATUS_SL[book.status]}`]);
      return send(res, 201, withLinks(book));
    }
  }

  if (parts[0] === "books" && parts[1]) {
    const b = find(parts[1]);
    if (!b) return send(res, 404, { error: "Ni najdeno" });
    if (parts[2] === "enrich" && req.method === "POST") {
      const { changed } = await enrichBook(b);
      persist(books, b);
      if (changed.length) appendLog("enrich", b.title, [`- Dopolnjeno iz Open Library/Google Books: ${changed.join(", ")}`]);
      return send(res, 200, { book: withLinks(b), changed });
    }
    if (parts[2] === "similar") return send(res, 200, await similarBooks(b, books));
    if (req.method === "GET") return send(res, 200, withLinks(b));
    if (req.method === "PUT") {
      const prev = b.status;
      const upd = clean(await readBody(req), b);
      stampStatus(prev, upd);
      Object.assign(b, upd); persist(books, b);
      if (prev !== b.status) appendLog("app", `${b.title}`, [`- Status: ${STATUS_SL[prev]} → ${STATUS_SL[b.status]}`]);
      return send(res, 200, withLinks(b));
    }
    if (req.method === "DELETE") {
      books.splice(books.indexOf(b), 1);
      persist(books, null); removeBookPage(b);
      appendLog("app", `izbrisana: ${b.title}`, ["- Wiki stran premaknjena v wiki/_archive/"]);
      return send(res, 200, { ok: true });
    }
  }

  if (parts[0] === "search") return send(res, 200, await searchBooks(url.searchParams.get("q") || ""));

  if (parts[0] === "recommendations") {
    const have = new Set(books.map((b) => norm(b.title.split(":")[0])));
    const recs = loadRecs().filter((r) => !have.has(norm(r.title.split(":")[0])))
      .map((r) => ({ ...r, buy: buyLinks({ ...r, isbn: r.isbn || [] }) }));
    return send(res, 200, recs);
  }

  if (parts[0] === "export.csv") {
    const cols = ["status", "title", "author", "language", "year", "publisher", "format", "isbn", "pages", "rating", "dateAdded", "dateStarted", "dateFinished", "topics", "url", "notes", "myNotes"];
    const rows = books.map((b) => cols.map((c) => csvCell(c === "status" ? STATUS_SL[b.status] : b[c])).join(","));
    res.writeHead(200, { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="knjige-${today()}.csv"` });
    return res.end("﻿" + [cols.join(","), ...rows].join("\r\n"));
  }

  send(res, 404, { error: "Neznan API" });
}

http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  try {
    if (url.pathname.startsWith("/api/")) return await api(req, res, url);
    const rel = url.pathname === "/" ? "index.html" : decodeURIComponent(url.pathname).replace(/^\/+/, "");
    const file = path.join(ROOT, rel);
    if (!STATIC_OK(rel) || rel.includes("..") || !fs.existsSync(file)) return send(res, 404, "Not found", "text/plain");
    send(res, 200, fs.readFileSync(file), MIME[path.extname(file)] || "application/octet-stream");
  } catch (e) {
    console.error(e);
    send(res, 500, { error: e.message });
  }
}).listen(PORT, "127.0.0.1", () => console.log(`Knjižnica: http://localhost:${PORT}`));
