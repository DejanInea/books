// Moja knjižnica — frontend (no build step)
const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// ---------- i18n ----------
const I18N = {
  sl: {
    study: "📘 Študij", studyGuide: "Študijski vodič", exportJson: "Izvozi JSON", reset: "Ponastavi na podatke iz GitHuba",
    staticNote: "Spletna različica: spremembe se shranijo v tem brskalniku. Za trajno shranjevanje uporabi <b>Izvozi JSON</b> in datoteko zamenjaj z data/books.json (ali mi jo pošlji).",
    staticChanged: "Imaš lokalne spremembe, ki so shranjene samo v tem brskalniku. <b>Izvozi JSON</b> → zamenjaj data/books.json v repozitoriju, da jih ohraniš.",
    appTitle: "Moja knjižnica", searchPh: "Išči po naslovu, avtorju, temi …", add: "+ Dodaj knjigo", export: "Izvozi CSV",
    all: "Vse", reading: "V branju", want: "Čakalna lista", read: "Prebrano", abandoned: "Opuščeno", recs: "Priporočila",
    allTopics: "Vse teme", allLangs: "Vsi jeziki", sortTitle: "Naslov A–Ž", sortAuthor: "Avtor A–Ž", sortAdded: "Nazadnje dodane",
    sortFinished: "Nazadnje prebrane", sortRating: "Ocena", sortYear: "Leto izida",
    books: "knjig", pagesRead: "prebranih strani", empty: "Ni knjig, ki bi ustrezale filtru.",
    author: "Avtor", title: "Naslov", originalTitle: "Izvirni naslov", language: "Jezik", year: "Leto", publisher: "Založba", format: "Vrsta",
    isbn: "ISBN", pages: "Strani", status: "Status", url: "Povezava", notes: "Bibliografske opombe", description: "Opis", subjects: "Ključne besede",
    topics: "Teme (wiki)", cover: "Naslovnica (URL)", myNotes: "Moji zapiski", dateStarted: "Začeto", dateFinished: "Prebrano dne", dateAdded: "Dodano",
    rating: "Ocena", whereBuy: "Kje kupiti / izposoditi", similar: "Podobne knjige", loadSimilar: "Poišči podobne",
    enrich: "Dopolni podatke", edit: "Uredi", delete: "Izbriši", save: "Shrani", cancel: "Prekliči",
    confirmDel: "Res izbrišem »{t}«? (Wiki stran se premakne v arhiv.)", deleted: "Izbrisano", saved: "Shranjeno",
    enriched: "Dopolnjeno: {f}", nothingNew: "Ni novih podatkov", addTitle: "Dodaj knjigo",
    lookupPh: "Naslov, avtor ali ISBN — podatki iz Open Library", find: "Poišči", searching: "Iščem …", noResults: "Ni zadetkov — vpiši ročno.",
    addWant: "+ Na čakalno listo", added: "Dodano na seznam", fromOriginal: "opis izvirnika",
    recsIntro: "Izbor, ki ga vzdržuje Claude na podlagi tvoje knjižnice in wikija (data/recommendations.json). Že dodane knjige so skrite.",
    unverified: "nepreverjeno", needsCheck: "Za nadaljnje preverjanje", loading: "Nalagam …", publisherShop: "založnik",
    kind_si: "SI", "kind_si-int": "SI · tuje", kind_amazon: "tujina", kind_library: "knjižnica", kind_saved: "",
  },
  en: {
    study: "📘 Study", studyGuide: "Study guide", exportJson: "Export JSON", reset: "Reset to GitHub data",
    staticNote: "Web version: changes are saved in this browser. To keep them permanently, use <b>Export JSON</b> and replace data/books.json (or send it to Claude).",
    staticChanged: "You have changes stored only in this browser. <b>Export JSON</b> → replace data/books.json in the repo to keep them.",
    appTitle: "My Library", searchPh: "Search title, author, topic …", add: "+ Add book", export: "Export CSV",
    all: "All", reading: "Reading", want: "Want to read", read: "Read", abandoned: "Abandoned", recs: "Recommendations",
    allTopics: "All topics", allLangs: "All languages", sortTitle: "Title A–Z", sortAuthor: "Author A–Z", sortAdded: "Recently added",
    sortFinished: "Recently finished", sortRating: "Rating", sortYear: "Year published",
    books: "books", pagesRead: "pages read", empty: "No books match the filter.",
    author: "Author", title: "Title", originalTitle: "Original title", language: "Language", year: "Year", publisher: "Publisher", format: "Format",
    isbn: "ISBN", pages: "Pages", status: "Status", url: "Link", notes: "Bibliographic notes", description: "Description", subjects: "Subjects",
    topics: "Topics (wiki)", cover: "Cover (URL)", myNotes: "My notes", dateStarted: "Started", dateFinished: "Finished", dateAdded: "Added",
    rating: "Rating", whereBuy: "Where to buy / borrow", similar: "Similar books", loadSimilar: "Find similar",
    enrich: "Fetch info", edit: "Edit", delete: "Delete", save: "Save", cancel: "Cancel",
    confirmDel: "Delete “{t}”? (Its wiki page is moved to the archive.)", deleted: "Deleted", saved: "Saved",
    enriched: "Filled: {f}", nothingNew: "No new info found", addTitle: "Add a book",
    lookupPh: "Title, author or ISBN — data from Open Library", find: "Search", searching: "Searching …", noResults: "No results — enter manually.",
    addWant: "+ Want to read", added: "Added to library", fromOriginal: "original edition's blurb",
    recsIntro: "Curated by Claude from your library and wiki (data/recommendations.json). Books you already have are hidden.",
    unverified: "unverified", needsCheck: "Needs checking", loading: "Loading …", publisherShop: "publisher",
    kind_si: "SI", "kind_si-int": "SI · intl", kind_amazon: "abroad", kind_library: "library", kind_saved: "",
  },
};
let lang = localStorage.getItem("lang") || "sl";
const t = (k, vars = {}) => (I18N[lang][k] ?? k).replace(/\{(\w+)\}/g, (_, v) => vars[v] ?? "");
const TOPIC_NAMES = {
  "mozgani-nevroznanost": ["Možgani in nevroznanost", "Brain & neuroscience"], "psihologija-custva": ["Psihologija in čustva", "Psychology & emotions"],
  "odnosi-manipulacija": ["Odnosi in manipulacija", "Relationships & manipulation"], "uspeh-delo-ucenje": ["Uspeh, delo, učenje", "Success, work, learning"],
  "razmisljanje-racionalnost": ["Razmišljanje in racionalnost", "Thinking & rationality"], "izvor-zivljenja-biologija": ["Izvor življenja, biologija", "Origins of life, biology"],
  "fizika-kozmologija": ["Fizika in kozmologija", "Physics & cosmology"], "druzba-zgodovina-institucije": ["Družba, zgodovina, institucije", "Society, history, institutions"],
  "sistemsko-razmisljanje": ["Sistemsko razmišljanje", "Systems thinking"], "ai-tehnologija": ["UI in tehnologija", "AI & technology"],
  "distopija-politika": ["Distopija in politika", "Dystopia & politics"],
};
const topicName = (s) => (TOPIC_NAMES[s] || [s, s])[lang === "sl" ? 0 : 1];
const STATUSES = ["reading", "want", "read", "abandoned"];

