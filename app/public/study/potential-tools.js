// Practice tools for "Hidden Potential" (Adam Grant). Same contract as tools.js:
// a tool is { title: {en, sl}, mount(el, lang) }, embedded in a page with  > [!sim] id.
// Everything personal stays in this browser's localStorage (prefix "hp:"). Pure helpers are exported for tests.
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const store = {
  get: (k, d) => { try { return JSON.parse(localStorage.getItem("hp:" + k)) ?? d; } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem("hp:" + k, JSON.stringify(v)); } catch { /* private mode */ } },
};
const tryBox = (lang, items) => `<div class="sim-try"><b>${lang === "sl" ? "Poskusi" : "Try this"}</b><ul>${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`;
export const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const lastDays = (n, end = new Date()) => Array.from({ length: n }, (_, i) => today(new Date(end.getFullYear(), end.getMonth(), end.getDate() - (n - 1 - i))));

// ---------- 1. Mistake quota / discomfort log (chapter 1) ----------
export const DISCOMFORT_KINDS = ["awkward", "mistake", "early"];
// Streak = consecutive days, ending today (or yesterday if today isn't done yet), on which the quota was met.
export function streak(log, quota, end = new Date()) {
  const met = (d) => DISCOMFORT_KINDS.reduce((s, k) => s + ((log[d] || {})[k] || 0), 0) >= quota;
  let days = lastDays(400, end).reverse();
  if (!met(days[0])) days = days.slice(1);
  let n = 0;
  for (const d of days) { if (met(d)) n++; else break; }
  return n;
}
const DIS_T = {
  en: { title: "Mistake quota: a daily discomfort log", quota: "Daily quota", kinds: { awkward: "Felt awkward (stayed with it)", mistake: "Made a mistake (and noticed it)", early: "Jumped in before I felt ready" },
    today: "Today", of: "of", met: "Quota met. That awkward feeling is the sign it's working.", left: "to go", streak: "day streak", undo: "undo", last14: "Last 14 days",
    reframe: ["Your goal today is to feel awkward.", "A mistake is data about where your edge is.", "Benny Lewis aimed for 200 mistakes a day in a new language.", "Discomfort is a sign of progress, not a signal to stop.", "Count attempts, not successes."],
    tryThis: ["Pick one skill (a language, writing, public speaking) and set a quota you'll actually reach, e.g. 10.", "Each time you feel the cringe and don't back away, tap the first button.", "At the end of the week, look at the bars: days with more discomfort are usually the days you learned most.", "Raise the quota once you meet it five days in a row."] },
  sl: { title: "Kvota napak: dnevnik nelagodja", quota: "Dnevna kvota", kinds: { awkward: "Bilo mi je nerodno (in sem vztrajal)", mistake: "Naredil sem napako (in jo opazil)", early: "Skočil sem v vodo, preden sem bil pripravljen" },
    today: "Danes", of: "od", met: "Kvota dosežena. Občutek nerodnosti je znak, da deluje.", left: "še", streak: "dni zapored", undo: "razveljavi", last14: "Zadnjih 14 dni",
    reframe: ["Tvoj današnji cilj je, da ti je nerodno.", "Napaka je podatek o tem, kje je tvoja meja.", "Benny Lewis si je pri novem jeziku zadal 200 napak na dan.", "Nelagodje je znak napredka, ne znak za ustavitev.", "Štej poskuse, ne uspehov."],
    tryThis: ["Izberi eno veščino (jezik, pisanje, nastopanje) in kvoto, ki jo boš res dosegel, npr. 10.", "Vsakič, ko te spreleti nerodnost in se ne umakneš, pritisni prvi gumb.", "Ob koncu tedna poglej stolpce: dnevi z več nelagodja so običajno dnevi, ko si se največ naučil.", "Kvoto dvigni, ko jo dosežeš pet dni zapored."] },
};
function mountDiscomfort(el, lang) {
  const tx = DIS_T[lang] || DIS_T.en;
  const st = store.get("discomfort", { quota: 10, log: {}, skill: "" });
  el.classList.add("simw", "toolw", "hp-dis");
  el.innerHTML = `
    <div class="sim-head"><b>${esc(tx.title)}</b><span class="muted small" data-streak></span></div>
    <div class="hp-row"><label class="small">${tx.quota} <input type="number" min="1" max="500" data-quota style="width:5em"></label>
      <input data-skill placeholder="${lang === "sl" ? "veščina, npr. španščina" : "skill, e.g. Spanish"}" maxlength="40"></div>
    <div class="hp-kinds">${DISCOMFORT_KINDS.map((k) => `<button class="hp-big" data-k="${k}">+1 · ${esc(tx.kinds[k])} <b data-n="${k}">0</b></button>`).join("")}</div>
    <div class="hp-meter"><div class="bar" data-bar></div></div>
    <p class="small" data-status></p>
    <p class="hp-quote" data-quote></p>
    <h4 class="small">${tx.last14}</h4><div class="hp-bars" data-bars></div>
    <p class="small"><button class="small ghost" data-undo>${tx.undo}</button></p>
    ${tryBox(lang, tx.tryThis)}`;
  const $ = (s) => el.querySelector(s);
  $("[data-quota]").value = st.quota; $("[data-skill]").value = st.skill || "";
  let last = null;
  const draw = () => {
    const d = today(), day = st.log[d] || {};
    const total = DISCOMFORT_KINDS.reduce((s, k) => s + (day[k] || 0), 0);
    DISCOMFORT_KINDS.forEach((k) => ($(`[data-n="${k}"]`).textContent = day[k] || 0));
    $("[data-bar]").style.width = Math.min(100, (100 * total) / st.quota) + "%";
    $("[data-status]").innerHTML = `${tx.today}: <b>${total}</b> ${tx.of} ${st.quota}. ${total >= st.quota ? esc(tx.met) : `${tx.left} ${st.quota - total}.`}`;
    $("[data-streak]").textContent = `${streak(st.log, st.quota)} ${tx.streak}`;
    $("[data-quote]").textContent = tx.reframe[(total + new Date().getDate()) % tx.reframe.length];
    const days = lastDays(14), max = Math.max(st.quota, ...days.map((x) => DISCOMFORT_KINDS.reduce((s, k) => s + ((st.log[x] || {})[k] || 0), 0)));
    $("[data-bars]").innerHTML = days.map((x) => {
      const n = DISCOMFORT_KINDS.reduce((s, k) => s + ((st.log[x] || {})[k] || 0), 0);
      return `<div class="hp-col${n >= st.quota ? " ok" : ""}" title="${x}: ${n}"><i style="height:${Math.round((100 * n) / max)}%"></i><span>${x.slice(8)}</span></div>`;
    }).join("");
  };
  el.querySelectorAll("[data-k]").forEach((b) => (b.onclick = () => {
    const d = today(); st.log[d] = st.log[d] || {}; st.log[d][b.dataset.k] = (st.log[d][b.dataset.k] || 0) + 1;
    last = b.dataset.k; store.set("discomfort", st); draw();
  }));
  $("[data-undo]").onclick = () => { const d = today(); if (last && st.log[d]?.[last] > 0) { st.log[d][last]--; last = null; store.set("discomfort", st); draw(); } };
  $("[data-quota]").oninput = (e) => { st.quota = Math.max(1, Number(e.target.value) || 1); store.set("discomfort", st); draw(); };
  $("[data-skill]").oninput = (e) => { st.skill = e.target.value; store.set("discomfort", st); };
  draw();
}

