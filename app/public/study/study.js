// Study section: renders wiki/study/<book>/*.md (Slovenian = slug.md, English = slug.en.md) as pages,
// with diagrams (Mermaid), behavior-over-time charts and simulations (models.js), reading progress and
// personal notes in localStorage (export/import JSON + Markdown).   Routes:
//   #/b/<book>                landing      #/b/<book>/p/<path>   page      #/b/<book>/sim/<id>   simulation
//   #/b/<book>/leverage       leverage points explorer (data/study/<book>/leverage.json, if book.json has "leverage": true)
//   #/b/<book>/cards  flashcards (Leitner)   #/b/<book>/quiz  quiz   #/b/<book>/map  concept map   #/b/<book>/checks  ⚠️ list
import { marked } from "../vendor/marked.esm.js";
import { MODELS } from "./models.js";
import { mountSim, mountBot } from "./sim.js";
import { TOOLS } from "./tools.js";

const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const REPO = "https://github.com/DejanInea/books/blob/main/";

const I18N = {
  sl: {
    study: "Študij", library: "← Knjižnica", guides: "Študijski vodiči", guidesIntro: "Izberi knjigo. Vsak vodič ima poglavja, pojme, interaktivna orodja, kartice in kviz v slovenščini in angleščini.", openGuide: "Odpri vodič", nPages: "strani", nTools: "orodij", allGuides: "Vsi vodiči", overview: "Pregled", glossary: "Slovarček", cheatSheet: "Plonk listek", conceptMap: "Pojmovni zemljevid",
    sims: "Simulacije", simTools: "Orodja za vajo", simsMixed: "Simulacije in orodja za vajo", progress: "Napredek", chaptersRead: "poglavij označenih kot prebrano", pagesRead: "strani označenih",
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
    type_glossary: "slovarček", "type_cheat-sheet": "plonk listek", type_bias: "napaka mišljenja", type_tool: "orodje", type_structure: "struktura", type_practice: "praksa", type_study: "raziskava", type_intervention: "ukrep", type_critique: "kritika", type_myth: "prispodoba", type_interview: "intervju", type_method: "metoda",
    cards: "Kartice", cardsIntro: "Ponavljanje po Leitnerjevem sistemu: kartica, ki jo znaš, gre v višji predal in pride nazaj kasneje; ko je ne znaš, gre nazaj v prvi predal.",
    deck: "Kup", deckAll: "vse", deckRecall: "vprašanja za priklic", deckTerms: "izrazi iz slovarčka", due: "za danes", boxes: "Predali", box: "predal",
    showAnswer: "Pokaži odgovor", knew: "Znal sem", didnt: "Nisem znal", noneDue: "Za danes ni več kartic v tem kupu. Pridi jutri ali izberi drug kup.", practiceAll: "Vadi vse vseeno", resetCards: "Ponastavi napredek kartic", resetAsk: "Ponastavim napredek vseh kartic te knjige?", fromPage: "S strani",
    quiz: "Kviz", quizIntro: "Vprašanja z izbirnimi odgovori po poglavjih.", allChapters: "vsa poglavja", right: "Pravilno.", wrong: "Ni pravilno. Pravilen odgovor:",
    map: "Pojmovni zemljevid", mapIntro: "Vsaka pika je stran vodiča, vsaka črta povezava med stranema. Večja pika ima več povezav. Postoj nad piko za sosede, klikni za stran; kolesce povečuje, vleka premika.", mapFilter: "Pokaži",
    checks: "Za preverjanje v knjigi", checksIntro: "Vse, kar je v vodiču označeno z ⚠️: podrobnosti, ki jih nisem mogel preveriti in jih je vredno preveriti v svojem izvodu. Odkljukaj, kar si preveril (shrani se v tem brskalniku).", checked: "preverjeno", inline: "v besedilu", noChapter: "Splošno",
  },
  en: {
    study: "Study", library: "← Library", guides: "Study guides", guidesIntro: "Pick a book. Each guide has chapters, concepts, interactive tools, flashcards and a quiz in Slovenian and English.", openGuide: "Open guide", nPages: "pages", nTools: "tools", allGuides: "All guides", overview: "Overview", glossary: "Glossary", cheatSheet: "Cheat sheet", conceptMap: "Concept map",
    sims: "Simulations", simTools: "Practice tools", simsMixed: "Simulations and practice tools", progress: "Progress", chaptersRead: "chapters marked read", pagesRead: "pages marked",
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
    type_glossary: "glossary", "type_cheat-sheet": "cheat sheet", type_bias: "thinking error", type_tool: "tool", type_structure: "structure", type_practice: "practice", type_study: "study", type_intervention: "intervention", type_critique: "critique", type_myth: "allegory", type_interview: "interview", type_method: "method",
    cards: "Flashcards", cardsIntro: "Leitner-box review: a card you know moves up a box and comes back later; a card you miss goes back to box 1.",
    deck: "Deck", deckAll: "all", deckRecall: "recall questions", deckTerms: "glossary terms", due: "due today", boxes: "Boxes", box: "box",
    showAnswer: "Show answer", knew: "I knew it", didnt: "I didn't", noneDue: "No more cards due today in this deck. Come back tomorrow or pick another deck.", practiceAll: "Practise all anyway", resetCards: "Reset flashcard progress", resetAsk: "Reset progress for all flashcards of this book?", fromPage: "From page",
    quiz: "Quiz", quizIntro: "Multiple-choice questions by chapter.", allChapters: "all chapters", right: "Right.", wrong: "Not right. The answer:",
    map: "Concept map", mapIntro: "Each dot is a page of the guide, each line a link between two pages. Bigger dots have more links. Hover a dot to see its neighbours, click to open it; wheel zooms, drag pans.", mapFilter: "Show",
    checks: "To check against the book", checksIntro: "Everything marked ⚠️ in the guide: details I couldn't verify and that are worth checking in your copy. Tick what you've checked (saved in this browser).", checked: "checked", inline: "in the text", noChapter: "General",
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
  try { await (await loadMermaid()).run({ nodes }); } catch (e) { if (nodes.some((n) => n.isConnected)) console.error("mermaid", e); } // else: page left before drawing finished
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
  const simTitle = (sid) => (MODELS[sid] || TOOLS[sid] ? (MODELS[sid] || TOOLS[sid]).title[lang] : sid);
  view().innerHTML = `
    <section class="landing">
      <div class="hero">
        <img src="${esc(book.cover)}" alt="" onerror="this.remove()">
        <div>
          <h2>${esc(L(book.title))}</h2>
          <div class="muted">${esc(book.author)}${book.editor ? ` · ed. ${esc(book.editor)}` : ""} · ${book.year}</div>
          <div class="quick">
            ${link(book.overview, t("overview"))} · ${link(book.glossary, t("glossary"))} · ${link(book.cheatSheet, t("cheatSheet"))} ·
            ${book.leverage ? `<a href="#/b/${id}/leverage">${t("leverage")}</a> ·` : ""}
            <a href="#/b/${id}/map">${t("map")}</a> · <a href="#/b/${id}/cards">${t("cards")}</a> ·
            <a href="#/b/${id}/quiz">${t("quiz")}</a> · <a href="#/b/${id}/checks">${t("checks")}</a>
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
      <h3 class="part">${t(simsLabel(book))}</h3>
      <div class="sim-grid">${book.sims.map(([sid, p]) => MODELS[sid] || TOOLS[sid]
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

// A guide whose sims are all practice tools (no stock-and-flow models) calls them tools; a mix gets both words.
const simsLabel = (book) => {
  const sims = book.sims || [], tools = sims.filter(([s]) => TOOLS[s] && !MODELS[s]).length;
  return !sims.length || !tools ? "sims" : tools === sims.length ? "simTools" : "simsMixed";
};
async function renderSim(id, sid) {
  const { book, manifest: man } = await bookData(id);
  const p = (book.sims.find(([s]) => s === sid) || [])[1];
  view().innerHTML = `<nav class="crumbs"><a href="#/b/${id}">${esc(L(book.title))}</a> › ${t(simsLabel(book))}</nav>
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

// ---------- flashcards (Leitner boxes) ----------
// data/study/<book>/cards.json is generated by build.mjs; progress per card id (shared by both languages).
const BOX_DAYS = [0, 1, 3, 7, 14, 30]; // box 1..5 → days until the card is due again (index = box)
const CKEY = (id) => `study.cards.v1.${id}`;
const today = () => new Date().toISOString().slice(0, 10);
const addDays = (n) => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);
let cardState = { deck: "all", ch: "", cur: null, shown: false, all: false };
async function renderCards(id) {
  const { book } = await bookData(id);
  const data = await getJSON(`data/study/${id}/cards.json`);
  if (!data) return (view().innerHTML = `<p>${t("notFound")}</p>`);
  const S = cardState, prog = JSON.parse(localStorage.getItem(CKEY(id)) || "{}");
  const cards = data[lang] || data.sl;
  const chOf = (c) => { const ch = Object.entries(book.chapters).find(([k, v]) => c.page === "chapters/" + k || v.pages.some((p) => p[0] === c.page)); return ch ? String(ch[1].n) : ""; };
  const inDeck = cards.filter((c) => (S.deck === "all" || c.kind === S.deck) && (!S.ch || chOf(c) === S.ch));
  const isDue = (c) => !prog[c.id] || prog[c.id].due <= today();
  const due = inDeck.filter(isDue);
  const pool = S.all ? inDeck : due;
  if (!S.cur || !pool.some((c) => c.id === S.cur)) { S.cur = pool.length ? pool[Math.floor(Math.random() * pool.length)].id : null; S.shown = false; }
  const card = cards.find((c) => c.id === S.cur);
  const counts = [1, 2, 3, 4, 5].map((b) => inDeck.filter((c) => (prog[c.id]?.box || 0) === b).length);
  const fresh = inDeck.filter((c) => !prog[c.id]).length;
  const { manifest: man } = await bookData(id);
  view().innerHTML = `<nav class="crumbs"><a href="#/b/${id}">${esc(L(book.title))}</a> › ${t("cards")}</nav>
    <section class="tool">
      <h2>${t("cards")}</h2><p class="muted">${t("cardsIntro")}</p>
      <div class="tool-bar">${t("deck")}:
        ${[["all", "deckAll"], ["recall", "deckRecall"], ["term", "deckTerms"]].map(([d, k]) => `<button class="small ${S.deck === d ? "on" : "ghost"}" data-deck="${d}">${t(k)}</button>`).join(" ")}
        <select data-ch><option value="">${t("allChapters")}</option>${Object.values(book.chapters).map((c) => `<option value="${c.n}" ${S.ch === String(c.n) ? "selected" : ""}>${c.n}. ${esc(L(c.title))}</option>`).join("")}</select>
      </div>
      <div class="boxes"><span>${t("boxes")}:</span> <span class="bx">0 · ${fresh}</span>${counts.map((n, i) => `<span class="bx b${i + 1}">${i + 1} · ${n}</span>`).join("")}
        <span class="muted small">${due.length} ${t("due")} / ${inDeck.length}</span></div>
      ${card ? `<div class="card ${S.shown ? "shown" : ""}">
          <div class="card-q">${esc(card.q)}</div>
          ${S.shown ? `<div class="card-a">${esc(card.a)}</div>
            <div class="card-src muted small">${t("fromPage")}: <a href="#/b/${id}/p/${card.page}">${esc(pageTitle(man, book, card.page))}</a> · ${t("box")} ${prog[card.id]?.box || 0}</div>
            <div class="actions"><button data-k="1">✓ ${t("knew")}</button><button class="ghost" data-k="0">✗ ${t("didnt")}</button></div>`
          : `<div class="actions"><button data-show>${t("showAnswer")}</button></div>`}
        </div>`
      : `<div class="callout c-note">${t("noneDue")}</div><button data-all>${t("practiceAll")}</button>`}
      <p><button class="ghost small" data-reset>${t("resetCards")}</button></p>
    </section>`;
  const again = () => renderCards(id);
  view().querySelectorAll("[data-deck]").forEach((b) => (b.onclick = () => { S.deck = b.dataset.deck; S.cur = null; S.all = false; again(); }));
  view().querySelector("[data-ch]").onchange = (e) => { S.ch = e.target.value; S.cur = null; S.all = false; again(); };
  const sh = view().querySelector("[data-show]"); if (sh) sh.onclick = () => { S.shown = true; again(); };
  view().querySelectorAll("[data-k]").forEach((b) => (b.onclick = () => {
    const box = b.dataset.k === "1" ? Math.min(5, (prog[card.id]?.box || 0) + 1) : 1;
    prog[card.id] = { box, due: addDays(BOX_DAYS[box]), seen: today() };
    localStorage.setItem(CKEY(id), JSON.stringify(prog));
    S.cur = null; again();
  }));
  const al = view().querySelector("[data-all]"); if (al) al.onclick = () => { S.all = true; S.cur = null; again(); };
  view().querySelector("[data-reset]").onclick = () => { if (confirm(t("resetAsk"))) { localStorage.removeItem(CKEY(id)); S.cur = null; again(); } };
}

// ---------- quiz (data/study/<book>/quiz.json) ----------
let quizState = { ch: "", qi: 0, score: 0, answered: null };
async function renderQuiz(id) {
  const { book, manifest: man } = await bookData(id);
  const data = await getJSON(`data/study/${id}/quiz.json`);
  if (!data) return (view().innerHTML = `<p>${t("notFound")}</p>`);
  const S = quizState;
  const items = data.items.filter((q) => !S.ch || String(q.chapter) === S.ch);
  const q = items[S.qi];
  let body;
  if (!q) body = `<p><b>${t("levScore")}: ${S.score}/${items.length}</b></p><button data-again>${t("levAgain")}</button>`;
  else {
    const fb = S.answered == null ? "" : `<div class="callout ${S.answered === q.a ? "c-note" : "c-warning"}"><b>${S.answered === q.a ? t("right") : `${t("wrong")} ${esc(L(q.o[q.a]))}`}</b><br>${esc(L(q.why))}
        ${q.page ? `<br><a href="#/b/${id}/p/${q.page}">${esc(pageTitle(man, book, q.page))} →</a>` : ""}</div><button data-next>${t("levNext")} →</button>`;
    body = `<p class="muted small">${S.qi + 1}/${items.length} · ${t("levScore")}: ${S.score}</p>
      <p class="lp-q">${esc(L(q.q))}</p>
      <div class="opts">${q.o.map((o, i) => `<button class="${S.answered == null ? "ghost" : i === q.a ? "right" : i === S.answered ? "wrong" : "ghost"}" data-o="${i}" ${S.answered != null ? "disabled" : ""}>${esc(L(o))}</button>`).join("")}</div>${fb}`;
  }
  view().innerHTML = `<nav class="crumbs"><a href="#/b/${id}">${esc(L(book.title))}</a> › ${t("quiz")}</nav>
    <section class="tool"><h2>${t("quiz")}</h2><p class="muted">${t("quizIntro")}</p>
      <div class="tool-bar"><select data-ch><option value="">${t("allChapters")}</option>${Object.values(book.chapters).filter((c) => data.items.some((x) => x.chapter === c.n)).map((c) => `<option value="${c.n}" ${S.ch === String(c.n) ? "selected" : ""}>${c.n}. ${esc(L(c.title))}</option>`).join("")}</select></div>
      <div class="lp-quiz">${body}</div></section>`;
  const again = () => renderQuiz(id);
  view().querySelector("[data-ch]").onchange = (e) => { Object.assign(S, { ch: e.target.value, qi: 0, score: 0, answered: null }); again(); };
  view().querySelectorAll("[data-o]").forEach((b) => (b.onclick = () => { S.answered = +b.dataset.o; if (S.answered === q.a) S.score++; again(); }));
  const nx = view().querySelector("[data-next]"); if (nx) nx.onclick = () => { S.qi++; S.answered = null; again(); };
  const ag = view().querySelector("[data-again]"); if (ag) ag.onclick = () => { Object.assign(S, { qi: 0, score: 0, answered: null }); again(); };
}

// ---------- concept map (data/study/<book>/graph.json): force layout in SVG, no library ----------
const TYPE_COLORS = { chapter: "#555e66", concept: "#2f6f8f", zoo: "#3d7a4a", trap: "#c0632d", "leverage-point": "#7a5c99", wisdom: "#8a6d1f", overview: "#333", glossary: "#888", "cheat-sheet": "#888", bias: "#b03a48", tool: "#3d7a4a", structure: "#7a5c99", practice: "#3d7a4a", study: "#8a6d1f", intervention: "#2a8a7a", critique: "#a04060", myth: "#8a6d1f", interview: "#7a5c99", method: "#3d7a4a" };
const mapLayouts = {};
function layoutGraph(g) {
  const N = g.nodes.length, idx = Object.fromEntries(g.nodes.map((n, i) => [n.id, i]));
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const P = g.nodes.map((n) => { const a = (((n.chapter ?? 0) + rnd()) / 9) * 2 * Math.PI, r = 200 + rnd() * 150; return { x: Math.cos(a) * r, y: Math.sin(a) * r, vx: 0, vy: 0 }; });
  const E = g.links.map(([a, b]) => [idx[a], idx[b]]);
  for (let it = 0; it < 400; it++) {
    const cool = 1 - it / 400;
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
      const dx = P[i].x - P[j].x, dy = P[i].y - P[j].y, d2 = dx * dx + dy * dy + 0.01, f = 800 / d2;
      P[i].vx += dx * f; P[i].vy += dy * f; P[j].vx -= dx * f; P[j].vy -= dy * f;
    }
    for (const [a, b] of E) { // springs pull linked pages toward ~60 units apart
      const dx = P[b].x - P[a].x, dy = P[b].y - P[a].y, d = Math.hypot(dx, dy) || 1, f = (d - 60) * 0.05;
      P[a].vx += (dx / d) * f; P[a].vy += (dy / d) * f; P[b].vx -= (dx / d) * f; P[b].vy -= (dy / d) * f;
    }
    for (const p of P) { p.vx -= p.x * 0.02; p.vy -= p.y * 0.02; const v = Math.hypot(p.vx, p.vy), m = 20 * cool + 1; if (v > m) { p.vx *= m / v; p.vy *= m / v; } p.x += p.vx; p.y += p.vy; p.vx *= 0.5; p.vy *= 0.5; }
  }
  return P.map((p) => ({ x: p.x / 2, y: p.y / 2 })); // half scale: labels and dots readable at full view
}
let mapHidden = new Set(["glossary", "cheat-sheet"]); // hubs linked to almost everything: hidden by default
async function renderMap(id) {
  const { book } = await bookData(id);
  const g = await getJSON(`data/study/${id}/graph.json`);
  if (!g) return (view().innerHTML = `<p>${t("notFound")}</p>`);
  const P = (mapLayouts[id] ||= layoutGraph(g));
  const deg = {}; g.links.forEach(([a, b]) => { deg[a] = (deg[a] || 0) + 1; deg[b] = (deg[b] || 0) + 1; });
  const types = [...new Set(g.nodes.map((n) => n.type))];
  const vis = (n) => !mapHidden.has(n.type);
  const pos = Object.fromEntries(g.nodes.map((n, i) => [n.id, P[i]]));
  const xs = P.map((p) => p.x), ys = P.map((p) => p.y), pad = 40;
  let vb = [Math.min(...xs) - pad, Math.min(...ys) - pad, Math.max(...xs) - Math.min(...xs) + 2 * pad, Math.max(...ys) - Math.min(...ys) + 2 * pad];
  const r = (n) => 4 + Math.sqrt(deg[n.id] || 0) * 1.6;
  const title = (n) => n.title[lang] || n.title.en || n.title.sl || n.id;
  view().innerHTML = `<nav class="crumbs"><a href="#/b/${id}">${esc(L(book.title))}</a> › ${t("map")}</nav>
    <section class="tool"><h2>${t("map")}</h2><p class="muted">${t("mapIntro")}</p>
      <div class="tool-bar">${t("mapFilter")}: ${types.map((ty) => `<label class="chk"><input type="checkbox" data-ty="${ty}" ${mapHidden.has(ty) ? "" : "checked"}><i style="background:${TYPE_COLORS[ty] || "#999"}"></i>${t("type_" + ty)}</label>`).join(" ")}</div>
      <svg class="cmap" viewBox="${vb.join(" ")}">
        <g class="links">${g.links.filter(([a, b]) => vis(g.nodes.find((n) => n.id === a)) && vis(g.nodes.find((n) => n.id === b))).map(([a, b]) => `<line data-a="${a}" data-b="${b}" x1="${pos[a].x.toFixed(1)}" y1="${pos[a].y.toFixed(1)}" x2="${pos[b].x.toFixed(1)}" y2="${pos[b].y.toFixed(1)}"/>`).join("")}</g>
        <g class="nodes">${g.nodes.filter(vis).map((n) => `<g class="nd ${(deg[n.id] || 0) >= 14 ? "big" : ""}" data-id="${n.id}" transform="translate(${pos[n.id].x.toFixed(1)},${pos[n.id].y.toFixed(1)})">
          <circle r="${r(n).toFixed(1)}" fill="${TYPE_COLORS[n.type] || "#999"}"><title>${esc(title(n))}</title></circle><text x="${(r(n) + 3).toFixed(1)}" y="4">${esc(title(n))}</text></g>`).join("")}</g>
      </svg></section>`;
  const svg = view().querySelector("svg.cmap");
  const nbr = {}; g.links.forEach(([a, b]) => { (nbr[a] ||= new Set()).add(b); (nbr[b] ||= new Set()).add(a); });
  svg.querySelectorAll(".nd").forEach((el) => {
    const nid = el.dataset.id;
    el.onmouseenter = () => { svg.classList.add("focus"); el.classList.add("on"); nbr[nid]?.forEach((x) => svg.querySelector(`.nd[data-id="${x}"]`)?.classList.add("on")); svg.querySelectorAll(`line[data-a="${nid}"],line[data-b="${nid}"]`).forEach((l) => l.classList.add("on")); };
    el.onmouseleave = () => { svg.classList.remove("focus"); svg.querySelectorAll(".on").forEach((x) => x.classList.remove("on")); };
    el.onclick = () => { if (!drag.moved) location.hash = `#/b/${id}/p/${nid}`; };
  });
  const drag = { on: false, moved: false };
  const setVB = () => svg.setAttribute("viewBox", vb.map((v) => v.toFixed(1)).join(" "));
  svg.onwheel = (e) => { e.preventDefault(); const k = e.deltaY > 0 ? 1.15 : 1 / 1.15, b = svg.getBoundingClientRect();
    const mx = vb[0] + ((e.clientX - b.left) / b.width) * vb[2], my = vb[1] + ((e.clientY - b.top) / b.height) * vb[3];
    vb = [mx - (mx - vb[0]) * k, my - (my - vb[1]) * k, vb[2] * k, vb[3] * k]; setVB(); };
  svg.onpointerdown = (e) => Object.assign(drag, { on: true, moved: false, x: e.clientX, y: e.clientY });
  svg.onpointermove = (e) => { if (!drag.on) return; const b = svg.getBoundingClientRect(), dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (Math.abs(dx) + Math.abs(dy) > 3) drag.moved = true; vb[0] -= (dx / b.width) * vb[2]; vb[1] -= (dy / b.height) * vb[3]; drag.x = e.clientX; drag.y = e.clientY; setVB(); };
  svg.onpointerup = svg.onpointerleave = () => { drag.on = false; setTimeout(() => (drag.moved = false), 0); };
  view().querySelectorAll("[data-ty]").forEach((c) => (c.onchange = () => { c.checked ? mapHidden.delete(c.dataset.ty) : mapHidden.add(c.dataset.ty); renderMap(id); }));
}