// Books with a study section (generated by tools/study/build.mjs).
const STUDY = new Set();
fetch("data/study/index.json", { cache: "no-cache" }).then((r) => (r.ok ? r.json() : [])).then((l) => l.forEach((x) => STUDY.add(x.id))).catch(() => {});

// ---------- state ----------
let books = [];
let state = { tab: "all", q: "", topic: "", lang: "", sort: "title" };
// Two modes: SERVER (node app/server.js — saves to data/books.json + wiki) and STATIC (GitHub Pages —
// data/books.json is the starting point, changes are kept in this browser's localStorage).
let STATIC = false;
const serverApi = async (path, opts = {}) => {
  const r = await fetch("api/" + path, { headers: { "Content-Type": "application/json" }, ...opts, body: opts.body && JSON.stringify(opts.body) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || r.statusText);
  return j;
};
const api = (path, opts) => (STATIC ? staticApi(path, opts || {}) : serverApi(path, opts));

// ---------- static mode (browser-only) ----------
const LS = "knjige.v1";
let store = null; // { books: [...], deleted: [ids], changed: bool }
const saveStore = () => localStorage.setItem(LS, JSON.stringify(store));
const withLinks = (b) => ({ ...b, buy: S.buyLinks(b) });
let S = null; // shared.js module
async function initStatic() {
  S = await import("./shared.js");
  const repo = await (await fetch("data/books.json", { cache: "no-cache" })).json();
  store = JSON.parse(localStorage.getItem(LS) || "null") || { books: [], deleted: [], changed: false };
  if (!store.changed) store.books = repo; // nothing edited here yet: always show the repo's latest data
  else { // keep local edits, but pick up books added to the repo since
    const have = new Set(store.books.map((b) => b.id));
    repo.forEach((b) => { if (!have.has(b.id) && !store.deleted.includes(b.id)) store.books.push(b); });
  }
  saveStore();
}
const EDITABLE = ["title", "originalTitle", "author", "language", "year", "publisher", "format", "isbn", "pages", "source", "url", "notes",
  "status", "rating", "dateStarted", "dateFinished", "cover", "description", "subjects", "topics", "myNotes"];
function cleanBook(input, base = {}) {
  const b = { ...base };
  for (const k of EDITABLE) if (k in input) b[k] = input[k];
  if (typeof b.isbn === "string") b.isbn = b.isbn.split(/[;,]/).map((s) => s.trim()).filter(Boolean);
  for (const k of ["subjects", "topics"]) if (typeof b[k] === "string") b[k] = b[k].split(",").map((s) => s.trim()).filter(Boolean);
  if (!STATUSES.includes(b.status)) b.status = "want";
  b.rating = b.rating ? Math.max(1, Math.min(5, Number(b.rating))) : null;
  b.title = String(b.title || "").trim();
  return b;
}
function stamp(prev, b) {
  if (prev === b.status) return;
  if (b.status === "reading" && !b.dateStarted) b.dateStarted = S.today();
  if (b.status === "read" && !b.dateFinished) b.dateFinished = S.today();
}
async function staticApi(path, { method = "GET", body } = {}) {
  const [p, qs] = path.split("?");
  const parts = p.split("/");
  const list = store.books;
  const find = (id) => list.find((b) => b.id === id);
  const commit = () => { store.changed = true; saveStore(); renderStaticNote(); };
  if (p === "books" && method === "GET") return list.map(withLinks);
  if (p === "books" && method === "POST") {
    const b = cleanBook(body);
    if (!b.title) throw new Error(t("title") + "?");
    if (list.some((x) => S.norm(x.title) === S.norm(b.title))) throw new Error("Knjiga je že na seznamu");
    let id = S.slugify(b.title); while (find(id)) id += "-2";
    const book = { id, author: "", language: "", year: "", publisher: "", format: "", isbn: [], pages: "", source: "", url: "", notes: "", verification: "",
      topics: [], rating: null, dateAdded: S.today(), dateStarted: "", dateFinished: "", cover: "", description: "", subjects: [], olKey: "", myNotes: "", ...b };
    stamp(null, book); list.push(book); store.deleted = store.deleted.filter((d) => d !== id); commit();
    return withLinks(book);
  }
  if (parts[0] === "books" && parts[1]) {
    const b = find(parts[1]);
    if (!b) throw new Error("404");
    if (parts[2] === "enrich") { const { changed } = await S.enrichBook(b); commit(); return { book: withLinks(b), changed }; }
    if (parts[2] === "similar") return S.similarBooks(b, list);
    if (method === "PUT") { const prev = b.status; const u = cleanBook(body, b); stamp(prev, u); Object.assign(b, u); commit(); return withLinks(b); }
    if (method === "DELETE") { list.splice(list.indexOf(b), 1); store.deleted.push(b.id); commit(); return { ok: true }; }
    return withLinks(b);
  }
  if (p === "search") return S.searchBooks(new URLSearchParams(qs).get("q") || "");
  if (p === "recommendations") {
    const have = new Set(list.map((b) => S.norm(b.title.split(":")[0])));
    const recs = await (await fetch("data/recommendations.json", { cache: "no-cache" })).json();
    return recs.filter((r) => !have.has(S.norm(r.title.split(":")[0]))).map((r) => ({ ...r, buy: S.buyLinks({ ...r, isbn: r.isbn || [] }) }));
  }
  throw new Error("Unknown " + path);
}
function renderStaticNote() {
  const el = $("#staticNote");
  el.hidden = !STATIC;
  if (STATIC) el.innerHTML = t(store.changed ? "staticChanged" : "staticNote") + (store.changed ? ` <button id="resetBtn" class="ghost">${t("reset")}</button>` : "");
  $("#exportJsonBtn").hidden = !STATIC;
}
function download(name, text, type) {
  const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(new Blob([text], { type })), download: name });
  a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function exportCsv() {
  if (!STATIC) return (location.href = "api/export.csv");
  const cols = ["status", "title", "author", "language", "year", "publisher", "format", "isbn", "pages", "rating", "dateAdded", "dateStarted", "dateFinished", "topics", "url", "notes", "myNotes"];
  const cell = (v) => `"${String(Array.isArray(v) ? v.join("; ") : v ?? "").replace(/"/g, '""')}"`;
  const rows = store.books.map((b) => cols.map((c) => cell(c === "status" ? S.STATUS_SL[b.status] : b[c])).join(","));
  download(`knjige-${S.today()}.csv`, "﻿" + [cols.join(","), ...rows].join("\r\n"), "text/csv");
}
const toast = (msg) => { const el = $("#toast"); el.textContent = msg; el.hidden = false; clearTimeout(toast.h); toast.h = setTimeout(() => (el.hidden = true), 2400); };

