// Study section: renders wiki/study/<book>/*.md (Slovenian = slug.md, English = slug.en.md) as pages,
// with diagrams (Mermaid), behavior-over-time charts and simulations (models.js), reading progress and
// personal notes in localStorage (export/import JSON + Markdown).   Routes:
//   #/b/<book>                landing      #/b/<book>/p/<path>   page      #/b/<book>/sim/<id>   simulation
//   #/b/<book>/leverage       leverage points explorer (data/study/<book>/leverage.json)
import { marked } from "../vendor/marked.esm.js";
import { MODELS } from "./models.js";
import { mountSim, mountBot } from "./sim.js";

const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const REPO = "https://github.com/DejanInea/books/blob/main/";

const I18N = {
  sl: {
    study: "Študij", library: "← Knjižnica", overview: "Pregled", glossary: "Slovarček", cheatSheet: "Plonk listek", conceptMap: "Pojmovni zemljevid",
    sims: "Simulacije", progress: "Napredek", chaptersRead: "poglavij označenih kot prebrano", pagesRead: "strani označenih",
    soon: "v pripravi", markRead: "Označi kot prebrano", isRead: "✓ Prebrano", myNotes: "Moji zapiski",
    notesPh: "Tvoje misli, primeri iz tvojega življenja, vprašanja … (shrani se samodejno v tem brskalniku)",
    notesTitle: "Moji zapiski in napredek", exportJson: "Izvozi JSON", exportMd: "Izvozi Markdown", importJson: "Uvozi JSON",
    notesInfo: "Zapiski in napredek so shranjeni samo v tem brskalniku. Izvozi jih in pošlji Claudu (ali `node tools/study/ingest-notes.mjs datoteka.json`), da postanejo del wikija.",
    imported: "Uvoženo: {n} zapiskov", saved: "Shranjeno", confidence: "Zanesljivost", conf_high: "visoka", conf_medium: "srednja", conf_low: "nizka",
    fallback: "Ta stran še ni prevedena v slovenščino — prikazana je angleška različica.", notFound: "Stran ne obstaja (še).",
    openSim: "Odpri simulacijo", backTo: "Nazaj na", chapter: "Poglavje", pages: "strani", simFor: "Pojem",
    type_concept: "pojem", type_trap: "past", type_zoo: "živalski vrt", "type_leverage-point": "točka vzvoda", type_wisdom: "modrost", type_chapter: "poglavje", "type_my-note": "moji zapiski", type_overview: "pregled",
    leverage: "Raziskovalec točk vzvoda", levIntro: "Dvanajst mest za poseg v sistem, od najšibkejšega (12) do najmočnejšega (1). Klikni točko za razlago in primere.",
    levDomain: "Primeri iz področja", levWhat: "Kaj je", levWhy: "Zakaj je na tem mestu", levOpen: "Odpri stran", levQuiz: "Vaja: katera točka vzvoda je to?",
    levQuizIntro: "Za vsak poseg izberi številko točke vzvoda. Nekateri imajo več dobrih odgovorov.", levRight: "Pravilno", levAlso: "Pravilno; dober odgovor je tudi", levWrong: "Ne čisto. Najboljši odgovor:", levOk: "Tudi pravilno. Najboljši odgovor:", levNext: "Naslednje", levScore: "Rezultat", levAgain: "Še enkrat", levWeak: "šibkejši vzvod", levStrong: "močnejši vzvod",
  },
  en: {
    study: "Study", library: "← Library", overview: "Overview", glossary: "Glossary", cheatSheet: "Cheat sheet", conceptMap: "Concept map",
    sims: "Simulations", progress: "Progress", chaptersRead: "chapters marked read", pagesRead: "pages marked",
    soon: "in preparation", markRead: "Mark as read", isRead: "✓ Read", myNotes: "My notes",
    notesPh: "Your thoughts, examples from your own life, questions … (saved automatically in this browser)",
    notesTitle: "My notes and progress", exportJson: "Export JSON", exportMd: "Export Markdown", importJson: "Import JSON",
    notesInfo: "Notes and progress live only in this browser. Export them and give them to Claude (or run `node tools/study/ingest-notes.mjs file.json`) to make them part of the wiki.",
    imported: "Imported: {n} notes", saved: "Saved", confidence: "Confidence", conf_high: "high", conf_medium: "medium", conf_low: "low",
    fallback: "This page isn't available in English yet — showing the Slovenian version.", notFound: "This page doesn't exist (yet).",
    openSim: "Open simulation", backTo: "Back to", chapter: "Chapter", pages: "pages", simFor: "Concept",
    type_concept: "concept", type_trap: "trap", type_zoo: "systems zoo", "type_leverage-point": "leverage point", type_wisdom: "wisdom", type_chapter: "chapter", "type_my-note": "my notes", type_overview: "overview",
    leverage: "Leverage points explorer", levIntro: "Twelve places to intervene in a system, from the weakest (12) to the strongest (1). Click a point for an explanation and examples.",
    levDomain: "Examples from", levWhat: "What it is", levWhy: "Why it sits here", levOpen: "Open page", levQuiz: "Exercise: which leverage point is this?",
    levQuizIntro: "For each intervention, pick the number of the leverage point. Some have more than one good answer.", levRight: "Right", levAlso: "Right; also a good answer:", levWrong: "Not quite. Best answer:", levOk: "Also right. Best answer:", levNext: "Next", levScore: "Score", levAgain: "Try again", levWeak: "weaker leverage", levStrong: "stronger leverage",
  },
};
let lang = localStorage.getItem("lang") || "sl";
const t = (k, v = {}) => (I18N[lang][k] ?? k).replace(/\{(\w+)\}/g, (_, x) => v[x] ?? "");
const L = (o) => (o && typeof o === "object" ? o[lang] ?? o.en ?? o.sl : o);