// ---------- things to check against the book (data/study/<book>/checks.json) ----------
async function renderChecks(id) {
  const { book, manifest: man } = await bookData(id);
  const data = await getJSON(`data/study/${id}/checks.json`);
  if (!data) return (view().innerHTML = `<p>${t("notFound")}</p>`);
  const items = data[lang] || data.sl, st = load(id); st.checked ||= {};
  const keyOf = (x, i) => `${x.page}#${items.filter((y, j) => j < i && y.page === x.page).length}`;
  const groups = {};
  items.forEach((x, i) => (groups[x.chapter ?? "—"] ||= []).push([x, keyOf(x, i)]));
  const order = Object.keys(groups).sort((a, b) => (a === "—") - (b === "—") || a - b);
  const done = items.filter((x, i) => st.checked[keyOf(x, i)]).length;
  const chName = (c) => { const ch = Object.values(book.chapters).find((v) => String(v.n) === c); return ch ? `${c}. ${L(ch.title)}` : t("noChapter"); };
  view().innerHTML = `<nav class="crumbs"><a href="#/b/${id}">${esc(L(book.title))}</a> › ${t("checks")}</nav>
    <section class="tool"><h2>${t("checks")}</h2><p class="muted">${t("checksIntro")}</p>
      <div class="prog"><div class="bar"><i style="width:${(100 * done) / (items.length || 1)}%"></i></div><span>${done}/${items.length} ${t("checked")}</span></div>
      ${order.map((c) => `<h3 class="part">${esc(chName(c))} <small class="muted">(${groups[c].length})</small></h3><ul class="checks">${groups[c].map(([x, k]) =>
        `<li class="${st.checked[k] ? "done" : ""}"><label><input type="checkbox" data-k="${esc(k)}" ${st.checked[k] ? "checked" : ""}> ${esc(x.text)}</label>
          <span class="muted small">— <a href="#/b/${id}/p/${x.page}">${esc(pageTitle(man, book, x.page))}</a>${x.inline ? ` · ${t("inline")}` : ""}</span></li>`).join("")}</ul>`).join("")}
    </section>`;
  view().querySelectorAll("[data-k]").forEach((c) => (c.onchange = () => { const s = load(id); s.checked ||= {}; if (c.checked) s.checked[c.dataset.k] = today(); else delete s.checked[c.dataset.k]; save(id, s); c.closest("li").classList.toggle("done", c.checked);
    const n = view().querySelectorAll("ul.checks input:checked").length; view().querySelector(".prog span").textContent = `${n}/${items.length} ${t("checked")}`; view().querySelector(".prog .bar i").style.width = `${(100 * n) / items.length}%`; }));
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

// ---------- home: all study guides ----------
async function renderHome() {
  const idx = (await getJSON("data/study/index.json")) || [];
  const cards = await Promise.all(idx.map(async ({ id, title }) => {
    const { book, manifest: man } = await bookData(id);
    if (!book) return "";
    const st = load(id);
    const chIds = Object.keys(book.chapters);
    const chRead = chIds.filter((c) => st.read["chapters/" + c]).length;
    const nPages = Object.keys(man.pages).filter((p) => !p.startsWith("my-notes/")).length;
    const nSims = (book.sims || []).length;
    return `<a class="guide-card" href="#/b/${id}">
        <span class="cov">${book.cover ? `<img src="${esc(book.cover)}" alt="" loading="lazy" onerror="this.remove()">` : ""}</span>
        <div>
          <b>${esc(L(book.title) || L(title))}</b>
          <div class="muted gmeta">${esc(book.author)}${book.year ? " · " + book.year : ""}</div>
          <div class="muted gmeta">${nPages} ${t("nPages")}${nSims ? ` · ${nSims} ${t("nTools")}` : ""}</div>
          <div class="prog"><div class="bar"><i style="width:${chIds.length ? (100 * chRead) / chIds.length : 0}%"></i></div>
            <span>${chRead}/${chIds.length} ${t("chaptersRead")}</span></div>
          <span class="go">${t("openGuide")} →</span>
        </div>
      </a>`;
  }));
  view().innerHTML = `<section class="home"><h2>${t("guides")}</h2><p class="muted">${t("guidesIntro")}</p>
    <div class="guide-grid">${cards.join("")}</div></section>`;
}

// ---------- router ----------
async function route() {
  document.documentElement.lang = lang;
  $("#langBtn").textContent = lang === "sl" ? "EN" : "SL";
  $("#homeLink").textContent = t("library");
  const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  if (parts[0] !== "b" || !parts[1]) {
    document.title = t("guides");
    $("#bookTitle").textContent = t("study");
    return renderHome();
  }
  const id = parts[1];
  const { book } = await bookData(id);
  document.title = `${t("study")} · ${book ? L(book.title) : id}`;
  $("#bookTitle").innerHTML = `<a href="#/" title="${esc(t("allGuides"))}">${esc(t("study"))}</a>`;
  if (parts[2] === "p") return renderPage(id, parts.slice(3).join("/"));
  if (parts[2] === "sim") return renderSim(id, parts[3]);
  if (parts[2] === "leverage") return renderLeverage(id);
  if (parts[2] === "cards") return renderCards(id);
  if (parts[2] === "quiz") return renderQuiz(id);
  if (parts[2] === "map") return renderMap(id);
  if (parts[2] === "checks") return renderChecks(id);
  return renderLanding(id);
}
$("#langBtn").onclick = () => { lang = lang === "sl" ? "en" : "sl"; localStorage.setItem("lang", lang); route(); };
addEventListener("hashchange", route);
route();