// ---------- covers ----------
const hue = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7);
function coverHTML(b, flag = "") {
  const ph = `<div class="ph" style="background:hsl(${hue(b.title)} 35% 38%)">${esc(b.title.split(":")[0])}<small>${esc((b.author || "").split(";")[0])}</small></div>`;
  const img = b.cover ? `<img loading="lazy" alt="" src="${esc(b.cover)}" onerror="this.replaceWith(document.createRange().createContextualFragment(this.dataset.ph))" data-ph="${esc(ph)}">` : ph;
  return `<div class="cover">${img}${flag}</div>`;
}
const starStr = (r) => (r ? "★".repeat(r) + "☆".repeat(5 - r) : "");

// ---------- render: chrome ----------
function applyI18n() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-t]").forEach((el) => (el.textContent = t(el.dataset.t)));
  document.querySelectorAll("[data-tp]").forEach((el) => (el.placeholder = t(el.dataset.tp)));
  $("#langBtn").textContent = lang === "sl" ? "EN" : "SL";
  document.title = t("appTitle");
}
function renderTabs() {
  const n = (s) => books.filter((b) => b.status === s).length;
  const tabs = [["all", books.length], ...STATUSES.map((s) => [s, n(s)]).filter(([s, c]) => c || s !== "abandoned"), ["recs", ""]];
  $("#tabs").innerHTML = tabs.map(([k, c]) => `<button data-tab="${k}" class="${state.tab === k ? "on" : ""}">${t(k)}<span class="n">${c}</span></button>`).join("");
}
function renderFilters() {
  const topics = [...new Set(books.flatMap((b) => b.topics || []))].sort((a, b) => topicName(a).localeCompare(topicName(b)));
  const langs = [...new Set(books.map((b) => b.language).filter(Boolean))].sort();
  $("#topicSel").innerHTML = `<option value="">${t("allTopics")}</option>` + topics.map((x) => `<option value="${x}" ${state.topic === x ? "selected" : ""}>${esc(topicName(x))}</option>`).join("");
  $("#langSel").innerHTML = `<option value="">${t("allLangs")}</option>` + langs.map((x) => `<option ${state.lang === x ? "selected" : ""}>${esc(x)}</option>`).join("");
  $("#sortSel").innerHTML = [["title", "sortTitle"], ["author", "sortAuthor"], ["added", "sortAdded"], ["finished", "sortFinished"], ["rating", "sortRating"], ["year", "sortYear"]]
    .map(([v, k]) => `<option value="${v}" ${state.sort === v ? "selected" : ""}>${t(k)}</option>`).join("");
}

