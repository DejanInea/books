// Practice tools for "Give and Take" (Adam Grant). Same contract as tools.js:
// a tool is { title: {en, sl}, mount(el, lang) }, embedded in a page with  > [!sim] id.
// Everything personal stays in this browser's localStorage (prefix "gt:"). Pure helpers are exported for tests.
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const store = {
  get: (k, d) => { try { return JSON.parse(localStorage.getItem("gt:" + k)) ?? d; } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem("gt:" + k, JSON.stringify(v)); } catch { /* private mode */ } },
};
const tryBox = (lang, items) => `<div class="sim-try"><b>${lang === "sl" ? "Poskusi" : "Try this"}</b><ul>${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`;
export const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const num = (x, lang, d = 1) => (lang === "sl" ? x.toFixed(d).replace(".", ",") : x.toFixed(d));

// ---------- 1. Reciprocity style mirror (chapter 1) ----------
// Our own reflection items (not Grant's Giver Quotient). Each option: [en, sl, type], type g = give, m = match, t = take.
export const STYLE_ITEMS = [
  ["A colleague from another team asks you to look over their presentation. It will take half an hour.", "Sodelavec iz druge ekipe te prosi, da pregledaš njegovo predstavitev. Vzelo bo pol ure.", [
    ["I do it and add a tip they didn't ask for.", "Naredim in dodam še nasvet, za katerega ni prosil.", "g"],
    ["I do it if they've helped me before.", "Naredim, če je on kdaj pomagal meni.", "m"],
    ["I say I'm swamped, unless they matter for my work.", "Rečem, da sem zasut, razen če je pomemben za moje delo.", "t"]]],
  ["A project succeeded. In the report you…", "Projekt je uspel. V poročilu…", [
    ["name everyone who helped, especially the less visible people.", "omenim vse, ki so pomagali, posebej manj vidne.", "g"],
    ["mention people roughly in proportion to what they did.", "omenim ljudi približno v sorazmerju s tem, kar so naredili.", "m"],
    ["stress my own part; the others can speak for themselves.", "poudarim svoj del; drugi naj govorijo zase.", "t"]]],
  ["Someone you barely know asks you for an introduction to a contact.", "Nekdo, ki ga komaj poznaš, te prosi za predstavitev nekomu iz tvoje mreže.", [
    ["I introduce them if both could benefit, even if there's nothing in it for me.", "Ju povežem, če bi oba imela korist, tudi če od tega nimam nič.", "g"],
    ["I do it and remember that they owe me one.", "Naredim in si zapomnim, da mi dolguje uslugo.", "m"],
    ["Only if they could be useful to me later.", "Le če bi mi lahko kasneje koristil.", "t"]]],
  ["In a meeting, a junior colleague has a good idea but presents it poorly.", "Mlajši sodelavec ima na sestanku dobro idejo, a jo slabo predstavi.", [
    ["I build on it and make sure it's credited to them.", "Nadgradim jo in poskrbim, da se pripiše njemu.", "g"],
    ["I support it if they supported my ideas before.", "Podprem jo, če je on prej podprl moje.", "m"],
    ["I later present an improved version as my own.", "Kasneje predstavim izboljšano različico kot svojo.", "t"]]],
  ["You have information that would help another team you compete with internally.", "Imaš informacijo, ki bi pomagala drugi ekipi, s katero tekmujete v podjetju.", [
    ["I share it; the organization gains.", "Delim jo; organizacija pridobi.", "g"],
    ["I share it if they would share with me.", "Delim jo, če bi oni delili z mano.", "m"],
    ["I keep it; it's my edge.", "Obdržim jo; to je moja prednost.", "t"]]],
  ["An old acquaintance you haven't spoken to in years writes to ask for advice.", "Stari znanec, s katerim nisi govoril leta, ti piše za nasvet.", [
    ["I reply with advice and offer a contact.", "Odgovorim z nasvetom in ponudim stik.", "g"],
    ["I reply about as much as they once did for me.", "Odgovorim približno toliko, kot je on nekoč naredil zame.", "m"],
    ["I ignore it unless they might be useful.", "Ne odgovorim, razen če bi mi lahko koristil.", "t"]]],
  ["You know a shortcut that would save your colleagues hours.", "Poznaš bližnjico, ki bi sodelavcem prihranila ure.", [
    ["I write it up for everyone.", "Opišem jo za vse.", "g"],
    ["I tell the people who share their tips with me.", "Povem tistim, ki z mano delijo svoje nasvete.", "m"],
    ["I keep it; it makes me look faster.", "Obdržim jo; zaradi nje sem videti hitrejši.", "t"]]],
  ["A colleague is overwhelmed before a deadline.", "Sodelavec je pred rokom zasut z delom.", [
    ["I offer an hour of help.", "Ponudim uro pomoči.", "g"],
    ["I help if they've helped me.", "Pomagam, če je on pomagal meni.", "m"],
    ["I help only if my boss will notice.", "Pomagam le, če bo to opazil šef.", "t"]]],
];
// Otherish habits, rated 1–5. They separate otherish from selfless giving (chapters 6 and 7).
export const OTHERISH_ITEMS = [
  ["I say no when helping would sink my own important goals.", "Rečem ne, ko bi pomoč potopila moje pomembne cilje."],
  ["Before helping someone again and again, I notice whether they also help others.", "Preden nekomu pomagam znova in znova, opazim, ali tudi on pomaga drugim."],
  ["I see or hear what my help actually changes.", "Vidim ali slišim, kaj moja pomoč dejansko spremeni."],
  ["I bundle helping into dedicated blocks of time rather than constant interruptions.", "Pomoč združim v namenske bloke časa, ne v nenehne prekinitve."],
];
// picks: array of "g"|"m"|"t" (may contain gaps); oth: array of 1–5. Returns shares, dominant style and the otherish average.
export function styleProfile(picks, oth = []) {
  const xs = picks.filter((p) => p === "g" || p === "m" || p === "t");
  const n = xs.length, c = { g: 0, m: 0, t: 0 };
  xs.forEach((p) => c[p]++);
  const share = n ? { g: c.g / n, m: c.m / n, t: c.t / n } : { g: 0, m: 0, t: 0 };
  const max = Math.max(c.g, c.m, c.t);
  const tops = ["g", "m", "t"].filter((k) => c[k] === max);
  const dominant = !n ? null : tops.length > 1 ? "mixed" : tops[0];
  const os = oth.filter((x) => Number.isFinite(x));
  const otherish = os.length ? os.reduce((s, x) => s + x, 0) / os.length : null;
  let kind = dominant;
  if (dominant === "g" && otherish !== null) kind = otherish >= 3.5 ? "otherish" : otherish < 3 ? "selfless" : "g";
  return { n, counts: c, share, dominant, otherish, kind };
}
const STY_T = {
  en: { title: "Reciprocity style mirror", intro: "Eight everyday work situations. Choose what you would most likely do, not what you think you should do. These are reflection items written for this guide, not Grant's official Giver Quotient test.",
    of: "of", next: "Next", oth: "Four habits of givers who stay on top (1 = rarely, 5 = almost always)", result: "Show my profile", again: "Start again", history: "Past results",
    names: { g: "Giver", m: "Matcher", t: "Taker" },
    kinds: { g: "You lean toward giving. Whether that takes you to the top or the bottom depends on the habits below: protect your own goals, screen for takers, and see your impact.",
      otherish: "Otherish giver: you give generously and keep your own interests in view. This is the profile Grant finds at the top of the success ladder.",
      selfless: "Selfless giver: you give a lot but rarely protect your time or screen for takers. That's the profile Grant finds at the bottom: exploited and burned out. Chapters 6 and 7 are for you.",
      m: "You lean toward matching: fair trades, favors repaid. Grant finds most people match at work. Matchers rarely sink, but they also rarely build the broad goodwill that lifts givers.",
      t: "You lean toward taking in these situations. Takers can rise fast, but reputations travel; in transparent networks the early advantage fades.",
      mixed: "Mixed profile: your style shifts with the situation. Grant notes that most of us use different styles in different roles; look at which situations pulled you toward taking." },
    tryThis: ["Answer for work, then go through it again for family or friends. Most people give more at home than at work.", "Look at the otherish habits: a giver with low scores there is the selfless giver at risk of burnout.", "Ask a colleague to pick the answer they think you'd choose. The gap between the two views is useful.", "Then open the simulation above it: the same three styles over three years."] },
  sl: { title: "Ogledalo sloga vzajemnosti", intro: "Osem vsakdanjih delovnih situacij. Izberi, kaj bi najverjetneje naredil, ne tistega, kar misliš, da bi moral. Gre za vprašanja za razmislek, napisana za ta vodič, ne za Grantov uradni test Giver Quotient.",
    of: "od", next: "Naprej", oth: "Štiri navade dajalcev, ki ostanejo na vrhu (1 = redko, 5 = skoraj vedno)", result: "Pokaži moj profil", again: "Začni znova", history: "Pretekli rezultati",
    names: { g: "Dajalec", m: "Izravnalec", t: "Jemalec" },
    kinds: { g: "Nagibaš se k dajanju. Ali te to pripelje na vrh ali na dno, je odvisno od spodnjih navad: varuj svoje cilje, prepoznaj jemalce in glej učinek svoje pomoči.",
      otherish: "Preudarni dajalec: daješ velikodušno in ob tem ne pozabiš na svoje interese. To je profil, ki ga Grant najde na vrhu lestvice uspeha.",
      selfless: "Nesebični dajalec: daješ veliko, a redko zavaruješ svoj čas ali prepoznaš jemalce. To je profil, ki ga Grant najde na dnu: izkoriščen in izgorel. Poglavji 6 in 7 sta zate.",
      m: "Nagibaš se k izravnavanju: pošteno menjavanje, vrnjene usluge. Grant ugotavlja, da večina ljudi na delu izravnava. Izravnalci redko potonejo, a tudi redko zgradijo široko dobro voljo, ki dvigne dajalce.",
      t: "V teh situacijah se nagibaš k jemanju. Jemalci se lahko hitro dvignejo, a sloves potuje; v preglednih mrežah se zgodnja prednost izgubi.",
      mixed: "Mešan profil: tvoj slog se spreminja s situacijo. Grant opaža, da večina uporablja različne sloge v različnih vlogah; poglej, katere situacije so te potegnile k jemanju." },
    tryThis: ["Odgovori za delo, nato še enkrat za družino ali prijatelje. Večina ljudi doma daje več kot na delu.", "Poglej navade preudarnih: dajalec z nizkimi ocenami tam je nesebični dajalec, ki mu grozi izgorelost.", "Prosi sodelavca, naj izbere odgovor, za katerega misli, da bi ga izbral ti. Razlika med pogledoma je koristna.", "Nato odpri simulacijo nad orodjem: isti trije slogi skozi tri leta."] },
};
function mountStyle(el, lang) {
  const tx = STY_T[lang] || STY_T.en, L = lang === "sl" ? 1 : 0;
  let i = 0, picks = [], oth = [];
  el.classList.add("simw", "toolw", "gt-sty");
  const order = (k) => [0, 1, 2].sort((a, b) => ((a * 5 + k * 2) % 3) - ((b * 5 + k * 2) % 3));
  const ask = () => {
    const it = STYLE_ITEMS[i];
    el.innerHTML = `<div class="sim-head"><b>${esc(tx.title)}</b><span class="muted small">${i + 1} ${tx.of} ${STYLE_ITEMS.length}</span></div>
      ${i === 0 ? `<p class="small muted">${esc(tx.intro)}</p>` : ""}<p class="hp-msg">${esc(it[L])}</p>
      <div>${order(i).map((j) => `<button class="hp-big" data-j="${j}">${esc(it[2][j][L])}</button>`).join("")}</div>${i === 0 ? tryBox(lang, tx.tryThis) : ""}`;
    el.querySelectorAll("[data-j]").forEach((b) => (b.onclick = () => { picks[i] = it[2][Number(b.dataset.j)][2]; i++; if (i < STYLE_ITEMS.length) ask(); else habits(); }));
  };
  const habits = () => {
    el.innerHTML = `<div class="sim-head"><b>${esc(tx.oth)}</b></div>
      <div class="gt-oth">${OTHERISH_ITEMS.map((o, k) => `<div class="small">${esc(o[L])}<span>${[1, 2, 3, 4, 5].map((v) => `<label><input type="radio" name="o${k}" value="${v}"> ${v}</label>`).join(" ")}</span></div>`).join("")}</div>
      <button data-show>${tx.result}</button>`;
    el.querySelector("[data-show]").onclick = () => {
      oth = OTHERISH_ITEMS.map((_, k) => { const r = el.querySelector(`input[name=o${k}]:checked`); return r ? Number(r.value) : NaN; });
      finish();
    };
  };
  const finish = () => {
    const p = styleProfile(picks, oth);
    const hist = store.get("style", []); hist.push({ date: today(), share: p.share, otherish: p.otherish, kind: p.kind }); store.set("style", hist.slice(-20));
    const bar = (k) => `<div class="small">${tx.names[k]} <b>${p.counts[k]}</b><div class="hp-meter"><div class="bar" style="width:${Math.round(100 * p.share[k])}%"></div></div></div>`;
    el.innerHTML = `<div class="sim-head"><b>${esc(tx.title)}</b><span class="sim-btns"><button class="small" data-again>${tx.again}</button></span></div>
      ${["g", "m", "t"].map(bar).join("")}
      ${p.otherish !== null ? `<p class="small">${lang === "sl" ? "Navade preudarnih" : "Otherish habits"}: <b>${num(p.otherish, lang)} / 5</b></p>` : ""}
      <p class="hp-msg">${esc(tx.kinds[p.kind] || "")}</p>
      ${hist.length > 1 ? `<p class="small muted">${tx.history}: ${hist.slice(-6).map((h) => `${h.date} ${Math.round(100 * h.share.g)}/${Math.round(100 * h.share.m)}/${Math.round(100 * h.share.t)}`).join(" · ")}</p>` : ""}`;
    el.querySelector("[data-again]").onclick = () => { i = 0; picks = []; oth = []; ask(); };
  };
  ask();
}