// ---------- 2. Judging committee (chapter 3) ----------
// Score: everyone rates 0–10, then answers "how could it get closer to a 10?".
export function committeeVerdict(scores, aspirational = 9, acceptable = 8) {
  const xs = scores.filter((x) => Number.isFinite(x));
  if (!xs.length) return { n: 0 };
  const mean = xs.reduce((a, b) => a + b, 0) / xs.length;
  const min = Math.min(...xs);
  const atAsp = xs.filter((x) => x >= aspirational).length;
  const ok = min >= acceptable; // the book's rule of thumb: satisfied if everyone gives at least the acceptable score
  const done = ok && atAsp / xs.length >= 0.5;
  return { n: xs.length, mean, min, atAsp, ok, done };
}
const COM_T = {
  en: { title: "Judging committee", work: "What are you showing them?", workPh: "e.g. the first chapter of my thesis", add: "+ member", name: "Name", role: "Insider / outsider", insider: "insider", outsider: "outsider", score: "0–10", advice: "How could it get closer to a 10?",
    asp: "Aspirational target", acc: "Acceptable target", mean: "Average", min: "Lowest", atAsp: "at or above the aspirational target", ask: "Message to send", proud: "Would I be proud if this were the only thing people ever saw of my work?",
    verdictDone: "Ship it: everyone is at or above the acceptable target and most are at the aspirational one.", verdictOk: "Acceptable: everyone gives at least the acceptable score. Use the advice below to aim for the aspirational target, or decide it's good enough.",
    verdictNo: "Not yet: at least one judge is below the acceptable target. Start with the advice from the lowest scores.", empty: "Add 5–7 judges, a mix of insiders and outsiders.", balance: "Tip: you have no outsiders; they catch what insiders are too close to see.", size: "Grant suggests 5–7 judges.", sorted: "Advice, starting with the lowest score",
    msg: (w) => `Hi! I'm working on ${w || "something"} and I'd value your eye. On a scale of 0 to 10, how would you rate it? And what is one thing that would bring it closer to a 10?`,
    tryThis: ["Pick 5–7 people with complementary skills: a few who know the field and a few outsiders who represent the audience.", "Send the message below; ask for a number first, then the one thing to improve.", "Set the aspirational target to 9 and the acceptable one to 8, as in the book; you can stop improving once everyone is at 8.", "Read the advice from the lowest score first: that judge sees the gap you can't."] },
  sl: { title: "Ocenjevalna komisija", work: "Kaj jim pokažeš?", workPh: "npr. prvo poglavje diplomske naloge", add: "+ član", name: "Ime", role: "Notranji / zunanji", insider: "notranji", outsider: "zunanji", score: "0–10", advice: "Kaj bi to približalo desetki?",
    asp: "Želeni cilj", acc: "Sprejemljivi cilj", mean: "Povprečje", min: "Najnižja", atAsp: "pri želenem cilju ali višje", ask: "Sporočilo, ki ga pošlješ", proud: "Bi bil ponosen, če bi bilo to edino, kar bi ljudje kdaj videli od mojega dela?",
    verdictDone: "Oddaj: vsi so pri sprejemljivem cilju ali višje, večina pri želenem.", verdictOk: "Sprejemljivo: vsi dajo vsaj sprejemljivo oceno. Z nasveti spodaj ciljaj na želeni cilj ali se odloči, da je dovolj dobro.",
    verdictNo: "Še ne: vsaj en ocenjevalec je pod sprejemljivim ciljem. Začni z nasveti najnižjih ocen.", empty: "Dodaj 5–7 ocenjevalcev, mešanico notranjih in zunanjih.", balance: "Namig: nimaš zunanjih; ti opazijo, česar notranji zaradi bližine ne vidijo.", size: "Grant predlaga 5–7 ocenjevalcev.", sorted: "Nasveti, od najnižje ocene navzgor",
    msg: (w) => `Živjo! Delam na ${w || "nečem"} in bi mi tvoje mnenje veliko pomenilo. Kako bi to ocenil na lestvici od 0 do 10? In kaj je ena stvar, ki bi to približala desetki?`,
    tryThis: ["Izberi 5–7 ljudi z dopolnjujočimi se znanji: nekaj, ki poznajo področje, in nekaj zunanjih, ki predstavljajo občinstvo.", "Pošlji sporočilo spodaj; najprej prosi za številko, nato za eno stvar, ki bi jo izboljšali.", "Želeni cilj nastavi na 9, sprejemljivega na 8, kot v knjigi; izboljševanje lahko ustaviš, ko so vsi pri 8.", "Najprej preberi nasvet najnižje ocene: ta ocenjevalec vidi vrzel, ki je ti ne."] },
};
function mountCommittee(el, lang) {
  const tx = COM_T[lang] || COM_T.en;
  const st = store.get("committee", { work: "", asp: 9, acc: 8, proud: false, members: [] });
  el.classList.add("simw", "toolw", "hp-com");
  el.innerHTML = `
    <div class="sim-head"><b>${esc(tx.title)}</b><span class="sim-btns"><button class="small" data-add>${tx.add}</button></span></div>
    <label class="small">${tx.work} <input data-work placeholder="${esc(tx.workPh)}" maxlength="80" style="width:100%"></label>
    <div class="hp-row small"><label>${tx.asp} <input type="number" min="0" max="10" data-asp style="width:4em"></label><label>${tx.acc} <input type="number" min="0" max="10" data-acc style="width:4em"></label></div>
    <div data-rows></div>
    <div data-out></div>
    <label class="chk small"><input type="checkbox" data-proud> ${esc(tx.proud)}</label>
    <details class="small"><summary>${tx.ask}</summary><p class="hp-msg" data-msg></p></details>
    ${tryBox(lang, tx.tryThis)}`;
  const $ = (s) => el.querySelector(s);
  $("[data-work]").value = st.work; $("[data-asp]").value = st.asp; $("[data-acc]").value = st.acc; $("[data-proud]").checked = !!st.proud;
  const save = () => store.set("committee", st);
  const rows = () => {
    $("[data-rows]").innerHTML = st.members.map((m, i) => `
      <div class="hp-member" data-i="${i}">
        <input data-f="name" placeholder="${tx.name}" value="${esc(m.name)}" maxlength="30">
        <select data-f="role"><option value="in"${m.role === "in" ? " selected" : ""}>${tx.insider}</option><option value="out"${m.role === "out" ? " selected" : ""}>${tx.outsider}</option></select>
        <input data-f="score" type="number" min="0" max="10" step="0.5" placeholder="${tx.score}" value="${m.score ?? ""}" style="width:4.5em">
        <input data-f="advice" placeholder="${esc(tx.advice)}" value="${esc(m.advice)}" maxlength="200">
        <button class="small ghost" data-del="${i}">×</button>
      </div>`).join("");
    el.querySelectorAll(".hp-member [data-f]").forEach((inp) => (inp.oninput = inp.onchange = () => {
      const m = st.members[Number(inp.closest("[data-i]").dataset.i)];
      m[inp.dataset.f] = inp.dataset.f === "score" ? (inp.value === "" ? null : Math.max(0, Math.min(10, Number(inp.value)))) : inp.value;
      save(); out();
    }));
    el.querySelectorAll("[data-del]").forEach((b) => (b.onclick = () => { st.members.splice(Number(b.dataset.del), 1); save(); rows(); out(); }));
  };
  const out = () => {
    const v = committeeVerdict(st.members.map((m) => (m.score === null || m.score === undefined || m.score === "" ? NaN : Number(m.score))), st.asp, st.acc);
    const tips = [];
    if (st.members.length && !st.members.some((m) => m.role === "out")) tips.push(tx.balance);
    if (st.members.length && (st.members.length < 5 || st.members.length > 7)) tips.push(tx.size);
    const advice = st.members.filter((m) => m.advice && Number.isFinite(Number(m.score))).sort((a, b) => a.score - b.score);
    $("[data-out]").innerHTML = !v.n ? `<p class="muted small">${tx.empty}</p>` : `
      <p class="small">${tx.mean}: <b>${v.mean.toFixed(1)}</b> · ${tx.min}: <b>${v.min}</b> · ${v.atAsp}/${v.n} ${tx.atAsp}</p>
      <p class="${v.ok ? "" : "warn "}small"><b>${esc(v.done ? tx.verdictDone : v.ok ? tx.verdictOk : tx.verdictNo)}</b></p>
      ${tips.map((t) => `<p class="muted small">${esc(t)}</p>`).join("")}
      ${advice.length ? `<h4 class="small">${tx.sorted}</h4><ol class="small">${advice.map((m) => `<li><b>${esc(m.score)}</b> ${esc(m.name)}: ${esc(m.advice)}</li>`).join("")}</ol>` : ""}`;
    $("[data-msg]").textContent = tx.msg(st.work);
  };
  $("[data-add]").onclick = () => { st.members.push({ name: "", role: st.members.length % 2 ? "out" : "in", score: null, advice: "" }); save(); rows(); out(); };
  $("[data-work]").oninput = (e) => { st.work = e.target.value; save(); out(); };
  $("[data-asp]").oninput = (e) => { st.asp = Number(e.target.value); save(); out(); };
  $("[data-acc]").oninput = (e) => { st.acc = Number(e.target.value); save(); out(); };
  $("[data-proud]").onchange = (e) => { st.proud = e.target.checked; save(); };
  if (!st.members.length) for (let i = 0; i < 5; i++) st.members.push({ name: "", role: i < 3 ? "in" : "out", score: null, advice: "" });
  rows(); out();
}