// ---------- render: library ----------
const fold = (s) => (s || "").toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "");
function filtered() {
  const q = fold(state.q);
  let list = books.filter((b) =>
    (state.tab === "all" || b.status === state.tab) &&
    (!state.topic || (b.topics || []).includes(state.topic)) &&
    (!state.lang || b.language === state.lang) &&
    (!q || fold([b.title, b.originalTitle, b.author, b.publisher, (b.topics || []).map(topicName).join(" "), (b.subjects || []).join(" "), (b.isbn || []).join(" ")].join(" ")).includes(q)));
  const cmp = {
    title: (a, b) => a.title.localeCompare(b.title, "sl"),
    author: (a, b) => (a.author || "~").localeCompare(b.author || "~", "sl"),
    added: (a, b) => (b.dateAdded || "").localeCompare(a.dateAdded || ""),
    finished: (a, b) => (b.dateFinished || "").localeCompare(a.dateFinished || ""),
    rating: (a, b) => (b.rating || 0) - (a.rating || 0),
    year: (a, b) => (Number(b.year) || 0) - (Number(a.year) || 0),
  }[state.sort];
  return list.sort(cmp);
}
function renderLibrary() {
  const list = filtered();
  const read = books.filter((b) => b.status === "read");
  const pages = read.reduce((s, b) => s + (parseInt(b.pages) || 0), 0);
  $("#stats").innerHTML = `<b>${list.length}</b> ${t("books")} · <b>${read.length}</b> ${t("read").toLowerCase()} · <b>${pages.toLocaleString(lang)}</b> ${t("pagesRead")}`;
  $("#grid").innerHTML = list.length ? list.map((b) => `
    <article class="card" data-id="${esc(b.id)}" tabindex="0">
      ${coverHTML(b, b.verification === "Za nadaljnje preverjanje" ? `<span class="flag">${t("unverified")}</span>` : "")}
      <div class="meta">
        <div class="t">${esc(b.title)}</div>
        <div class="a">${esc(b.author || "—")}</div>
        <div class="row"><span class="pill ${b.status}">${t(b.status)}</span><span class="stars">${starStr(b.rating)}</span></div>
      </div>
    </article>`).join("") : `<div class="empty">${t("empty")}</div>`;
}