// ---------- 2. Five-minute favors and dormant ties (chapter 2) ----------
export const FAVOR_TYPES = ["give", "ask", "reconnect"];
// Monday of the ISO week containing date (YYYY-MM-DD).
export function weekStart(date) {
  const d = new Date(date + "T12:00:00"); const wd = (d.getDay() + 6) % 7; d.setDate(d.getDate() - wd); return today(d);
}
export function favorStats(entries, now = today()) {
  const wk = weekStart(now);
  const week = entries.filter((e) => e.date >= wk && e.date <= now);
  const count = (xs, t) => xs.filter((e) => e.type === t).length;
  return { total: entries.length, week: Object.fromEntries(FAVOR_TYPES.map((t) => [t, count(week, t)])), all: Object.fromEntries(FAVOR_TYPES.map((t) => [t, count(entries, t)])) };
}
const FAV_T = {
  en: { title: "Five-minute favors and dormant ties", intro: "Adam Rifkin's rule: be willing to do something that takes five minutes or less for anybody. Log the small favors you give and ask for, and keep a list of dormant ties to wake up.",
    who: "Who", what: "What (an introduction, feedback, a link…)", type: "Type", types: { give: "I gave", ask: "I asked", reconnect: "I reconnected" }, add: "Add", week: "This week", all: "All", none: "Nothing logged yet.", del: "delete",
    dormant: "Dormant ties: people you haven't talked to in years", dname: "Name and how you know them", dadd: "Add to list", done: "Reconnected",
    hint: (s) => s.week.give + s.week.reconnect === 0 ? "No favors yet this week. Who could you help in five minutes today?" : s.week.ask === 0 ? "You've given this week; try asking for something too. Givers who never ask deprive others of the chance to give." : "Giving and asking both: that's how a network stays alive.",
    tryThis: ["Aim for one five-minute favor a day for a week: an introduction, a useful link, quick feedback.", "Write down three people you haven't spoken to in three years or more and contact one this week. Dormant ties often bring fresher information than current ones.", "Log the favors you ask for too: givers who never ask for help miss half the exchange.", "After a month, look at which favors led somewhere. The returns are usually indirect and late."] },
  sl: { title: "Petminutne usluge in speče vezi", intro: "Pravilo Adama Rifkina: bodi pripravljen narediti za kogarkoli nekaj, kar vzame pet minut ali manj. Zapisuj majhne usluge, ki jih daš in za katere prosiš, in vodi seznam spečih vezi, ki jih želiš obuditi.",
    who: "Kdo", what: "Kaj (predstavitev, povratna informacija, povezava …)", type: "Vrsta", types: { give: "Dal sem", ask: "Prosil sem", reconnect: "Obudil sem stik" }, add: "Dodaj", week: "Ta teden", all: "Skupaj", none: "Še nič zapisanega.", del: "izbriši",
    dormant: "Speče vezi: ljudje, s katerimi nisi govoril leta", dname: "Ime in od kod se poznata", dadd: "Dodaj na seznam", done: "Obudil sem stik",
    hint: (s) => s.week.give + s.week.reconnect === 0 ? "Ta teden še ni uslug. Komu bi danes lahko pomagal v petih minutah?" : s.week.ask === 0 ? "Ta teden si dajal; poskusi tudi prositi. Dajalci, ki nikoli ne prosijo, drugim vzamejo priložnost, da dajo." : "Dajanje in prošnje hkrati: tako mreža ostane živa.",
    tryThis: ["Teden dni naredi eno petminutno uslugo na dan: predstavitev, koristno povezavo, hitro povratno informacijo.", "Zapiši tri ljudi, s katerimi nisi govoril tri leta ali več, in se enemu oglasi ta teden. Speče vezi pogosto prinesejo svežejše informacije kot sedanje.", "Zapisuj tudi usluge, za katere prosiš: dajalci, ki nikoli ne prosijo za pomoč, zamudijo pol izmenjave.", "Po mesecu poglej, katere usluge so kam vodile. Povračila so običajno posredna in pozna."] },
};
function mountFavor(el, lang) {
  const tx = FAV_T[lang] || FAV_T.en;
  el.classList.add("simw", "toolw", "gt-fav");
  const draw = () => {
    const xs = store.get("favors", []), ties = store.get("dormant", []), s = favorStats(xs);
    el.innerHTML = `<div class="sim-head"><b>${esc(tx.title)}</b></div><p class="small muted">${esc(tx.intro)}</p>
      <div class="gt-row"><input data-who placeholder="${esc(tx.who)}"><input data-what placeholder="${esc(tx.what)}">
      <select data-type>${FAVOR_TYPES.map((t) => `<option value="${t}">${esc(tx.types[t])}</option>`).join("")}</select><button data-add>${tx.add}</button></div>
      <p class="small">${tx.week}: ${FAVOR_TYPES.map((t) => `${esc(tx.types[t])} <b>${s.week[t]}</b>`).join(" · ")} &nbsp;|&nbsp; ${tx.all}: <b>${s.total}</b></p>
      <p class="hp-msg">${esc(tx.hint(s))}</p>
      ${xs.length ? xs.slice(-8).reverse().map((e) => `<div class="ta-entry small"><span class="muted">${esc(e.date)}</span> · ${esc(tx.types[e.type])} · <b>${esc(e.who)}</b> ${esc(e.what)} <button class="small" data-del="${e.id}">${tx.del}</button></div>`).join("") : `<p class="small muted">${tx.none}</p>`}
      <h4>${esc(tx.dormant)}</h4><div class="gt-row"><input data-dname placeholder="${esc(tx.dname)}"><button data-dadd>${tx.dadd}</button></div>
      ${ties.map((d) => `<div class="ta-entry small">${esc(d.name)} <button class="small" data-done="${d.id}">${tx.done}</button></div>`).join("")}
      ${tryBox(lang, tx.tryThis)}`;
    el.querySelector("[data-add]").onclick = () => {
      const who = el.querySelector("[data-who]").value.trim(), what = el.querySelector("[data-what]").value.trim();
      if (!who && !what) return;
      xs.push({ id: Date.now(), date: today(), who, what, type: el.querySelector("[data-type]").value }); store.set("favors", xs); draw();
    };
    el.querySelectorAll("[data-del]").forEach((b) => (b.onclick = () => { store.set("favors", xs.filter((e) => String(e.id) !== b.dataset.del)); draw(); }));
    el.querySelector("[data-dadd]").onclick = () => { const name = el.querySelector("[data-dname]").value.trim(); if (!name) return; ties.push({ id: Date.now(), name }); store.set("dormant", ties); draw(); };
    el.querySelectorAll("[data-done]").forEach((b) => (b.onclick = () => {
      const d = ties.find((x) => String(x.id) === b.dataset.done);
      store.set("dormant", ties.filter((x) => x !== d));
      xs.push({ id: Date.now(), date: today(), who: d.name, what: "", type: "reconnect" }); store.set("favors", xs); draw();
    }));
  };
  draw();
}