// ---------- 3. Deliberate play session designer (chapter 4) ----------
// Break the skill into elements, turn each into a game with a number and a time to beat,
// rotate (interleave) the games in short blocks and put a short break between blocks.
export function playPlan({ minutes = 60, block = 20, brk = 5, elements = [] } = {}) {
  const els = elements.filter((e) => e && String(e.name || "").trim());
  const rows = [];
  if (!els.length || block <= 0) return rows;
  let t = 0, i = 0;
  while (t + Math.min(block, 5) <= minutes) {
    const len = Math.min(block, minutes - t);
    rows.push({ kind: "play", el: i % els.length, start: t, end: t + len });
    t += len; i++;
    if (t + brk + Math.min(block, 5) <= minutes && brk > 0) { rows.push({ kind: "break", start: t, end: t + brk }); t += brk; }
    else if (brk > 0) break;
  }
  return rows;
}
const PLAY_T = {
  en: { title: "Deliberate play: design a practice session", skill: "Skill", skillPh: "e.g. basketball shooting, Spanish, piano", minutes: "Session (min)", block: "Block (min)", brk: "Break (min)",
    el: "Element of the skill", game: "Game (how it becomes fun)", target: "Number to beat", best: "Best", add: "+ element", plan: "Plan", time: "Time", what: "What", brkRow: "Break: walk, stretch, no screens",
    start: "Start", pause: "Pause", reset: "Reset", score: "Score", log: "save", beat: "New record! You beat your own number.", missed: "Not this time; the number stays. Change one thing in the game.",
    empty: "Add at least one element of the skill.", note: "Grant's examples: Brandon Payne gave Stephen Curry a time and a number to beat and changed the challenge about every 20 minutes; a 5–10 minute break helps consolidation.",
    tryThis: ["Split the skill into 3–4 elements (for shooting: footwork, release, shots off the dribble, shots under fatigue).", "For each, invent a game with a clear number and a time limit: '7 of 10 from the corner in 60 seconds'.", "Keep blocks around 20 minutes and rotate the games (interleaving) instead of finishing one element at a time.", "Log your score after each block: you compete against your previous self, not against others."] },
  sl: { title: "Namerna igra: načrtuj vadbo", skill: "Veščina", skillPh: "npr. met na koš, španščina, klavir", minutes: "Vadba (min)", block: "Blok (min)", brk: "Odmor (min)",
    el: "Element veščine", game: "Igra (kako postane zabavno)", target: "Številka, ki jo premagaš", best: "Rekord", add: "+ element", plan: "Načrt", time: "Čas", what: "Kaj", brkRow: "Odmor: sprehod, raztezanje, brez zaslonov",
    start: "Začni", pause: "Premor", reset: "Ponastavi", score: "Rezultat", log: "shrani", beat: "Nov rekord! Premagal si lastno številko.", missed: "Tokrat ne; številka ostane. Spremeni eno stvar v igri.",
    empty: "Dodaj vsaj en element veščine.", note: "Grantovi primeri: Brandon Payne je Stephenu Curryju dal čas in številko, ki ju mora premagati, izziv pa je menjal približno vsakih 20 minut; 5–10-minutni odmor pomaga utrjevanju.",
    tryThis: ["Razdeli veščino na 3–4 elemente (pri metu: delo nog, izmet, met iz vodenja, met v utrujenosti).", "Za vsakega si izmisli igro z jasno številko in časovno omejitvijo: »7 od 10 iz kota v 60 sekundah«.", "Bloki naj trajajo okoli 20 minut, igre pa menjavaj (prepletanje), namesto da končaš en element naenkrat.", "Po vsakem bloku vpiši rezultat: tekmuješ s svojim prejšnjim jazom, ne z drugimi."] },
};
const fmt = (m) => `${Math.floor(m / 60) ? Math.floor(m / 60) + ":" + String(m % 60).padStart(2, "0") : m}′`;
function mountPlay(el, lang) {
  const tx = PLAY_T[lang] || PLAY_T.en;
  const st = store.get("play", { skill: "", minutes: 60, block: 20, brk: 5, elements: [] });
  if (!st.elements.length) st.elements = [{ name: "", game: "", target: "", best: null }, { name: "", game: "", target: "", best: null }, { name: "", game: "", target: "", best: null }];
  el.classList.add("simw", "toolw", "hp-play");
  el.innerHTML = `
    <div class="sim-head"><b>${esc(tx.title)}</b><span class="sim-btns"><button class="small" data-add>${tx.add}</button></span></div>
    <label class="small">${tx.skill} <input data-skill placeholder="${esc(tx.skillPh)}" maxlength="50" style="width:100%"></label>
    <div class="hp-row small"><label>${tx.minutes} <input type="number" min="10" max="240" step="5" data-minutes style="width:4.5em"></label>
      <label>${tx.block} <input type="number" min="5" max="60" step="5" data-block style="width:4em"></label>
      <label>${tx.brk} <input type="number" min="0" max="15" data-brk style="width:4em"></label></div>
    <div data-els></div>
    <h4 class="small">${tx.plan}</h4><div data-plan></div>
    <div class="hp-row"><button data-go>${tx.start}</button><button class="ghost" data-reset>${tx.reset}</button><b data-clock class="hp-big"></b></div>
    <p class="small" data-msg></p>
    <p class="muted small">${esc(tx.note)}</p>
    ${tryBox(lang, tx.tryThis)}`;
  const $ = (s) => el.querySelector(s);
  const save = () => store.set("play", st);
  ["skill", "minutes", "block", "brk"].forEach((k) => {
    $(`[data-${k}]`).value = st[k];
    $(`[data-${k}]`).oninput = (e) => { st[k] = k === "skill" ? e.target.value : Math.max(0, Number(e.target.value) || 0); save(); stop(); plan(); };
  });
  let rows = [], cur = 0, left = 0, timer = null;
  const els = () => {
    $("[data-els]").innerHTML = st.elements.map((e, i) => `
      <div class="hp-member" data-i="${i}">
        <input data-f="name" placeholder="${esc(tx.el)}" value="${esc(e.name)}" maxlength="40">
        <input data-f="game" placeholder="${esc(tx.game)}" value="${esc(e.game)}" maxlength="80">
        <input data-f="target" placeholder="${esc(tx.target)}" value="${esc(e.target)}" maxlength="12" style="width:6em">
        <span class="small muted">${tx.best}: <b>${e.best ?? "–"}</b></span>
        <button class="small ghost" data-del="${i}">×</button>
      </div>`).join("");
    el.querySelectorAll("[data-els] [data-f]").forEach((inp) => (inp.oninput = () => { st.elements[Number(inp.closest("[data-i]").dataset.i)][inp.dataset.f] = inp.value; save(); plan(); }));
    el.querySelectorAll("[data-del]").forEach((b) => (b.onclick = () => { st.elements.splice(Number(b.dataset.del), 1); save(); stop(); els(); plan(); }));
  };
  const named = () => st.elements.filter((e) => String(e.name || "").trim());
  const plan = () => {
    rows = playPlan(st);
    const ne = named();
    $("[data-plan]").innerHTML = !rows.length ? `<p class="muted small">${tx.empty}</p>` : `<table class="hp-plan small"><tr><th>${tx.time}</th><th>${tx.what}</th><th>${tx.score}</th></tr>${rows.map((r, i) => {
      if (r.kind === "break") return `<tr class="brk${i === cur && timer ? " now" : ""}"><td>${fmt(r.start)}–${fmt(r.end)}</td><td colspan="2">${esc(tx.brkRow)}</td></tr>`;
      const e = ne[r.el];
      return `<tr class="${i === cur && timer ? "now" : ""}"><td>${fmt(r.start)}–${fmt(r.end)}</td><td><b>${esc(e.name)}</b>${e.game ? ` · ${esc(e.game)}` : ""}${e.target ? ` · <i>${esc(e.target)}</i>` : ""}</td>
        <td><input type="number" data-score="${i}" style="width:4.5em"> <button class="small ghost" data-log="${i}">${tx.log}</button></td></tr>`;
    }).join("")}</table>`;
    el.querySelectorAll("[data-log]").forEach((b) => (b.onclick = () => {
      const i = Number(b.dataset.log), v = Number(el.querySelector(`[data-score="${i}"]`).value);
      if (!Number.isFinite(v) || el.querySelector(`[data-score="${i}"]`).value === "") return;
      const e = named()[rows[i].el], tgt = Number(e.target), better = e.best === null || e.best === undefined || v > e.best;
      if (better) e.best = v;
      $("[data-msg]").textContent = (Number.isFinite(tgt) && e.target !== "" ? v >= tgt : better) ? tx.beat : tx.missed;
      save(); els(); plan();
    }));
  };
  const tick = () => {
    if (left <= 0) { cur++; if (cur >= rows.length) { stop(); return; } left = (rows[cur].end - rows[cur].start) * 60; plan(); }
    left--; const m = Math.floor(left / 60), s = left % 60;
    $("[data-clock]").textContent = `${m}:${String(s).padStart(2, "0")}`;
  };
  function stop() { clearInterval(timer); timer = null; $("[data-go]").textContent = tx.start; }
  $("[data-go]").onclick = () => {
    if (timer) { stop(); plan(); return; }
    if (!rows.length) return;
    if (left <= 0) { cur = 0; left = (rows[0].end - rows[0].start) * 60; }
    timer = setInterval(tick, 1000); $("[data-go]").textContent = tx.pause; plan();
  };
  $("[data-reset]").onclick = () => { stop(); cur = 0; left = 0; $("[data-clock]").textContent = ""; plan(); };
  $("[data-add]").onclick = () => { st.elements.push({ name: "", game: "", target: "", best: null }); save(); els(); plan(); };
  els(); plan();
}

export const POTENTIAL_TOOLS = {
  discomfort: { title: { en: DIS_T.en.title, sl: DIS_T.sl.title }, mount: mountDiscomfort },
  committee: { title: { en: COM_T.en.title, sl: COM_T.sl.title }, mount: mountCommittee },
  play: { title: { en: PLAY_T.en.title, sl: PLAY_T.sl.title }, mount: mountPlay },
};