// ---------- render: recommendations ----------
async function renderRecs() {
  $("#recs").innerHTML = `<p class="muted">${t("loading")}</p>`;
  const recs = await api("recommendations");
  const groups = {};
  recs.forEach((r) => (groups[r.topic] ||= []).push(r));
  $("#recs").innerHTML = Object.entries(groups).map(([topic, rs]) => `
    <div class="rec-group"><h2>${esc(topicName(topic))}</h2><div class="rec-list">
    ${rs.map((r, i) => `<div class="rec">
        <div class="t">${esc(r.title)}</div><div class="a">${esc(r.author)}</div>
        <p>${esc(r.why)}</p>
        <div class="foot"><div class="buy">${buyHTML(r.buy, 3)}</div>
        <button class="primary" data-addrec='${esc(JSON.stringify({ title: r.title, author: r.author, language: r.language, topics: [r.topic], notes: "Priporočilo: " + r.why }))}'>${t("addWant")}</button></div>
      </div>`).join("")}
    </div></div>`).join("");
}

function buyHTML(links, max = 99) {
  return (links || []).slice(0, max).map((l, i) =>
    `<a target="_blank" rel="noopener" class="${l.kind} ${i === 0 ? "best" : ""}" href="${esc(l.url)}">${esc(l.name)}${l.publisherShop ? `<span class="k">${t("publisherShop")}</span>` : l.kind !== "saved" ? `<span class="k">${t("kind_" + l.kind)}</span>` : ""}</a>`).join("");
}