// ---------- data ----------
const cache = {};
const getJSON = async (url) => (cache[url] ||= fetch(url, { cache: "no-cache" }).then((r) => (r.ok ? r.json() : null)));
const bookData = async (id) => ({ book: await getJSON(`data/study/${id}/book.json`), manifest: (await getJSON(`data/study/${id}/manifest.json`)) || { pages: {} } });
const has = (man, p, lg) => !!man.pages[p]?.[lg];
const pageTitle = (man, book, p) => {
  const e = man.pages[p];
  if (e?.[lang]?.title) return e[lang].title;
  for (const ch of Object.values(book.chapters)) for (const [path, en, sl] of ch.pages) if (path === p) return lang === "en" ? en : sl;
  if (p.startsWith("chapters/") && book.chapters[p.slice(9)]) return L(book.chapters[p.slice(9)].title);
  return e?.en?.title || e?.sl?.title || p;
};

// ---------- personal store (progress + notes) ----------
const KEY = (id) => `study.v1.${id}`;
const load = (id) => JSON.parse(localStorage.getItem(KEY(id)) || "null") || { read: {}, notes: {} };
const save = (id, s) => { s.updated = new Date().toISOString(); localStorage.setItem(KEY(id), JSON.stringify(s)); };

// ---------- markdown → HTML ----------
const CALLOUT_ICONS = { abstract: "📌", note: "📝", warning: "⚠️", question: "❓", contradiction: "⚔️", tip: "💡", example: "🧪", info: "ℹ️" };
function preprocess(md, bookId, man) {
  md = md.replace(/\r\n/g, "\n").replace(/^---\n[\s\S]*?\n---\n/, "");
  // behavior-over-time blocks → live chart placeholders (the Mermaid inside is for Obsidian)
  md = md.replace(/<!-- auto:bot:([\w-]+):([\w-]+) -->[\s\S]*?<!-- \/auto:bot:\1:\2 -->/g,
    (_, m, s) => `\n<div class="bot" data-model="${m}" data-scenario="${s}"></div>\n`);
  md = md.replace(/<!--[\s\S]*?-->/g, "");
  // wiki links
  const pre = `study/${bookId}/`;
  md = md.replace(/\[\[([^\]|\\]+)(?:\\?\|([^\]]+))?\]\]/g, (_, target, label) => { // \| = escaped pipe inside tables
    target = target.trim(); label = label || target.split("/").pop().replace(/\.en$/, "");
    if (target.startsWith(pre)) {
      const p = target.slice(pre.length).replace(/\.en$/, "");
      return has(man, p, "en") || has(man, p, "sl") ? `<a href="#/b/${bookId}/p/${p}">${label}</a>` : `<span class="todo" title="${esc(t("soon"))}">${label}</span>`;
    }
    if (target === "index" || target === "log") return `<a href="${REPO}wiki/${target}.md" target="_blank" rel="noopener">${label}</a>`;
    return `<a href="${REPO}wiki/${target}.md" target="_blank" rel="noopener" class="ext">${label}</a>`;
  });
  // Obsidian callouts:  > [!type]± Title  …  (sim callouts become embedded simulations)
  const lines = md.split("\n"), out = [];
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^>\s*\[!([\w-]+)\]([-+]?)\s*(.*)$/);
    if (!m) { out.push(lines[i]); continue; }
    const body = [];
    while (i + 1 < lines.length && /^>/.test(lines[i + 1])) body.push(lines[++i].replace(/^>\s?/, ""));
    const [, type, fold, title] = m;
    if (type === "sim") { out.push("", `<div class="sim-embed" data-sim="${esc(title.trim())}"></div>`, ""); continue; }
    const head = `${CALLOUT_ICONS[type] || "•"} ${marked.parseInline(title || type)}`;
    out.push("", fold
      ? `<details class="callout c-${type}"${fold === "+" ? " open" : ""}><summary>${head}</summary>`
      : `<div class="callout c-${type}"><div class="callout-title">${head}</div>`, "", ...body, "", fold ? "</details>" : "</div>", "");
  }
  return out.join("\n");
}