// ---------- 3. Responsibility bias: who did the work? (chapter 3) ----------
// first: your share (%) before thinking about others; others: [{name, what, pct}]; second: your share afterwards.
export function creditSummary(first, others, second) {
  const sumOthers = others.reduce((s, o) => s + (Number.isFinite(o.pct) ? o.pct : 0), 0);
  const before = first + sumOthers, after = Number.isFinite(second) ? second + sumOthers : null;
  return { sumOthers, before, after, shift: Number.isFinite(second) ? second - first : null, over: before > 100 };
}
const CRE_T = {
  en: { title: "Who did the work? A responsibility-bias check", s1: "Think of a recent shared success (a project, a household, a team result). Before thinking about anyone else: what share of it was yours?",
    yours: "Your share", s2: "Now list the others and what each contributed. Then estimate their shares.", name: "Name", what: "What they contributed", add: "Add person", s3: "Look at the list. Re-estimate your own share.", show: "Compare",
    before: "Your first estimate + others", after: "Your second estimate + others", shift: "Change in your own estimate", over: "Over 100 %: the classic responsibility bias. We see our own work in detail and others' only in outline.", ok: "At or under 100 %: you're giving others full credit.",
    history: "Past checks", tryThis: ["Do it for a team project at work, then for your household. Couples who each estimate their share of chores typically add up to well over 100 %.", "Grant's remedy: list others' contributions before you estimate your own. Notice how your second estimate changes.", "Ask a teammate to do the same exercise independently and compare totals.", "Use the list: thank one person for something specific they did."] },
  sl: { title: "Kdo je naredil delo? Preverba pristranosti odgovornosti", s1: "Pomisli na nedaven skupni uspeh (projekt, gospodinjstvo, ekipni rezultat). Preden pomisliš na kogarkoli drugega: kolikšen delež je bil tvoj?",
    yours: "Tvoj delež", s2: "Zdaj naštej druge in kaj je kdo prispeval. Nato oceni njihove deleže.", name: "Ime", what: "Kaj je prispeval", add: "Dodaj osebo", s3: "Poglej seznam. Znova oceni svoj delež.", show: "Primerjaj",
    before: "Tvoja prva ocena + drugi", after: "Tvoja druga ocena + drugi", shift: "Sprememba tvoje ocene", over: "Več kot 100 %: klasična pristranost odgovornosti. Svoje delo vidimo podrobno, delo drugih le v obrisih.", ok: "Do 100 %: drugim priznaš polno zaslugo.",
    history: "Pretekle preverbe", tryThis: ["Naredi to za ekipni projekt na delu, nato za gospodinjstvo. Partnerja, ki vsak oceni svoj delež gospodinjskih opravil, skupaj običajno dosežeta precej več kot 100 %.", "Grantovo zdravilo: najprej naštej prispevke drugih, šele nato oceni svojega. Opazi, kako se spremeni tvoja druga ocena.", "Prosi sodelavca, naj vajo naredi neodvisno, in primerjajta vsoti.", "Uporabi seznam: zahvali se eni osebi za nekaj konkretnega, kar je naredila."] },
};
function mountCredit(el, lang) {
  const tx = CRE_T[lang] || CRE_T.en;
  let first = 50, others = [], second = null;
  el.classList.add("simw", "toolw", "gt-cre");
  const draw = () => {
    const hist = store.get("credit", []);
    el.innerHTML = `<div class="sim-head"><b>${esc(tx.title)}</b></div>
      <p class="small">1. ${esc(tx.s1)}</p><label class="small">${tx.yours}: <input type="range" min="0" max="100" step="5" value="${first}" data-first> <b data-fv>${first} %</b></label>
      <p class="small">2. ${esc(tx.s2)}</p>
      ${others.map((o, k) => `<div class="gt-row"><input value="${esc(o.name)}" placeholder="${esc(tx.name)}" data-n="${k}"><input value="${esc(o.what)}" placeholder="${esc(tx.what)}" data-w="${k}"><input type="number" min="0" max="100" step="5" value="${o.pct}" data-p="${k}" style="width:5em"> %</div>`).join("")}
      <button class="small" data-add>${tx.add}</button>
      <p class="small">3. ${esc(tx.s3)}</p><label class="small">${tx.yours}: <input type="range" min="0" max="100" step="5" value="${second ?? first}" data-second> <b data-sv>${second ?? first} %</b></label>
      <div><button data-show>${tx.show}</button></div><div data-out></div>
      ${hist.length ? `<p class="small muted">${tx.history}: ${hist.slice(-6).map((h) => `${h.date} ${h.before} % → ${h.after} %`).join(" · ")}</p>` : ""}${tryBox(lang, tx.tryThis)}`;
    el.querySelector("[data-first]").oninput = (e) => { first = Number(e.target.value); el.querySelector("[data-fv]").textContent = first + " %"; };
    el.querySelector("[data-second]").oninput = (e) => { second = Number(e.target.value); el.querySelector("[data-sv]").textContent = second + " %"; };
    el.querySelectorAll("[data-n]").forEach((x) => (x.oninput = () => (others[Number(x.dataset.n)].name = x.value)));
    el.querySelectorAll("[data-w]").forEach((x) => (x.oninput = () => (others[Number(x.dataset.w)].what = x.value)));
    el.querySelectorAll("[data-p]").forEach((x) => (x.oninput = () => (others[Number(x.dataset.p)].pct = Number(x.value))));
    el.querySelector("[data-add]").onclick = () => { others.push({ name: "", what: "", pct: 10 }); draw(); };
    el.querySelector("[data-show]").onclick = () => {
      const s = creditSummary(first, others, second ?? first);
      const h = store.get("credit", []); h.push({ date: today(), before: s.before, after: s.after }); store.set("credit", h.slice(-20));
      el.querySelector("[data-out]").innerHTML = `<p class="small">${tx.before}: <b>${s.before} %</b><br>${tx.after}: <b>${s.after} %</b><br>${tx.shift}: <b>${s.shift > 0 ? "+" : ""}${s.shift}</b></p><p class="hp-msg">${esc(s.over ? tx.over : tx.ok)}</p>`;
    };
  };
  draw();
}