// ---------- detail ----------
let current = null, editing = false;
function openDetail(id) {
  current = books.find((b) => b.id === id); editing = false;
  renderDetail(); $("#detail").showModal();
}
function fact(k, v) { return v ? `<dt>${t(k)}</dt><dd>${v}</dd>` : ""; }
function renderDetail() {
  const b = current;
  if (editing) return renderEdit();
  $("#detailBody").innerHTML = `
    <div class="sheet-head"><span class="muted">${esc((b.topics || []).map(topicName).join(" · "))}</span><button class="x" data-close>×</button></div>
    <div class="d-body">
      ${coverHTML(b)}
      <div class="d-main">
        <h2>${esc(b.title)}</h2>
        <div class="by">${esc(b.author || "—")}${b.originalTitle ? ` · <i>${esc(b.originalTitle)}</i>` : ""}</div>
        ${STUDY.has(b.id) ? `<p><a class="btn primary" href="study.html#/b/${esc(b.id)}">📘 ${t("studyGuide")}</a></p>` : ""}
        <div class="seg">${STATUSES.map((s) => `<button data-status="${s}" class="${b.status === s ? "on" : ""}">${t(s)}</button>`).join("")}</div>
        <div class="stars">${[1, 2, 3, 4, 5].map((n) => `<button data-rate="${n}" class="${(b.rating || 0) >= n ? "on" : ""}" aria-label="${n}">★</button>`).join("")}</div>
        <dl class="facts">
          ${fact("publisher", esc(b.publisher))}${fact("year", esc(b.year))}${fact("language", esc(b.language))}${fact("format", esc(b.format))}
          ${fact("pages", esc(b.pages))}${fact("isbn", esc((b.isbn || []).join(", ")))}
          ${fact("dateStarted", esc(b.dateStarted))}${fact("dateFinished", esc(b.dateFinished))}${fact("dateAdded", esc(b.dateAdded))}
          ${fact("notes", esc([b.verification, b.notes].filter(Boolean).join(" — ")))}
          ${fact("url", b.url ? `<a href="${esc(b.url)}" target="_blank" rel="noopener">${esc(new URL(b.url).hostname)}</a>` : "")}
        </dl>
        ${b.description ? `<h3>${t("description")}${b.originalTitle && /sloven/i.test(b.language) ? ` <span class="muted">(${t("fromOriginal")})</span>` : ""}</h3><div class="desc">${esc(b.description)}</div>` : ""}
        ${b.subjects?.length ? `<div class="chips">${b.subjects.map((s) => `<span class="chip">${esc(s)}</span>`).join("")}</div>` : ""}
        <h3>${t("whereBuy")}</h3><div class="buy">${buyHTML(b.buy)}</div>
        <h3>${t("myNotes")}</h3><textarea id="myNotes">${esc(b.myNotes)}</textarea>
        <div class="actions">
          <button id="saveNotes">${t("save")}</button>
          <button id="enrichBtn">${t("enrich")}</button>
          <button id="editBtn">${t("edit")}</button>
          <button id="simBtn">${t("loadSimilar")}</button>
          <button id="delBtn" class="danger">${t("delete")}</button>
        </div>
      </div>
    </div>
    <div class="d-extra" id="simBox"></div>`;
}
const FIELDS = ["title", "originalTitle", "author", "status", "language", "year", "publisher", "format", "isbn", "pages", "dateStarted", "dateFinished", "url", "cover", "topics", "subjects", "notes", "description"];
const WIDE = ["title", "url", "cover", "subjects", "notes", "description"];
function fieldsHTML(b) {
  return FIELDS.map((k) => {
    const v = Array.isArray(b[k]) ? b[k].join(k === "isbn" ? "; " : ", ") : b[k] ?? "";
    let input = `<input name="${k}" value="${esc(v)}" ${k === "title" ? "required" : ""} ${k.startsWith("date") ? 'type="date"' : ""}>`;
    if (k === "status") input = `<select name="status">${STATUSES.map((s) => `<option value="${s}" ${b.status === s ? "selected" : ""}>${t(s)}</option>`).join("")}</select>`;
    if (k === "description") input = `<textarea name="${k}">${esc(v)}</textarea>`;
    if (k === "topics") input += `<small>${Object.keys(TOPIC_NAMES).join(", ")}</small>`;
    return `<label class="${WIDE.includes(k) ? "wide" : ""}">${t(k)}${input}</label>`;
  }).join("");
}
function renderEdit() {
  $("#detailBody").innerHTML = `<form id="editForm">
    <div class="sheet-head"><h2>${t("edit")}</h2><button type="button" class="x" data-close>×</button></div>
    <div class="form-grid">${fieldsHTML(current)}</div>
    <div class="sheet-foot"><button type="button" id="cancelEdit">${t("cancel")}</button><button class="primary">${t("save")}</button></div></form>`;
}
async function update(patch, msg = t("saved")) {
  const nb = await api("books/" + current.id, { method: "PUT", body: patch });
  books[books.findIndex((b) => b.id === nb.id)] = current = nb;
  renderDetail(); refresh(); toast(msg);
}
async function addBook(data) {
  const nb = await api("books", { method: "POST", body: data });
  books.push(nb); refresh(); toast(t("added"));
  return nb;
}
async function loadSimilar() {
  $("#simBox").innerHTML = `<h3>${t("similar")}</h3><p class="muted">${t("loading")}</p>`;
  const sims = await api(`books/${current.id}/similar`);
  $("#simBox").innerHTML = `<h3>${t("similar")}</h3>` + (sims.length ? `<div class="sim">${sims.map((s) => `
    <div class="s">${coverHTML(s)}<b>${esc(s.title)}</b><span class="muted">${esc(s.author)} · ${esc(s.year)}</span><span class="muted">${esc(s.why)}</span>
    <button data-addsim='${esc(JSON.stringify({ title: s.title, author: s.author, year: s.year, isbn: s.isbn, cover: s.cover, subjects: s.subjects, pages: s.pages, topics: current.topics, notes: "Podobno kot: " + current.title }))}'>${t("addWant")}</button></div>`).join("")}</div>` : `<p class="muted">${t("noResults")}</p>`);
}