let mermaidReady = null;
function loadMermaid() {
  return (mermaidReady ||= new Promise((ok, fail) => {
    const s = document.createElement("script"); s.src = "app/public/vendor/mermaid.min.js"; s.onload = () => {
      const dark = matchMedia("(prefers-color-scheme: dark)").matches;
      window.mermaid.initialize({ startOnLoad: false, theme: dark ? "dark" : "neutral", securityLevel: "strict", flowchart: { htmlLabels: true } });
      ok(window.mermaid);
    }; s.onerror = fail; document.head.append(s);
  }));
}
async function enhance(root) {
  root.querySelectorAll(".bot").forEach((el) => mountBot(el, el.dataset.model, el.dataset.scenario, lang));
  root.querySelectorAll(".sim-embed").forEach((el) => mountSim(el, el.dataset.sim, lang));
  const codes = [...root.querySelectorAll("pre > code.language-mermaid")];
  if (!codes.length) return;
  const nodes = codes.map((c) => { const d = document.createElement("div"); d.className = "mermaid"; d.textContent = c.textContent; c.parentElement.replaceWith(d); return d; });
  try { await (await loadMermaid()).run({ nodes }); } catch (e) { console.error("mermaid", e); }
}

// ---------- views ----------
const view = () => $("#view");
const confBadge = (c) => (c ? `<span class="badge conf-${esc(c)}" title="${t("confidence")}">${t("confidence")}: ${t("conf_" + c)}</span>` : "");