// ---------- 4. Generous tit for tat: an evolutionary tournament (chapter 7) ----------
// Iterated prisoner's dilemma with noise (a move flips by mistake). Payoffs: both give 3/3, both take 1/1, give vs take 0/5.
export const TFT_STRATS = ["giver", "taker", "matcher", "generous", "grudger"];
export function rng(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
const PAY = { CC: [3, 3], CD: [0, 5], DC: [5, 0], DD: [1, 1] };
function tftMove(k, their, forgive, r) {
  const last = their[their.length - 1];
  if (k === "giver") return "C";
  if (k === "taker") return "D";
  if (k === "matcher") return last === undefined ? "C" : last;
  if (k === "generous") return last === "D" && r() >= forgive ? "D" : "C";
  return their.includes("D") ? "D" : "C"; // grudger
}
export function playMatch(a, b, { rounds = 100, noise = 0.05, forgive = 1 / 3, r = rng(1) } = {}) {
  const ha = [], hb = []; let pa = 0, pb = 0;
  for (let i = 0; i < rounds; i++) {
    let x = tftMove(a, hb, forgive, r), y = tftMove(b, ha, forgive, r);
    if (r() < noise) x = x === "C" ? "D" : "C";
    if (r() < noise) y = y === "C" ? "D" : "C";
    ha.push(x); hb.push(y); const p = PAY[x + y]; pa += p[0]; pb += p[1];
  }
  return [pa / rounds, pb / rounds];
}
// Average payoff per round of row strategy against column strategy.
export function payoffMatrix(opts = {}) {
  const { reps = 20, seed = 7 } = opts; const r = rng(seed);
  const M = Object.fromEntries(TFT_STRATS.map((a) => [a, Object.fromEntries(TFT_STRATS.map((b) => [b, 0]))]));
  for (let i = 0; i < TFT_STRATS.length; i++) for (let j = i; j < TFT_STRATS.length; j++) {
    const a = TFT_STRATS[i], b = TFT_STRATS[j]; let sa = 0, sb = 0;
    for (let k = 0; k < reps; k++) { const [x, y] = playMatch(a, b, { ...opts, r }); sa += x; sb += y; }
    if (a === b) M[a][a] = (sa + sb) / (2 * reps); else { M[a][b] = sa / reps; M[b][a] = sb / reps; }
  }
  return M;
}
// Replicator dynamics: each generation a strategy's share grows in proportion to its average payoff against the population.
export function evolve(M, start, gens = 100) {
  let x = { ...start }; const hist = [{ ...x }];
  for (let g = 0; g < gens; g++) {
    const f = Object.fromEntries(TFT_STRATS.map((a) => [a, TFT_STRATS.reduce((s, b) => s + (x[b] || 0) * M[a][b], 0)]));
    const avg = TFT_STRATS.reduce((s, a) => s + (x[a] || 0) * f[a], 0);
    x = Object.fromEntries(TFT_STRATS.map((a) => [a, avg > 0 ? ((x[a] || 0) * f[a]) / avg : 0]));
    hist.push({ ...x });
  }
  return hist;
}
export function startShares(takers) {
  const rest = (1 - takers) / 4;
  return { giver: rest, taker: takers, matcher: rest, generous: rest, grudger: rest };
}
const TFT_COLORS = { giver: "#2a9d8f", taker: "#d62828", matcher: "#457b9d", generous: "#e9a03b", grudger: "#6d597a" };
const TFT_T = {
  en: { title: "Generous tit for tat: who survives over generations?", noise: "Mistakes (chance a move flips)", forgive: "Generous player forgives this share of defections", takers: "Starting share of takers", rounds: "Rounds per encounter", run: "Run 100 generations", gen: "generation", final: "After 100 generations",
    names: { giver: "Always give (selfless giver)", taker: "Always take (taker)", matcher: "Tit for tat (matcher)", generous: "Generous tit for tat", grudger: "Grudger (never forgives)" },
    note: "Each encounter is a repeated prisoner's dilemma (both give 3 each, both take 1 each, giver vs taker 0 and 5). Strategies that earn more grow their share in the next generation.",
    tryThis: ["Default (5 % mistakes, forgive one defection in three): takers grow at first by exploiting the selfless givers, peak at about 23 % in generation 5, then vanish; generous tit for tat ends with about 70 % of the population.", "Set mistakes to 0: the reciprocating strategies tie, and forgiveness gives no edge. Generosity pays because the world is noisy.", "Set forgiveness to 1 (forgive everything): generous tit for tat becomes a selfless giver, and plain tit for tat takes over. Generous does not mean unconditional.", "Start with half takers: they climb to almost 60 % within five generations, then collapse below 10 % by generation 19. Cut the rounds to 5: the future matters less, and forgiving no longer wins."] },
  sl: { title: "Velikodušno milo za drago: kdo preživi skozi generacije?", noise: "Napake (verjetnost, da se poteza obrne)", forgive: "Velikodušni igralec odpusti ta delež izdaj", takers: "Začetni delež jemalcev", rounds: "Krogov na srečanje", run: "Zaženi 100 generacij", gen: "generacija", final: "Po 100 generacijah",
    names: { giver: "Vedno daj (nesebični dajalec)", taker: "Vedno vzemi (jemalec)", matcher: "Milo za drago (izravnalec)", generous: "Velikodušno milo za drago", grudger: "Zamerljivec (nikoli ne odpusti)" },
    note: "Vsako srečanje je ponavljajoča se zapornikova dilema (oba dasta: 3 vsak, oba vzameta: 1 vsak, dajalec proti jemalcu 0 in 5). Strategije, ki zaslužijo več, v naslednji generaciji povečajo svoj delež.",
    tryThis: ["Privzeto (5 % napak, odpusti vsako tretjo izdajo): jemalci najprej rastejo, ker izkoriščajo nesebične dajalce, dosežejo vrh pri okoli 23 % v 5. generaciji, nato izginejo; velikodušno milo za drago konča s približno 70 % populacije.", "Napake nastavi na 0: vzajemne strategije so izenačene, odpuščanje ne prinese prednosti. Velikodušnost se izplača, ker je svet hrupen.", "Odpuščanje nastavi na 1 (odpusti vse): velikodušni igralec postane nesebični dajalec, prevlado prevzame navadno milo za drago. Velikodušno ne pomeni brezpogojno.", "Začni s polovico jemalcev: v petih generacijah se povzpnejo na skoraj 60 %, do 19. generacije pa padejo pod 10 %. Kroge skrajšaj na 5: prihodnost šteje manj in odpuščanje ne zmaga več."] },
};
function chart(hist, lang) {
  const W = 520, H = 180, P = 28, n = hist.length - 1;
  const x = (g) => P + (g / n) * (W - P - 8), y = (v) => H - P + 4 - v * (H - P - 8);
  const lines = TFT_STRATS.map((k) => `<polyline fill="none" stroke="${TFT_COLORS[k]}" stroke-width="2" points="${hist.map((h, g) => `${x(g).toFixed(1)},${y(h[k]).toFixed(1)}`).join(" ")}"/>`).join("");
  const axis = `<line x1="${P}" y1="${y(0)}" x2="${W - 8}" y2="${y(0)}" stroke="currentColor" opacity=".4"/><line x1="${P}" y1="${y(0)}" x2="${P}" y2="${y(1)}" stroke="currentColor" opacity=".4"/>
    <text x="2" y="${y(1) + 4}" font-size="10" fill="currentColor">100 %</text><text x="${P + 2}" y="${H - 4}" font-size="10" fill="currentColor">0</text><text x="${W - 40}" y="${H - 4}" font-size="10" fill="currentColor">${n}</text>`;
  return `<svg viewBox="0 0 ${W} ${H}" class="gt-chart" role="img" aria-label="${lang === "sl" ? "Deleži strategij skozi generacije" : "Strategy shares over generations"}">${axis}${lines}</svg>`;
}
function mountTft(el, lang) {
  const tx = TFT_T[lang] || TFT_T.en;
  const p = { noise: 0.05, forgive: 0.35, takers: 0.2, rounds: 100 };
  el.classList.add("simw", "toolw", "gt-tft");
  const ctl = (id, min, max, step) => `<label class="small">${tx[id]}: <input type="range" min="${min}" max="${max}" step="${step}" value="${p[id]}" data-k="${id}"> <b data-v="${id}">${num(p[id], lang, id === "rounds" ? 0 : 2)}</b></label><br>`;
  el.innerHTML = `<div class="sim-head"><b>${esc(tx.title)}</b></div><p class="small muted">${esc(tx.note)}</p>
    ${ctl("noise", 0, 0.2, 0.01)}${ctl("forgive", 0, 1, 0.05)}${ctl("takers", 0, 0.6, 0.05)}${ctl("rounds", 5, 200, 5)}
    <button data-run>${tx.run}</button><div data-out></div>${tryBox(lang, tx.tryThis)}`;
  el.querySelectorAll("[data-k]").forEach((x) => (x.oninput = () => { p[x.dataset.k] = Number(x.value); el.querySelector(`[data-v=${x.dataset.k}]`).textContent = num(p[x.dataset.k], lang, x.dataset.k === "rounds" ? 0 : 2); }));
  const go = () => {
    const M = payoffMatrix({ noise: p.noise, forgive: p.forgive, rounds: p.rounds, reps: 20 });
    const hist = evolve(M, startShares(p.takers), 100), last = hist[hist.length - 1];
    const rank = [...TFT_STRATS].sort((a, b) => last[b] - last[a]);
    el.querySelector("[data-out]").innerHTML = chart(hist, lang) +
      `<p class="small"><b>${tx.final}:</b></p>` + rank.map((k) => `<div class="small"><span class="gt-dot" style="background:${TFT_COLORS[k]}"></span>${esc(tx.names[k])}: <b>${Math.round(100 * last[k])} %</b></div>`).join("");
  };
  el.querySelector("[data-run]").onclick = go;
  go();
}

// ---------- 5. Giving log: the 100-hour rule and chunking (chapter 6) ----------
// entries: [{date, hours, what}]. Year to date, weekly pace since the first entry, projection, and how much of the giving came in chunks (days ≥ 2 h).
export function givingStats(entries, now = today()) {
  const year = now.slice(0, 4), ys = entries.filter((e) => e.date.slice(0, 4) === year && e.date <= now);
  const hours = ys.reduce((s, e) => s + (Number(e.hours) || 0), 0);
  // Pace is measured from the first entry this year (at least one week), so a log started in December isn't diluted.
  const first = ys.reduce((m, e) => (e.date < m ? e.date : m), now);
  const start = new Date(first + "T12:00:00"), end = new Date(now + "T12:00:00");
  const weeks = Math.max(1, (end - start) / 86400000 / 7);
  const byDay = {}; ys.forEach((e) => (byDay[e.date] = (byDay[e.date] || 0) + (Number(e.hours) || 0)));
  const days = Object.keys(byDay).length, chunkDays = Object.values(byDay).filter((h) => h >= 2);
  const chunkHours = chunkDays.reduce((s, h) => s + h, 0);
  return { hours, weeks, pace: hours / weeks, projected: (hours / weeks) * 52, days, chunkDays: chunkDays.length, chunkShare: hours ? chunkHours / hours : 0 };
}
const GIV_T = {
  en: { title: "Giving log: 100 hours a year, in chunks", intro: "Research Grant cites finds the well-being benefits of volunteering around 100 hours a year (about 2 hours a week); more adds little. Bundling acts of giving into one day tends to feel better than spreading them thin.",
    hours: "Hours", what: "What (mentoring, volunteering, helping a colleague…)", add: "Add", ytd: "This year", pace: "Pace", perWeek: "h/week", proj: "Projected for the year", chunks: "Given in chunks (days with 2 h or more)", none: "Nothing logged yet.", del: "delete",
    msg: (s) => s.projected < 50 ? "Below 50 hours a year: there's room to give more, if it's the kind of giving that energizes you." : s.projected <= 200 ? "Near the 100-hour sweet spot. Keep it sustainable: protect the time and see the impact." : "Well above 100 hours. Check your energy: are you giving in ways you choose, and do you see the effect?",
    tryThis: ["Log a month of giving, including small things at work, not only formal volunteering.", "Compare chunked weeks with sprinkled ones: in Lyubomirsky's study, people who did five kind acts in one day each week got happier, while those who spread them out did not.", "If you're far above 100 hours and tired, open the burnout simulation: impact and self-care matter more than hours.", "Pick one 2-hour block next week for a single kind of giving you enjoy."] },
  sl: { title: "Dnevnik dajanja: 100 ur na leto, v blokih", intro: "Raziskave, ki jih navaja Grant, kažejo, da se koristi prostovoljstva za dobro počutje pokažejo pri okoli 100 urah na leto (približno 2 uri na teden); več ne doda veliko. Dejanja dajanja, združena v en dan, običajno prinesejo več zadovoljstva kot razpršena.",
    hours: "Ure", what: "Kaj (mentorstvo, prostovoljstvo, pomoč sodelavcu …)", add: "Dodaj", ytd: "Letos", pace: "Tempo", perWeek: "h/teden", proj: "Napoved za leto", chunks: "Dano v blokih (dnevi z 2 urama ali več)", none: "Še nič zapisanega.", del: "izbriši",
    msg: (s) => s.projected < 50 ? "Manj kot 50 ur na leto: prostor za več dajanja, če je to dajanje, ki ti daje energijo." : s.projected <= 200 ? "Blizu najboljše točke 100 ur. Ohrani vzdržnost: zavaruj čas in glej učinek." : "Precej nad 100 urami. Preveri energijo: daješ na načine, ki jih izbereš sam, in vidiš učinek?",
    tryThis: ["En mesec zapisuj dajanje, tudi drobne stvari na delu, ne le formalnega prostovoljstva.", "Primerjaj tedne z bloki in razpršene tedne: v raziskavi Lyubomirskyjeve so bili ljudje, ki so pet prijaznih dejanj naredili v enem dnevu na teden, srečnejši, tisti, ki so jih razpršili, pa ne.", "Če si precej nad 100 urami in utrujen, odpri simulacijo izgorelosti: učinek in skrb zase štejeta več kot ure.", "Izberi en dveurni blok prihodnji teden za eno vrsto dajanja, v kateri uživaš."] },
};
function mountGiving(el, lang) {
  const tx = GIV_T[lang] || GIV_T.en;
  el.classList.add("simw", "toolw", "gt-giv");
  const draw = () => {
    const xs = store.get("giving", []), s = givingStats(xs);
    el.innerHTML = `<div class="sim-head"><b>${esc(tx.title)}</b></div><p class="small muted">${esc(tx.intro)}</p>
      <div class="gt-row"><input type="number" min="0.25" max="24" step="0.25" value="1" data-h style="width:5em"> ${tx.hours}<input data-what placeholder="${esc(tx.what)}"><button data-add>${tx.add}</button></div>
      <p class="small">${tx.ytd}: <b>${num(s.hours, lang)} h</b> · ${tx.pace}: <b>${num(s.pace, lang)} ${tx.perWeek}</b> · ${tx.proj}: <b>${Math.round(s.projected)} h</b> · ${tx.chunks}: <b>${s.chunkDays}</b> (${Math.round(100 * s.chunkShare)} %)</p>
      <div class="hp-meter"><div class="bar" style="width:${Math.min(100, Math.round(s.projected))}%"></div></div>
      ${xs.length ? `<p class="hp-msg">${esc(tx.msg(s))}</p>` : ""}
      ${xs.length ? xs.slice(-8).reverse().map((e) => `<div class="ta-entry small"><span class="muted">${esc(e.date)}</span> · <b>${num(Number(e.hours), lang, 2)} h</b> ${esc(e.what)} <button class="small" data-del="${e.id}">${tx.del}</button></div>`).join("") : `<p class="small muted">${tx.none}</p>`}
      ${tryBox(lang, tx.tryThis)}`;
    el.querySelector("[data-add]").onclick = () => {
      const h = Number(el.querySelector("[data-h]").value); if (!(h > 0)) return;
      xs.push({ id: Date.now(), date: today(), hours: h, what: el.querySelector("[data-what]").value.trim() }); store.set("giving", xs); draw();
    };
    el.querySelectorAll("[data-del]").forEach((b) => (b.onclick = () => { store.set("giving", xs.filter((e) => String(e.id) !== b.dataset.del)); draw(); }));
  };
  draw();
}

export const GIVE_TOOLS = {
  style: { title: { en: "Reciprocity style mirror", sl: "Ogledalo sloga vzajemnosti" }, mount: mountStyle },
  favor: { title: { en: "Five-minute favors and dormant ties", sl: "Petminutne usluge in speče vezi" }, mount: mountFavor },
  credit: { title: { en: "Who did the work? Responsibility bias", sl: "Kdo je naredil delo? Pristranost odgovornosti" }, mount: mountCredit },
  tft: { title: { en: "Generous tit for tat tournament", sl: "Turnir velikodušnega mila za drago" }, mount: mountTft },
  giving: { title: { en: "Giving log: 100 hours, in chunks", sl: "Dnevnik dajanja: 100 ur, v blokih" }, mount: mountGiving },
};