// ---------- add dialog ----------
const blank = { title: "", status: "want", isbn: [], topics: [], subjects: [] };
function openAdd(prefill = {}) {
  $("#lookupQ").value = ""; $("#lookupRes").innerHTML = ""; $("#addErr").textContent = "";
  $("#formFields").innerHTML = fieldsHTML({ ...blank, ...prefill });
  $("#addDlg").showModal(); $("#lookupQ").focus();
}
let lookupResults = [];
async function lookup() {
  const q = $("#lookupQ").value.trim(); if (!q) return;
  $("#lookupRes").innerHTML = `<span class="muted">${t("searching")}</span>`;
  lookupResults = await api("search?q=" + encodeURIComponent(q)).catch(() => []);
  $("#lookupRes").innerHTML = lookupResults.length ? lookupResults.map((r, i) => `
    <div class="r" data-i="${i}">${r.cover ? `<img src="${esc(r.cover)}" alt="">` : `<div class="noimg"></div>`}
    <b>${esc(r.title.slice(0, 60))}</b><br>${esc(r.author)}<br><span class="muted">${esc(r.year)} · ${esc(r.source)}</span></div>`).join("")
    : `<span class="muted">${t("noResults")}</span>`;
}

// ---------- wiring ----------
function refresh() { renderTabs(); renderFilters(); if (state.tab !== "recs") renderLibrary(); }
function formData(form) {
  const d = Object.fromEntries(new FormData(form));
  return d;
}
document.addEventListener("click", async (e) => {
  const el = e.target.closest("button, .card, .r, [data-close]");
  if (!el) return;
  try {
    if (el.matches("[data-close]")) return el.closest("dialog").close();
    if (el.dataset.tab) {
      state.tab = el.dataset.tab;
      $("#libraryView").hidden = state.tab === "recs"; $("#recsView").hidden = state.tab !== "recs";
      refresh(); if (state.tab === "recs") renderRecs(); return;
    }
    if (el.matches(".card")) return openDetail(el.dataset.id);
    if (el.dataset.status) return update({ status: el.dataset.status });
    if (el.dataset.rate) return update({ rating: Number(el.dataset.rate) === current.rating ? null : Number(el.dataset.rate) });
    if (el.dataset.addrec) { await addBook({ status: "want", ...JSON.parse(el.dataset.addrec) }); return renderRecs(); }
    if (el.dataset.addsim) { await addBook({ status: "want", ...JSON.parse(el.dataset.addsim) }); el.disabled = true; return; }
    if (el.matches(".r")) {
      document.querySelectorAll(".r").forEach((x) => x.classList.toggle("on", x === el));
      const r = lookupResults[el.dataset.i];
      const cur = formData($("#addForm"));
      return ($("#formFields").innerHTML = fieldsHTML({ ...blank, ...r, status: cur.status || "want", topics: cur.topics ? cur.topics.split(",") : [] }));
    }
    switch (el.id) {
      case "addBtn": return openAdd();
      case "exportBtn": return exportCsv();
      case "exportJsonBtn": return download("books.json", JSON.stringify(store.books, null, 2), "application/json");
      case "resetBtn":
        if (!confirm(t("reset") + "?")) return;
        localStorage.removeItem(LS); await initStatic(); books = await api("books"); renderStaticNote(); return refresh();
      case "langBtn": lang = lang === "sl" ? "en" : "sl"; localStorage.setItem("lang", lang); applyI18n(); renderStaticNote(); refresh(); if (state.tab === "recs") renderRecs(); if ($("#detail").open) renderDetail(); return;
      case "lookupBtn": return lookup();
      case "saveNotes": return update({ myNotes: $("#myNotes").value });
      case "editBtn": editing = true; return renderDetail();
      case "cancelEdit": editing = false; return renderDetail();
      case "simBtn": return loadSimilar();
      case "enrichBtn": {
        el.disabled = true; el.textContent = t("loading");
        const { book, changed } = await api(`books/${current.id}/enrich`, { method: "POST" });
        books[books.findIndex((b) => b.id === book.id)] = current = book;
        renderDetail(); refresh(); return toast(changed.length ? t("enriched", { f: changed.join(", ") }) : t("nothingNew"));
      }
      case "delBtn":
        if (!confirm(t("confirmDel", { t: current.title }))) return;
        await api("books/" + current.id, { method: "DELETE" });
        books = books.filter((b) => b.id !== current.id); $("#detail").close(); refresh(); return toast(t("deleted"));
    }
  } catch (err) { toast("⚠ " + err.message); }
});
document.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.matches(".card")) openDetail(e.target.dataset.id); if (e.key === "Enter" && e.target.id === "lookupQ") { e.preventDefault(); lookup(); } });
document.addEventListener("submit", async (e) => {
  e.preventDefault();
  try {
    if (e.target.id === "editForm") { editing = false; await update(formData(e.target)); }
    if (e.target.id === "addForm") { await addBook(formData(e.target)); $("#addDlg").close(); }
  } catch (err) { if (e.target.id === "addForm") $("#addErr").textContent = err.message; else toast("⚠ " + err.message); }
});
$("#q").addEventListener("input", (e) => { state.q = e.target.value; if (state.tab === "recs") { state.tab = "all"; $("#libraryView").hidden = false; $("#recsView").hidden = true; } refresh(); });
$("#topicSel").addEventListener("change", (e) => { state.topic = e.target.value; renderLibrary(); });
$("#langSel").addEventListener("change", (e) => { state.lang = e.target.value; renderLibrary(); });
$("#sortSel").addEventListener("change", (e) => { state.sort = e.target.value; renderLibrary(); });
$("#detail").addEventListener("close", () => { current = null; });

applyI18n();
try { const r = await fetch("api/books"); STATIC = !(r.ok && (r.headers.get("content-type") || "").includes("json")); } catch { STATIC = true; }
if (STATIC) await initStatic();
renderStaticNote();
books = await api("books");
refresh();
// deep links: #recs, #reading, #want, #read, #book=<id>
function route() {
  const h = decodeURIComponent(location.hash.slice(1));
  if (h.startsWith("book=") && books.some((b) => b.id === h.slice(5))) return openDetail(h.slice(5));
  if (h === "recs" || STATUSES.includes(h)) document.querySelector(`[data-tab="${h}"]`)?.click();
}
route();
window.addEventListener("hashchange", route);