async function renderLanding(id) {
  const { book, manifest: man } = await bookData(id);
  if (!book) return (view().innerHTML = `<p>${t("notFound")}</p>`);
  const st = load(id);
  const chIds = Object.keys(book.chapters);
  const chRead = chIds.filter((c) => st.read["chapters/" + c]).length;
  const existing = Object.keys(man.pages).filter((p) => !p.startsWith("my-notes/"));
  const pgRead = existing.filter((p) => st.read[p]).length;
  const link = (p, label) => (has(man, p, "en") || has(man, p, "sl") ? `<a href="#/b/${id}/p/${p}">${label}</a>` : `<span class="todo">${label} <small>· ${t("soon")}</small></span>`);
  const pageLi = (p) => `<li class="${st.read[p] ? "done" : ""}">${link(p, esc(pageTitle(man, book, p)))}${man.pages[p] ? " " + confBadge((man.pages[p][lang] || man.pages[p].en || man.pages[p].sl).confidence) : ""}</li>`;
  const simTitle = (sid) => (MODELS[sid] ? MODELS[sid].title[lang] : sid);
  view().innerHTML = `
    <section class="landing">
      <div class="hero">
        <img src="${esc(book.cover)}" alt="" onerror="this.remove()">
        <div>
          <h2>${esc(L(book.title))}</h2>
          <div class="muted">${esc(book.author)}${book.editor ? ` · ed. ${esc(book.editor)}` : ""} · ${book.year}</div>
          <div class="quick">
            ${link(book.overview, t("overview"))} · ${link(book.glossary, t("glossary"))} · ${link(book.cheatSheet, t("cheatSheet"))} ·
            <a href="#/b/${id}/leverage">${t("leverage")}</a> ·
            <span class="todo">${t("conceptMap")} <small>· ${t("soon")}</small></span>
          </div>
          <div class="prog"><div class="bar"><i style="width:${(100 * chRead) / chIds.length}%"></i></div>
            <span>${chRead}/${chIds.length} ${t("chaptersRead")} · ${pgRead}/${existing.length} ${t("pagesRead")}</span></div>
        </div>
      </div>
      ${book.parts.map((part) => `
        <h3 class="part">${esc(L(part.title))}</h3>
        ${part.chapters.map((c) => { const ch = book.chapters[c], cp = "chapters/" + c; return `
          <div class="chapter ${st.read[cp] ? "done" : ""}">
            <div class="ch-head">
              <span class="ch-n">${ch.n || ""}</span> ${link(cp, esc(L(ch.title)))}
              <button class="ghost small" data-read="${cp}">${st.read[cp] ? t("isRead") : t("markRead")}</button>
            </div>
            ${ch.pages.length ? `<ul class="pages">${ch.pages.map(([p]) => pageLi(p)).join("")}</ul>` : ""}
          </div>`; }).join("")}`).join("")}
      <h3 class="part">${t("sims")}</h3>
      <div class="sim-grid">${book.sims.map(([sid, p]) => MODELS[sid]
        ? `<a class="sim-card" href="#/b/${id}/sim/${sid}"><b>${esc(simTitle(sid))}</b><span class="muted">${esc(pageTitle(man, book, p))}</span></a>`
        : `<span class="sim-card todo"><b>${esc(pageTitle(man, book, p))}</b><span class="muted">${t("soon")}</span></span>`).join("")}</div>
      <h3 class="part">${t("notesTitle")}</h3>
      <p class="muted">${t("notesInfo").replace(/`([^`]+)`/g, "<code>$1</code>")}</p>
      <div class="actions">
        <button data-x="json">${t("exportJson")}</button><button data-x="md">${t("exportMd")}</button>
        <label class="btn">${t("importJson")}<input type="file" accept=".json,application/json" hidden data-x="import"></label>
      </div>
    </section>`;
  view().querySelectorAll("[data-read]").forEach((b) => (b.onclick = () => { toggleRead(id, b.dataset.read); renderLanding(id); }));
  view().querySelector('[data-x="json"]').onclick = () => exportNotes(id, "json");
  view().querySelector('[data-x="md"]').onclick = () => exportNotes(id, "md");
  view().querySelector('[data-x="import"]').onchange = (e) => importNotes(id, e.target.files[0]);
}

function toggleRead(id, p) {
  const st = load(id);
  if (st.read[p]) delete st.read[p]; else st.read[p] = new Date().toISOString().slice(0, 10);
  save(id, st);
}

async function renderPage(id, p) {
  const { book, manifest: man } = await bookData(id);
  const want = lang === "en" ? "en" : "sl", other = want === "en" ? "sl" : "en";
  const use = has(man, p, want) ? want : has(man, p, other) ? other : null;
  if (!use) return (view().innerHTML = `<p>${t("notFound")}</p><p><a href="#/b/${id}">← ${esc(L(book.title))}</a></p>`);
  const md = await (await fetch(`wiki/study/${id}/${p}${use === "en" ? ".en" : ""}.md`, { cache: "no-cache" })).text();
  const info = man.pages[p][use];
  const chKey = Object.keys(book.chapters).find((k) => book.chapters[k].n === info.chapter);
  const st = load(id);
  view().innerHTML = `
    <nav class="crumbs"><a href="#/b/${id}">${esc(L(book.title))}</a>${chKey ? ` › ${has(man, "chapters/" + chKey, "en") || has(man, "chapters/" + chKey, "sl") ? `<a href="#/b/${id}/p/chapters/${chKey}">` : "<span>"}${t("chapter")} ${book.chapters[chKey].n}: ${esc(L(book.chapters[chKey].title))}${has(man, "chapters/" + chKey, "en") ? "</a>" : "</span>"}` : ""}</nav>
    <div class="page-meta">${info.type ? `<span class="badge">${t("type_" + info.type)}</span>` : ""}${confBadge(info.confidence)}
      <a class="src" href="${REPO}wiki/study/${id}/${p}${use === "en" ? ".en" : ""}.md" target="_blank" rel="noopener">wiki ↗</a></div>
    ${use !== want ? `<div class="callout c-note">${t("fallback")}</div>` : ""}
    <article class="md">${marked.parse(preprocess(md, id, man))}</article>
    <section class="mine">
      <div class="mine-head"><h3>${t("myNotes")}</h3>
        <button data-read class="${st.read[p] ? "on" : ""}">${st.read[p] ? t("isRead") : t("markRead")}</button></div>
      <textarea placeholder="${esc(t("notesPh"))}">${esc(st.notes[p] || "")}</textarea>
      <span class="muted small" data-saved></span>
    </section>`;
  const ta = view().querySelector(".mine textarea");
  let timer;
  ta.oninput = () => { clearTimeout(timer); timer = setTimeout(() => {
    const s = load(id); if (ta.value.trim()) s.notes[p] = ta.value; else delete s.notes[p]; save(id, s);
    view().querySelector("[data-saved]").textContent = t("saved");
  }, 400); };
  view().querySelector("[data-read]").onclick = (e) => { toggleRead(id, p); const r = load(id).read[p]; e.target.textContent = r ? t("isRead") : t("markRead"); e.target.classList.toggle("on", !!r); };
  await enhance(view().querySelector("article"));
  window.scrollTo(0, 0);
}

async function renderSim(id, sid) {
  const { book, manifest: man } = await bookData(id);
  const p = (book.sims.find(([s]) => s === sid) || [])[1];
  view().innerHTML = `<nav class="crumbs"><a href="#/b/${id}">${esc(L(book.title))}</a> › ${t("sims")}</nav>
    <div class="sim-embed"></div>
    ${p ? `<p>${t("simFor")}: ${has(man, p, "en") || has(man, p, "sl") ? `<a href="#/b/${id}/p/${p}">${esc(pageTitle(man, book, p))}</a>` : esc(pageTitle(man, book, p))}</p>` : ""}`;
  mountSim(view().querySelector(".sim-embed"), sid, lang);
}

// ---------- leverage points explorer ----------
let levState = { open: null, domain: "personal", qi: 0, score: 0, answered: null };
async function renderLeverage(id) {
  const { book, manifest: man } = await bookData(id);
  const lv = await getJSON(`data/study/${id}/leverage.json`);
  if (!lv) return (view().innerHTML = `<p>${t("notFound")}</p>`);
  const S = levState;
  const groupOf = (n) => lv.groups.find((g) => n <= g.range[0] && n >= g.range[1]);
  const pageLink = (p, label) => (has(man, p, "en") || has(man, p, "sl") ? `<a href="#/b/${id}/p/${p}">${label}</a>` : `<span class="todo">${label} <small>· ${t("soon")}</small></span>`);
  const rows = lv.points.map((pt) => {
    const g = groupOf(pt.n), open = S.open === pt.n;
    return `<div class="lp-row ${open ? "open" : ""}" data-n="${pt.n}" style="--g:${g.color}">
      <button class="lp-head" data-open="${pt.n}" aria-expanded="${open}">
        <span class="lp-n">${pt.n}</span><span class="lp-name">${esc(L(pt.name))}</span>
        <span class="lp-bar"><i style="width:${((13 - pt.n) / 12) * 100}%"></i></span>
        <span class="lp-group">${esc(L(g.name))}</span>
      </button>
      ${open ? `<div class="lp-body">
        <p><b>${t("levWhat")}:</b> ${esc(L(pt.what))}</p>
        <p><b>${t("levWhy")}:</b> ${esc(L(pt.why))}</p>
        <div class="lp-domains">${t("levDomain")}: ${lv.domains.map((d) => `<button class="small ${S.domain === d.id ? "on" : "ghost"}" data-dom="${d.id}">${esc(L(d.name))}</button>`).join(" ")}</div>
        <p class="lp-ex">${esc(L(pt.ex[S.domain]))}</p>
        <p>${pageLink(pt.page, t("levOpen") + " →")}${pt.sim && MODELS[pt.sim] ? ` · <a href="#/b/${id}/sim/${pt.sim}">${t("openSim")}: ${esc(MODELS[pt.sim].title[lang])}</a>` : ""}</p>
      </div>` : ""}
    </div>`;
  }).join("");
  const q = lv.quiz[S.qi];
  const done = S.qi >= lv.quiz.length;
  let quiz;
  if (done) quiz = `<p><b>${t("levScore")}: ${S.score}/${lv.quiz.length}</b></p><button data-again>${t("levAgain")}</button>`;
  else {
    let fb = "";
    if (S.answered != null) {
      const ok = q.a.includes(S.answered), best = S.answered === q.a[0];
      const others = q.a.filter((x) => x !== S.answered);
      fb = `<div class="callout ${ok ? "c-note" : "c-warning"}"><b>${best ? t("levRight") + (others.length ? `. ${t("levAlso")} #${others.join(", #")}` : "") : ok ? `${t("levOk")} #${q.a[0]}` : `${t("levWrong")} #${q.a[0]}`}</b><br>${esc(L(q.why))}</div>
        <button data-next>${t("levNext")} →</button>`;
    }
    quiz = `<p class="muted small">${S.qi + 1}/${lv.quiz.length} · ${t("levScore")}: ${S.score}</p>
      <p class="lp-q">${esc(L(q.q))}</p>
      <div class="lp-pick">${lv.points.map((pt) => `<button class="small ${S.answered === pt.n ? (q.a.includes(pt.n) ? "right" : "wrong") : S.answered != null && pt.n === q.a[0] ? "right" : "ghost"}" data-ans="${pt.n}" ${S.answered != null ? "disabled" : ""} title="${esc(L(pt.name))}">${pt.n}</button>`).join("")}</div>${fb}`;
  }
  view().innerHTML = `<nav class="crumbs"><a href="#/b/${id}">${esc(L(book.title))}</a> › ${t("leverage")}</nav>
    <section class="lp">
      <h2>${t("leverage")}</h2>
      <p>${t("levIntro")}</p>
      <div class="lp-legend">${lv.groups.map((g) => `<span><i style="background:${g.color}"></i>${esc(L(g.name))} (${g.range[0]}–${g.range[1]})</span>`).join("")}
        <span class="muted small">${esc(L(lv.groupNote))}</span></div>
      <div class="lp-scale muted small"><span>↑ ${t("levWeak")}</span></div>
      ${rows}
      <div class="lp-scale muted small"><span>↓ ${t("levStrong")}</span></div>
      <h3 class="part">${t("levQuiz")}</h3>
      <p class="muted">${t("levQuizIntro")}</p>
      <div class="lp-quiz">${quiz}</div>
    </section>`;
  const again = () => renderLeverage(id);
  view().querySelectorAll("[data-open]").forEach((b) => (b.onclick = () => { const n = +b.dataset.open; S.open = S.open === n ? null : n; again(); }));
  view().querySelectorAll("[data-dom]").forEach((b) => (b.onclick = () => { S.domain = b.dataset.dom; again(); }));
  view().querySelectorAll("[data-ans]").forEach((b) => (b.onclick = () => { S.answered = +b.dataset.ans; if (q.a.includes(S.answered)) S.score++; again(); }));
  const nx = view().querySelector("[data-next]"); if (nx) nx.onclick = () => { S.qi++; S.answered = null; again(); };
  const ag = view().querySelector("[data-again]"); if (ag) ag.onclick = () => { S.qi = 0; S.score = 0; S.answered = null; again(); };
}

// ---------- notes export / import ----------
function download(name, text, type) {
  const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(new Blob([text], { type })), download: name });
  a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
async function exportNotes(id, fmt) {
  const { book, manifest: man } = await bookData(id);
  const st = load(id), day = new Date().toISOString().slice(0, 10);
  if (fmt === "json") return download(`study-notes-${id}-${day}.json`, JSON.stringify({ app: "books-study", version: 1, book: id, exported: day, lang, read: st.read, notes: st.notes }, null, 2), "application/json");
  const md = [`# ${L(book.title)} — ${t("myNotes")} (${day})`, "",
    ...Object.entries(st.notes).flatMap(([p, n]) => [`## ${pageTitle(man, book, p)}`, `<!-- page: ${p} -->`, "", n.trim(), ""]),
    `## ${t("progress")}`, "", ...Object.entries(st.read).map(([p, d]) => `- ${pageTitle(man, book, p)} — ${d}`), ""].join("\n");
  download(`study-notes-${id}-${day}.md`, md, "text/markdown");
}
async function importNotes(id, file) {
  if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    if (data.book !== id) throw new Error(`book "${data.book}" ≠ "${id}"`);
    const st = load(id);
    Object.assign(st.read, data.read || {});
    for (const [p, n] of Object.entries(data.notes || {})) if (n && n.trim()) st.notes[p] = n;
    save(id, st); alert(t("imported", { n: Object.keys(data.notes || {}).length })); renderLanding(id);
  } catch (e) { alert(e.message); }
}

// ---------- router ----------
async function route() {
  document.documentElement.lang = lang;
  $("#langBtn").textContent = lang === "sl" ? "EN" : "SL";
  $("#homeLink").textContent = t("library");
  const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  if (parts[0] !== "b" || !parts[1]) {
    const idx = await getJSON("data/study/index.json");
    return (location.hash = `#/b/${idx?.[0]?.id || "thinking-in-systems-a-primer"}`);
  }
  const id = parts[1];
  const { book } = await bookData(id);
  document.title = `${t("study")} · ${book ? L(book.title) : id}`;
  $("#bookTitle").textContent = t("study");
  if (parts[2] === "p") return renderPage(id, parts.slice(3).join("/"));
  if (parts[2] === "sim") return renderSim(id, parts[3]);
  if (parts[2] === "leverage") return renderLeverage(id);
  return renderLanding(id);
}
$("#langBtn").onclick = () => { lang = lang === "sl" ? "en" : "sl"; localStorage.setItem("lang", lang); route(); };
addEventListener("hashchange", route);
route();
