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

// ---------- 4. Brainwriting (chapter 8) ----------
// Generate alone → pool anonymously → rate alone → discuss the top ideas. One device, passed around.
export function seededShuffle(arr, seed = 1) {
  const a = arr.slice(); let s = seed >>> 0 || 1;
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
// ratings: { rater: { ideaId: 1..5 } } → ideas sorted by mean rating (desc), with n and spread (sd).
export function rankIdeas(ideas, ratings) {
  return ideas.map((idea) => {
    const xs = Object.values(ratings || {}).map((r) => r[idea.id]).filter((x) => Number.isFinite(x));
    const n = xs.length, mean = n ? xs.reduce((a, b) => a + b, 0) / n : 0;
    const sd = n > 1 ? Math.sqrt(xs.reduce((a, b) => a + (b - mean) ** 2, 0) / (n - 1)) : 0;
    return { ...idea, n, mean, sd };
  }).sort((a, b) => b.mean - a.mean || b.n - a.n);
}
const BW_T = {
  en: { title: "Brainwriting: generate alone, judge alone, then talk", q: "Problem or question", qPh: "e.g. How could we cut onboarding time in half?", people: "Participants (comma-separated)",
    steps: ["1 Generate", "2 Pool", "3 Rate", "4 Discuss"], who: "Who is at the keyboard?", idea: "One idea per entry", add: "Add idea", hidden: "ideas so far (hidden from others)", next: "Next step", back: "Back", reset: "Start over",
    pool: "All ideas, shuffled and anonymous. Nobody knows whose idea is whose.", rateHelp: "Rate each idea 1–5 on your own. Hand the device to the next person when done.", done: "rated", top: "Ranked by average rating", spread: "spread",
    split: "High spread: the group disagrees. Discuss this one first.", none: "No ideas yet.", min: "min", timer: "Timer",
    tryThis: ["Write the question at the top, list participants, and give everyone 5–10 minutes alone to write ideas (pass the device around).", "Step 2 shows the pool shuffled: no names, no seniority, no loudest voice.", "In step 3 everyone rates privately. Only then (step 4) does the group talk, starting with the top ideas and the ones with the biggest disagreement.", "Compare with a normal meeting: count how many ideas came from the quietest person."] },
  sl: { title: "Možgansko pisanje: sam ustvari, sam oceni, nato se pogovorite", q: "Problem ali vprašanje", qPh: "npr. Kako bi prepolovili čas uvajanja novih sodelavcev?", people: "Udeleženci (ločeni z vejico)",
    steps: ["1 Ustvari", "2 Zberi", "3 Oceni", "4 Pogovor"], who: "Kdo je za tipkovnico?", idea: "Ena ideja na vnos", add: "Dodaj idejo", hidden: "idej do zdaj (skrite pred drugimi)", next: "Naslednji korak", back: "Nazaj", reset: "Začni znova",
    pool: "Vse ideje, premešane in anonimne. Nihče ne ve, čigava je katera.", rateHelp: "Vsako idejo sam oceni od 1 do 5. Ko končaš, napravo daj naslednjemu.", done: "ocenil", top: "Razvrščeno po povprečni oceni", spread: "razpršenost",
    split: "Velika razpršenost: skupina se ne strinja. O tej se pogovorite najprej.", none: "Še ni idej.", min: "min", timer: "Časovnik",
    tryThis: ["Na vrh napiši vprašanje, naštej udeležence in vsakemu daj 5–10 minut, da sam zapiše ideje (napravo si podajate).", "2. korak pokaže premešane ideje: brez imen, brez položaja, brez najglasnejšega.", "V 3. koraku vsak oceni zase. Šele nato (4. korak) se skupina pogovori, najprej o najboljših idejah in o tistih z največ nestrinjanja.", "Primerjaj z običajnim sestankom: preštej, koliko idej je prišlo od najtišje osebe."] },
};
function mountBrainwriting(el, lang) {
  const tx = BW_T[lang] || BW_T.en;
  const st = store.get("brainwriting", { q: "", people: "", step: 0, ideas: [], ratings: {}, seed: 7, who: "" });
  el.classList.add("simw", "toolw", "hp-bw");
  el.innerHTML = `
    <div class="sim-head"><b>${esc(tx.title)}</b><span class="sim-btns"><button class="small ghost" data-reset>${tx.reset}</button></span></div>
    <label class="small">${tx.q} <input data-q placeholder="${esc(tx.qPh)}" maxlength="120" style="width:100%"></label>
    <label class="small">${tx.people} <input data-people placeholder="Ana, Bor, Cene, Dina" maxlength="200" style="width:100%"></label>
    <div class="hp-row small" data-steps></div>
    <div data-body></div>
    ${tryBox(lang, tx.tryThis)}`;
  const $ = (s) => el.querySelector(s);
  const save = () => store.set("brainwriting", st);
  const people = () => st.people.split(",").map((s) => s.trim()).filter(Boolean);
  $("[data-q]").value = st.q; $("[data-people]").value = st.people;
  $("[data-q]").oninput = (e) => { st.q = e.target.value; save(); };
  $("[data-people]").onchange = (e) => { st.people = e.target.value; save(); draw(); };
  let tmr = null;
  const draw = () => {
    clearInterval(tmr);
    $("[data-steps]").innerHTML = tx.steps.map((s, i) => `<button class="small${i === st.step ? "" : " ghost"}" data-step="${i}">${s}</button>`).join("");
    el.querySelectorAll("[data-step]").forEach((b) => (b.onclick = () => { st.step = Number(b.dataset.step); if (st.step === 1) st.seed = (st.seed * 31 + st.ideas.length) % 100000 || 7; save(); draw(); }));
    const ps = people(), body = $("[data-body]");
    const whoSel = () => `<label class="small">${tx.who} <select data-who>${ps.map((p) => `<option${p === st.who ? " selected" : ""}>${esc(p)}</option>`).join("")}</select></label>`;
    if (st.step === 0) {
      const mine = st.ideas.filter((i) => i.by === (st.who || ps[0])).length;
      body.innerHTML = `${whoSel()}
        <div class="hp-row"><input data-idea placeholder="${esc(tx.idea)}" maxlength="160" style="flex:1"><button data-addidea>${tx.add}</button></div>
        <p class="small muted"><b>${mine}</b> ${tx.hidden} · ${st.ideas.length} ∑</p>
        <p class="small">${tx.timer}: <button class="small ghost" data-t="5">5 ${tx.min}</button> <button class="small ghost" data-t="10">10 ${tx.min}</button> <b data-clock></b></p>
        <button data-next>${tx.next}</button>`;
      if (!st.who && ps.length) st.who = ps[0];
      const add = () => { const v = $("[data-idea]").value.trim(); if (!v) return; st.ideas.push({ id: "i" + Date.now().toString(36) + st.ideas.length, text: v, by: st.who || "?" }); save(); draw(); $("[data-idea]")?.focus(); };
      $("[data-addidea]").onclick = add;
      $("[data-idea]").onkeydown = (e) => { if (e.key === "Enter") add(); };
      el.querySelectorAll("[data-t]").forEach((b) => (b.onclick = () => {
        clearInterval(tmr); let left = Number(b.dataset.t) * 60;
        tmr = setInterval(() => { left--; const c = $("[data-clock]"); if (!c || left < 0) return clearInterval(tmr); c.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`; }, 1000);
      }));
    } else if (st.step === 1) {
      const pool = seededShuffle(st.ideas, st.seed);
      body.innerHTML = `<p class="small muted">${tx.pool}</p>${pool.length ? pool.map((i, k) => `<div class="hp-idea"><b>${k + 1}</b><span>${esc(i.text)}</span></div>`).join("") : `<p class="muted small">${tx.none}</p>`}<button data-next>${tx.next}</button>`;
    } else if (st.step === 2) {
      const who = st.who || ps[0] || "?", mine = st.ratings[who] || {};
      const pool = seededShuffle(st.ideas, st.seed);
      body.innerHTML = `${whoSel()}<p class="small muted">${tx.rateHelp}</p>
        ${pool.map((i, k) => `<div class="hp-idea"><b>${k + 1}</b><span>${esc(i.text)}</span>${[1, 2, 3, 4, 5].map((v) => `<button class="small${mine[i.id] === v ? "" : " ghost"}" data-rate="${i.id}" data-v="${v}">${v}</button>`).join("")}</div>`).join("")}
        <p class="small muted">${ps.map((p) => `${esc(p)}: ${Object.keys(st.ratings[p] || {}).length}/${st.ideas.length} ${tx.done}`).join(" · ")}</p>
        <button data-next>${tx.next}</button>`;
      el.querySelectorAll("[data-rate]").forEach((b) => (b.onclick = () => { (st.ratings[who] = st.ratings[who] || {})[b.dataset.rate] = Number(b.dataset.v); save(); draw(); }));
    } else {
      const ranked = rankIdeas(st.ideas, st.ratings);
      body.innerHTML = `<h4 class="small">${tx.top}</h4>${ranked.length ? ranked.map((i, k) => `<div class="hp-idea"><b>${k + 1}</b><span>${esc(i.text)}${i.sd >= 1.2 ? `<br><i class="small">${esc(tx.split)}</i>` : ""}</span><span class="small">⌀ <b>${i.mean.toFixed(1)}</b> · n ${i.n} · ${tx.spread} ${i.sd.toFixed(1)}</span></div>`).join("") : `<p class="muted small">${tx.none}</p>`}
        <button class="ghost" data-back>${tx.back}</button>`;
    }
    $("[data-who]") && ($("[data-who]").onchange = (e) => { st.who = e.target.value; save(); draw(); });
    $("[data-next]") && ($("[data-next]").onclick = () => { st.step = Math.min(3, st.step + 1); if (st.step === 1) st.seed = (st.seed * 31 + st.ideas.length) % 100000 || 7; if (st.step === 2) st.who = ps[0] || st.who; save(); draw(); });
    $("[data-back]") && ($("[data-back]").onclick = () => { st.step = 2; save(); draw(); });
  };
  $("[data-reset]").onclick = () => { Object.assign(st, { step: 0, ideas: [], ratings: {}, who: people()[0] || "" }); save(); draw(); };
  draw();
}

// ---------- 5. Slope over level (chapter 9) ----------
// Each candidate has scores over successive periods (0–100). Optional difficulty multiplier per period.
// trend(): least-squares line through the (adjusted) scores → level (mean), slope per period, last, projection.
export function trend(ys) {
  const pts = ys.map((y, x) => [x, y]).filter(([, y]) => Number.isFinite(y));
  const n = pts.length;
  if (!n) return { n: 0 };
  const mx = pts.reduce((a, [x]) => a + x, 0) / n, my = pts.reduce((a, [, y]) => a + y, 0) / n;
  const sxx = pts.reduce((a, [x]) => a + (x - mx) ** 2, 0);
  const slope = sxx ? pts.reduce((a, [x, y]) => a + (x - mx) * (y - my), 0) / sxx : 0;
  const intercept = my - slope * mx, lastX = pts[n - 1][0];
  return { n, level: my, slope, intercept, last: pts[n - 1][1], proj: (h) => intercept + slope * (lastX + h) };
}
export const adjust = (score, difficulty = 1) => Math.min(100, score * (Number(difficulty) || 1));
const SL_T = {
  en: { title: "Slope over level: who is climbing?", periods: "Periods", diff: "Difficulty (1 = normal, 1.1 = 10 % harder)", cand: "Candidate", add: "+ candidate", horizon: "Look ahead (periods)",
    level: "Level (average)", slope: "Slope (per period)", last: "Latest", proj: "Projected", byLevel: "Ranked by level", bySlope: "Ranked by projection", adj: "Scores adjusted for difficulty",
    sample: [["Early star", [90, 88, 87, 86]], ["Late bloomer", [60, 70, 80, 90]], ["Steady", [75, 76, 75, 76]]],
    tryThis: ["The default example: the early star has the highest average, the late bloomer the steepest climb. Who would you hire?", "Compare the two rankings: by level the early star wins, by projection the late bloomer. Even at look-ahead 0 (the fitted latest score) the climber is ahead.", "Raise the difficulty of the last periods (harder courses, a tougher job): a 'flat' record under rising difficulty is actually a climb.", "Grant: 'Early failure followed by later success is a mark of hidden potential.' Compare with a single snapshot score."] },
  sl: { title: "Naklon pred ravnjo: kdo se vzpenja?", periods: "Obdobja", diff: "Težavnost (1 = običajno, 1,1 = 10 % težje)", cand: "Kandidat", add: "+ kandidat", horizon: "Pogled naprej (obdobja)",
    level: "Raven (povprečje)", slope: "Naklon (na obdobje)", last: "Zadnji", proj: "Napoved", byLevel: "Razvrstitev po ravni", bySlope: "Razvrstitev po napovedi", adj: "Rezultati, prilagojeni težavnosti",
    sample: [["Zgodnja zvezda", [90, 88, 87, 86]], ["Pozni cvet", [60, 70, 80, 90]], ["Stalen", [75, 76, 75, 76]]],
    tryThis: ["Privzeti primer: zgodnja zvezda ima najvišje povprečje, pozni cvet najstrmejši vzpon. Koga bi zaposlil?", "Primerjaj razvrstitvi: po ravni zmaga zgodnja zvezda, po napovedi pozni cvet. Tudi pri pogledu naprej 0 (izravnani zadnji rezultat) je spredaj tisti, ki se vzpenja.", "Zvišaj težavnost zadnjih obdobij (težji predmeti, zahtevnejša služba): »raven« rezultat ob naraščajoči težavnosti je v resnici vzpon.", "Grant: »Zgodnji neuspeh, ki mu sledi poznejši uspeh, je znak skritega potenciala.« Primerjaj z enkratnim posnetkom."] },
};
const COLORS = ["#2f6f8f", "#c0632d", "#3d7a4a", "#8a6d1f", "#7a3d7a", "#555"];
function mountSlope(el, lang) {
  const tx = SL_T[lang] || SL_T.en;
  const st = store.get("slope", null) || { periods: 4, horizon: 2, diff: [1, 1, 1, 1], cands: tx.sample.map(([name, s]) => ({ name, s })) };
  el.classList.add("simw", "toolw", "hp-slope");
  el.innerHTML = `
    <div class="sim-head"><b>${esc(tx.title)}</b><span class="sim-btns"><button class="small" data-add>${tx.add}</button></span></div>
    <div class="hp-row small"><label>${tx.periods} <input type="number" min="2" max="10" data-periods style="width:4em"></label>
      <label>${tx.horizon} <input type="number" min="0" max="10" data-horizon style="width:4em"></label></div>
    <div data-grid></div><svg class="hp-svg" data-svg viewBox="0 0 600 260"></svg><div data-out></div>
    ${tryBox(lang, tx.tryThis)}`;
  const $ = (s) => el.querySelector(s);
  const save = () => store.set("slope", st);
  $("[data-periods]").value = st.periods; $("[data-horizon]").value = st.horizon;
  const fix = () => { st.diff = Array.from({ length: st.periods }, (_, i) => st.diff[i] ?? 1); st.cands.forEach((c) => (c.s = Array.from({ length: st.periods }, (_, i) => c.s[i] ?? null))); };
  const grid = () => {
    fix();
    const cols = Array.from({ length: st.periods }, (_, i) => i);
    $("[data-grid]").innerHTML = `<table class="hp-plan small"><tr><th>${tx.cand}</th>${cols.map((i) => `<th>${i + 1}</th>`).join("")}<th></th></tr>
      <tr><td class="muted">${tx.diff}</td>${cols.map((i) => `<td><input type="number" step="0.05" min="0.5" max="2" data-diff="${i}" value="${st.diff[i]}" style="width:4.2em"></td>`).join("")}<td></td></tr>
      ${st.cands.map((c, k) => `<tr><td><input data-name="${k}" value="${esc(c.name)}" maxlength="24" style="width:9em;border-left:4px solid ${COLORS[k % COLORS.length]}"></td>${cols.map((i) => `<td><input type="number" min="0" max="100" data-c="${k}" data-p="${i}" value="${c.s[i] ?? ""}" style="width:4.2em"></td>`).join("")}<td><button class="small ghost" data-del="${k}">×</button></td></tr>`).join("")}</table>`;
    el.querySelectorAll("[data-diff]").forEach((i) => (i.oninput = () => { st.diff[Number(i.dataset.diff)] = Number(i.value) || 1; save(); out(); }));
    el.querySelectorAll("[data-name]").forEach((i) => (i.oninput = () => { st.cands[Number(i.dataset.name)].name = i.value; save(); out(); }));
    el.querySelectorAll("[data-c]").forEach((i) => (i.oninput = () => { st.cands[Number(i.dataset.c)].s[Number(i.dataset.p)] = i.value === "" ? null : Math.max(0, Math.min(100, Number(i.value))); save(); out(); }));
    el.querySelectorAll("[data-del]").forEach((b) => (b.onclick = () => { st.cands.splice(Number(b.dataset.del), 1); save(); grid(); out(); }));
  };
  const out = () => {
    const rows = st.cands.map((c, k) => {
      const adj = c.s.map((y, i) => (y === null || y === "" ? NaN : adjust(Number(y), st.diff[i])));
      return { k, name: c.name || `#${k + 1}`, adj, t: trend(adj) };
    }).filter((r) => r.t.n);
    const f = (x) => x.toFixed(1).replace(".", lang === "sl" ? "," : ".");
    const H = Number(st.horizon) || 0;
    const byLevel = rows.slice().sort((a, b) => b.t.level - a.t.level), cap = (r) => Math.min(100, r.t.proj(H)), byProj = rows.slice().sort((a, b) => cap(b) - cap(a) || b.t.slope - a.t.slope);
    $("[data-out]").innerHTML = !rows.length ? "" : `
      <table class="hp-plan small"><tr><th>${tx.cand}</th><th>${tx.level}</th><th>${tx.slope}</th><th>${tx.last}</th><th>${tx.proj} (+${H})</th></tr>
      ${rows.map((r) => `<tr><td>${esc(r.name)}</td><td>${f(r.t.level)}</td><td>${r.t.slope >= 0 ? "+" : ""}${f(r.t.slope)}</td><td>${f(r.t.last)}</td><td>${f(cap(r))}</td></tr>`).join("")}</table>
      <div class="hp-row small"><div><b>${tx.byLevel}</b><ol>${byLevel.map((r) => `<li>${esc(r.name)}</li>`).join("")}</ol></div><div><b>${tx.bySlope}</b><ol>${byProj.map((r) => `<li>${esc(r.name)}</li>`).join("")}</ol></div></div>
      ${st.diff.some((d) => d !== 1) ? `<p class="muted small">${tx.adj}</p>` : ""}`;
    // chart: x = period (plus horizon), y = 0..100
    const P = st.periods, W = 600, Hh = 260, L = 34, R = 10, T = 10, B = 24, xs = (x) => L + (x * (W - L - R)) / Math.max(1, P - 1 + H), ys = (y) => T + ((100 - Math.max(0, Math.min(100, y))) * (Hh - T - B)) / 100;
    let svg = [0, 25, 50, 75, 100].map((y) => `<line x1="${L}" x2="${W - R}" y1="${ys(y)}" y2="${ys(y)}" stroke="currentColor" stroke-opacity=".12"/><text x="4" y="${ys(y) + 4}">${y}</text>`).join("");
    svg += Array.from({ length: P + H }, (_, i) => `<text x="${xs(i) - 3}" y="${Hh - 6}">${i + 1}</text>`).join("");
    rows.forEach((r) => {
      const c = COLORS[r.k % COLORS.length], pts = r.adj.map((y, i) => (Number.isFinite(y) ? `${xs(i)},${ys(y)}` : null)).filter(Boolean);
      svg += `<polyline fill="none" stroke="${c}" stroke-width="2.5" points="${pts.join(" ")}"/>`;
      svg += `<line x1="${xs(0)}" y1="${ys(r.t.intercept)}" x2="${xs(P - 1 + H)}" y2="${ys(r.t.proj(H))}" stroke="${c}" stroke-dasharray="5 4" stroke-opacity=".8"/>`;
    });
    $("[data-svg]").innerHTML = svg;
  };
  $("[data-periods]").oninput = (e) => { st.periods = Math.max(2, Math.min(10, Number(e.target.value) || 2)); save(); grid(); out(); };
  $("[data-horizon]").oninput = (e) => { st.horizon = Math.max(0, Math.min(10, Number(e.target.value) || 0)); save(); out(); };
  $("[data-add]").onclick = () => { st.cands.push({ name: "", s: [] }); save(); grid(); out(); };
  grid(); out();
}

export const POTENTIAL_TOOLS = {
  discomfort: { title: { en: DIS_T.en.title, sl: DIS_T.sl.title }, mount: mountDiscomfort },
  committee: { title: { en: COM_T.en.title, sl: COM_T.sl.title }, mount: mountCommittee },
  play: { title: { en: PLAY_T.en.title, sl: PLAY_T.sl.title }, mount: mountPlay },
  brainwriting: { title: { en: BW_T.en.title, sl: BW_T.sl.title }, mount: mountBrainwriting },
  slope: { title: { en: SL_T.en.title, sl: SL_T.sl.title }, mount: mountSlope },
};
