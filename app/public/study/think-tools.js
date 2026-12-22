// Practice tools for "Think Again" (Adam Grant). Same contract as tools.js:
// a tool is { title: {en, sl}, mount(el, lang) }, embedded in a page with  > [!sim] id.
// Everything personal stays in this browser's localStorage (prefix "ta:"). Pure helpers are exported for tests.
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const store = {
  get: (k, d) => { try { return JSON.parse(localStorage.getItem("ta:" + k)) ?? d; } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem("ta:" + k, JSON.stringify(v)); } catch { /* private mode */ } },
};
const tryBox = (lang, items) => `<div class="sim-try"><b>${lang === "sl" ? "Poskusi" : "Try this"}</b><ul>${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`;
export const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const daysBetween = (a, b) => Math.round((new Date(b + "T12:00:00") - new Date(a + "T12:00:00")) / 86400000);
const pct = (x) => Math.round(100 * x) + " %";

// ---------- 1. Confidence calibrator (chapter 2) ----------
// True/false statements; [en, sl, truth, why-en, why-sl]. Facts chosen to be stable and checkable.
export const CAL_ITEMS = [
  ["Mount Everest is higher than K2.", "Mount Everest je višji od K2.", true, "8,849 m vs 8,611 m.", "8849 m proti 8611 m."],
  ["The Danube flows into the Black Sea.", "Donava se izliva v Črno morje.", true, "Its delta is in Romania and Ukraine.", "Delta je v Romuniji in Ukrajini."],
  ["Triglav is higher than 3,000 m.", "Triglav je višji od 3000 m.", false, "It is 2,864 m.", "Visok je 2864 m."],
  ["Sunlight takes about 8 minutes to reach Earth.", "Sončna svetloba potrebuje do Zemlje približno 8 minut.", true, "About 8 min 20 s.", "Približno 8 minut in 20 sekund."],
  ["Australia is wider from east to west than the Moon's diameter.", "Avstralija je od vzhoda do zahoda širša od premera Lune.", true, "About 4,000 km vs 3,474 km.", "Približno 4000 km proti 3474 km."],
  ["The Great Wall of China is visible from the Moon with the naked eye.", "Kitajski zid je s prostim očesom viden z Lune.", false, "It is far too narrow; even from low orbit it's hard to see.", "Je preozek; težko ga je videti že iz nizke orbite."],
  ["An octopus has three hearts.", "Hobotnica ima tri srca.", true, "Two pump blood through the gills, one through the body.", "Dve črpata kri skozi škrge, eno po telesu."],
  ["A day on Venus (one rotation) is longer than its year.", "Dan na Veneri (en obrat) je daljši od njenega leta.", true, "About 243 vs 225 Earth days.", "Približno 243 proti 225 zemeljskim dnem."],
  ["Lightning never strikes the same place twice.", "Strela nikoli ne udari dvakrat na isto mesto.", false, "Tall buildings are hit many times a year.", "V visoke stavbe udari večkrat na leto."],
  ["Napoleon was unusually short for his time.", "Napoleon je bil za svoj čas nenavadno majhen.", false, "About 1.69 m, roughly average; the myth comes partly from French vs English inches.", "Približno 1,69 m, kar je bilo povprečno; mit izvira deloma iz razlike med francoskimi in angleškimi palci."],
  ["Ljubljana lies farther north than Milan.", "Ljubljana leži severneje od Milana.", true, "About 46.05° N vs 45.46° N.", "Približno 46,05° proti 45,46° severne širine."],
  ["Goldfish have a memory span of only about three seconds.", "Zlate ribice imajo spomin le okoli treh sekund.", false, "Experiments show memories lasting months.", "Poskusi kažejo spomin, ki traja mesece."],
  ["The Pacific Ocean is larger than all of Earth's land combined.", "Tihi ocean je večji od vsega kopnega na Zemlji skupaj.", true, "About 165 vs 149 million km².", "Približno 165 proti 149 milijonom km²."],
  ["Bats are blind.", "Netopirji so slepi.", false, "All bats can see; many also use echolocation.", "Vsi netopirji vidijo; mnogi uporabljajo tudi eholokacijo."],
  ["Sound travels faster in water than in air.", "Zvok potuje hitreje v vodi kot v zraku.", true, "About 1,480 m/s vs 343 m/s.", "Približno 1480 m/s proti 343 m/s."],
  ["Rome lies farther north than New York City.", "Rim leži severneje od New Yorka.", true, "About 41.9° N vs 40.7° N.", "Približno 41,9° proti 40,7° severne širine."],
  ["Old church windows are thicker at the bottom because glass slowly flows.", "Stara cerkvena okna so spodaj debelejša, ker steklo počasi teče.", false, "Glass doesn't flow measurably; panes were uneven from the start and installed thick side down.", "Steklo merljivo ne teče; šipe so bile neenakomerne že od začetka in vgrajene z debelejšim delom spodaj."],
  ["Shakespeare and Cervantes died in the same year.", "Shakespeare in Cervantes sta umrla istega leta.", true, "Both in 1616.", "Oba leta 1616."],
  ["Humans use only 10 % of their brains.", "Ljudje uporabljamo le 10 % možganov.", false, "Imaging shows activity across the whole brain.", "Slikanje kaže dejavnost po vseh možganih."],
  ["Mercury is the hottest planet in the solar system.", "Merkur je najbolj vroč planet v Osončju.", false, "Venus is hotter because of its thick atmosphere.", "Venera je bolj vroča zaradi goste atmosfere."],
];
export const CAL_LEVELS = [50, 60, 70, 80, 90, 100];
// answers: [{ correct: bool, conf: 50..100 }]. Returns accuracy, mean confidence, gap (conf − acc), Brier score and per-level bins.
export function calibration(answers) {
  const xs = answers.filter((a) => a && Number.isFinite(a.conf));
  if (!xs.length) return { n: 0 };
  const n = xs.length, acc = xs.filter((a) => a.correct).length / n, conf = xs.reduce((s, a) => s + a.conf, 0) / n / 100;
  const brier = xs.reduce((s, a) => s + (a.conf / 100 - (a.correct ? 1 : 0)) ** 2, 0) / n;
  const bins = CAL_LEVELS.map((l) => { const b = xs.filter((a) => a.conf === l); return { level: l, n: b.length, acc: b.length ? b.filter((a) => a.correct).length / b.length : null }; });
  const gap = conf - acc;
  const verdict = n < 5 ? "few" : gap > 0.1 ? "armchair" : gap < -0.1 ? "impostor" : "calibrated";
  return { n, acc, conf, gap, brier, bins, verdict };
}
const CAL_T = {
  en: { title: "Confidence calibrator: armchair quarterback or impostor?", start: "Start a round", again: "New round", predict: "Before you start: how many of the 10 do you expect to get right?", q: "Statement", of: "of",
    tr: "True", fa: "False", sure: "How sure are you?", next: "Next", result: "Result", acc: "Right", conf: "Average confidence", gap: "Gap (confidence − accuracy)", brier: "Brier score (0 = perfect, 0.25 = coin flip at 50 %)", expected: "You expected",
    got: "you got", lvl: "When you said", right: "you were right", none: "no answers", review: "Review", history: "Past rounds",
    verdicts: { few: "Answer at least five statements for a verdict.", armchair: "Armchair quarterback: your confidence runs ahead of your accuracy. Before you commit, ask: what would make this false?", impostor: "Impostor zone: you know more than you trust. Your doubt is useful for learning, but you can afford to commit more often.", calibrated: "Confident humility: your confidence matches your accuracy. Keep the habit of asking how you know." },
    tryThis: ["Play one round honestly: pick the confidence you'd bet on, not the one you'd like to have.", "Look at the 90–100 % row. If you're right less than 9 times in 10 there, that's Mount Stupid in miniature.", "Compare your prediction with the result: people who know least tend to overestimate most (Dunning-Kruger).", "Play again in a week; calibration improves with feedback, which is how superforecasters train."] },
  sl: { title: "Umerjanje samozavesti: kavčni strokovnjak ali slepar?", start: "Začni krog", again: "Nov krog", predict: "Preden začneš: koliko od 10 pričakuješ, da jih boš pravilno označil?", q: "Trditev", of: "od",
    tr: "Res", fa: "Ni res", sure: "Kako prepričan si?", next: "Naprej", result: "Rezultat", acc: "Pravilnih", conf: "Povprečna prepričanost", gap: "Razlika (prepričanost − točnost)", brier: "Brierjeva ocena (0 = popolno, 0,25 = met kovanca pri 50 %)", expected: "Pričakoval si",
    got: "dosegel si", lvl: "Ko si rekel", right: "si imel prav", none: "ni odgovorov", review: "Pregled", history: "Pretekli krogi",
    verdicts: { few: "Za oceno odgovori na vsaj pet trditev.", armchair: "Kavčni strokovnjak: tvoja prepričanost prehiteva točnost. Preden se odločiš, vprašaj: kaj bi pomenilo, da to ni res?", impostor: "Območje sleparja: veš več, kot si zaupaš. Dvom je koristen za učenje, a si lahko privoščiš, da se pogosteje odločiš.", calibrated: "Samozavestna ponižnost: tvoja prepričanost se ujema s točnostjo. Ohrani navado vprašanja, kako to veš." },
    tryThis: ["Odigraj en krog pošteno: izberi prepričanost, na katero bi stavil, ne tiste, ki bi jo rad imel.", "Poglej vrstico 90–100 %. Če imaš tam prav manj kot 9-krat od 10, je to gora neumnosti v malem.", "Primerjaj napoved z rezultatom: kdor ve najmanj, se po navadi najbolj preceni (Dunning-Kruger).", "Igraj spet čez teden dni; umerjenost se izboljša s povratno informacijo, tako se urijo tudi supernapovedovalci."] },
};
function shuffle(a, seed) { const r = [...a]; let s = seed; for (let i = r.length - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; const j = Math.floor((s / 233280) * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; }
function mountCalibrate(el, lang) {
  const tx = CAL_T[lang] || CAL_T.en, L = lang === "sl" ? 1 : 0;
  const hist = store.get("calibrate", []);
  let round = null; // { idx: [...], i, answers: [], predicted }
  el.classList.add("simw", "toolw", "ta-cal");
  const $ = (s) => el.querySelector(s);
  const histHtml = () => !hist.length ? "" : `<h4 class="small">${tx.history}</h4><div class="hp-bars">${hist.slice(-10).map((h) => `<div class="hp-col${Math.abs(h.gap) <= 0.1 ? " ok" : ""}" title="${h.date}: ${tx.acc} ${pct(h.acc)}, ${tx.conf} ${pct(h.conf)}"><i style="height:${Math.round(100 * h.acc)}%"></i><span>${h.date.slice(5)}</span></div>`).join("")}</div>`;
  const home = () => {
    el.innerHTML = `<div class="sim-head"><b>${esc(tx.title)}</b><span class="sim-btns"><button class="small" data-go>${hist.length ? tx.again : tx.start}</button></span></div>
      <label class="small">${esc(tx.predict)} <input type="number" min="0" max="10" value="7" data-pred style="width:4em"></label>${histHtml()}${tryBox(lang, tx.tryThis)}`;
    $("[data-go]").onclick = () => {
      const seed = Date.now() % 233280;
      round = { idx: shuffle(CAL_ITEMS.map((_, i) => i), seed).slice(0, 10), i: 0, answers: [], predicted: Math.max(0, Math.min(10, Number($("[data-pred]").value) || 0)) };
      ask();
    };
  };
  const ask = () => {
    const it = CAL_ITEMS[round.idx[round.i]];
    let pick = null;
    el.innerHTML = `<div class="sim-head"><b>${esc(tx.title)}</b><span class="muted small">${tx.q} ${round.i + 1} ${tx.of} ${round.idx.length}</span></div>
      <p class="hp-msg"><b>${esc(it[L])}</b></p>
      <div class="hp-row"><button class="hp-big" data-tf="1">${tx.tr}</button><button class="hp-big" data-tf="0">${tx.fa}</button></div>
      <p class="small">${tx.sure}</p><div class="hp-row" data-levels>${CAL_LEVELS.map((l) => `<button class="small" data-l="${l}" disabled>${l} %</button>`).join("")}</div>`;
    el.querySelectorAll("[data-tf]").forEach((b) => (b.onclick = () => {
      pick = b.dataset.tf === "1";
      el.querySelectorAll("[data-tf]").forEach((x) => x.classList.toggle("on", x === b));
      el.querySelectorAll("[data-l]").forEach((x) => (x.disabled = false));
    }));
    el.querySelectorAll("[data-l]").forEach((b) => (b.onclick = () => {
      if (pick === null) return;
      round.answers.push({ item: round.idx[round.i], said: pick, correct: pick === it[2], conf: Number(b.dataset.l) });
      round.i++;
      if (round.i < round.idx.length) ask(); else finish();
    }));
  };
  const finish = () => {
    const c = calibration(round.answers);
    hist.push({ date: today(), acc: c.acc, conf: c.conf, gap: c.gap, brier: c.brier }); store.set("calibrate", hist.slice(-30));
    const right = Math.round(c.acc * c.n);
    el.innerHTML = `<div class="sim-head"><b>${tx.result}</b><span class="sim-btns"><button class="small" data-go>${tx.again}</button></span></div>
      <table class="small"><tr><td>${tx.acc}</td><td><b>${right} ${tx.of} ${c.n}</b> (${pct(c.acc)})</td></tr>
      <tr><td>${tx.conf}</td><td><b>${pct(c.conf)}</b></td></tr>
      <tr><td>${tx.gap}</td><td><b>${c.gap > 0 ? "+" : ""}${Math.round(100 * c.gap)}</b></td></tr>
      <tr><td>${tx.brier}</td><td><b>${L ? c.brier.toFixed(2).replace(".", ",") : c.brier.toFixed(2)}</b></td></tr>
      <tr><td>${tx.expected}</td><td><b>${round.predicted}</b>, ${tx.got} <b>${right}</b></td></tr></table>
      <p class="hp-msg">${esc(tx.verdicts[c.verdict])}</p>
      <table class="small">${c.bins.filter((b) => b.n).map((b) => `<tr><td>${tx.lvl} ${b.level} %</td><td>${tx.right} ${pct(b.acc)} (${b.n})</td></tr>`).join("")}</table>
      <details class="small"><summary>${tx.review}</summary><ul>${round.answers.map((a) => { const it = CAL_ITEMS[a.item]; return `<li>${a.correct ? "✓" : "✗"} ${esc(it[L])} <b>${it[2] ? tx.tr : tx.fa}</b> (${a.conf} %). ${esc(it[3 + L])}</li>`; }).join("")}</ul></details>
      ${histHtml()}`;
    $("[data-go]").onclick = home;
  };
  home();
}

// ---------- 2. Rethinking log (chapter 3) ----------
// Entry: { id, belief, conf (0–100), change ("what would change my mind"), created, checked, status: "holding"|"updated"|"dropped", now, lesson }
export const RETHINK_STATUSES = ["holding", "updated", "dropped"];
export function rethinkStats(entries, now = today(), every = 30) {
  const due = entries.filter((e) => e.status === "holding" && daysBetween(e.checked || e.created, now) >= every);
  const changed = entries.filter((e) => e.status !== "holding").length;
  return { n: entries.length, changed, due: due.map((e) => e.id), share: entries.length ? changed / entries.length : 0 };
}
const RE_T = {
  en: { title: "Rethinking log", belief: "Something I believe", beliefPh: "e.g. remote work makes teams less creative", conf: "How sure (%)", change: "What would change my mind?", changePh: "e.g. a study comparing remote and office teams on new ideas",
    add: "Add", every: "Checkup every (days)", due: "checkup due", holding: "still holding", updated: "updated", dropped: "dropped", now: "What I think now", lesson: "What I learned", checked: "Checked: still holding",
    stats: (s) => `${s.n} beliefs · ${s.changed} rethought (${pct(s.share)}) · ${s.due.length} due for a checkup`, empty: "Start with three beliefs you hold with confidence: one about work, one about people, one about yourself.",
    joy: "I was wrong, and now I know better. Kahneman: being wrong is the only way I feel sure I've learned anything.", del: "delete", since: "days since last check",
    tryThis: ["Write a belief as a hypothesis and fill in the second field before you look for evidence; superforecasters write down what would change their minds.", "Open the log when a checkup is due and look actively for the evidence you named.", "When you update, write down what you learned; the log counts every rethink as a win, not a loss.", "Aim for a few rethinks a year. If the count stays at zero, ask whether you're looking for disconfirming evidence at all."] },
  sl: { title: "Dnevnik ponovnega premisleka", belief: "Nekaj, kar verjamem", beliefPh: "npr. delo na daljavo naredi ekipe manj ustvarjalne", conf: "Kako prepričan (%)", change: "Kaj bi me prepričalo v nasprotno?", changePh: "npr. raziskava, ki primerja ekipe na daljavo in v pisarni po novih idejah",
    add: "Dodaj", every: "Pregled vsakih (dni)", due: "čas za pregled", holding: "še velja", updated: "posodobljeno", dropped: "opuščeno", now: "Kaj mislim zdaj", lesson: "Kaj sem se naučil", checked: "Pregledano: še velja",
    stats: (s) => `${s.n} prepričanj · ${s.changed} premišljenih (${pct(s.share)}) · ${s.due.length} čaka na pregled`, empty: "Začni s tremi prepričanji, v katera si prepričan: enim o delu, enim o ljudeh in enim o sebi.",
    joy: "Motil sem se in zdaj vem več. Kahneman: zmota je edini način, da sem prepričan, da sem se kaj naučil.", del: "izbriši", since: "dni od zadnjega pregleda",
    tryThis: ["Prepričanje zapiši kot hipotezo in izpolni drugo polje, preden začneš iskati dokaze; supernapovedovalci zapišejo, kaj bi jih prepričalo.", "Ko pride čas za pregled, odpri dnevnik in dejavno poišči dokaz, ki si ga navedel.", "Ko posodobiš mnenje, zapiši, kaj si se naučil; dnevnik šteje vsak premislek kot zmago, ne poraz.", "Ciljaj na nekaj premislekov na leto. Če števec ostane na nič, se vprašaj, ali sploh iščeš nasprotne dokaze."] },
};
function mountRethink(el, lang) {
  const tx = RE_T[lang] || RE_T.en;
  const st = store.get("rethink", { every: 30, entries: [] });
  el.classList.add("simw", "toolw", "ta-re");
  el.innerHTML = `
    <div class="sim-head"><b>${esc(tx.title)}</b><label class="small">${tx.every} <input type="number" min="1" max="365" data-every style="width:4.5em"></label></div>
    <div class="hp-member"><input data-belief placeholder="${esc(tx.beliefPh)}" maxlength="160" aria-label="${esc(tx.belief)}">
      <input data-conf type="number" min="0" max="100" value="80" style="width:4.5em" aria-label="${esc(tx.conf)}" title="${esc(tx.conf)}"></div>
    <div class="hp-member"><input data-change placeholder="${esc(tx.changePh)}" maxlength="200" aria-label="${esc(tx.change)}" title="${esc(tx.change)}"><button class="small" data-add>${tx.add}</button></div>
    <p class="small" data-stats></p>
    <div data-list></div>
    ${tryBox(lang, tx.tryThis)}`;
  const $ = (s) => el.querySelector(s);
  $("[data-every]").value = st.every;
  const save = () => store.set("rethink", st);
  const draw = () => {
    const s = rethinkStats(st.entries, today(), st.every);
    $("[data-stats]").textContent = st.entries.length ? tx.stats(s) : tx.empty;
    const order = [...st.entries].sort((a, b) => (s.due.includes(b.id) - s.due.includes(a.id)) || (b.created > a.created ? 1 : -1));
    $("[data-list]").innerHTML = order.map((e) => {
      const isDue = s.due.includes(e.id), age = daysBetween(e.checked || e.created, today());
      return `<div class="ta-entry${isDue ? " due" : ""}" data-id="${e.id}">
        <p><b>${esc(e.belief)}</b> <span class="muted small">(${e.conf} %, ${e.created}${isDue ? ` · <b>${tx.due}</b>` : ` · ${age} ${tx.since}`})</span></p>
        ${e.change ? `<p class="small">↻ ${esc(tx.change)} ${esc(e.change)}</p>` : ""}
        <div class="hp-row small">${RETHINK_STATUSES.map((k) => `<label><input type="radio" name="st-${e.id}" value="${k}"${e.status === k ? " checked" : ""}> ${tx[k]}</label>`).join(" ")}
          ${e.status === "holding" ? `<button class="small ghost" data-check>${tx.checked}</button>` : ""}<button class="small ghost" data-del>${tx.del}</button></div>
        ${e.status !== "holding" ? `<input data-f="now" placeholder="${esc(tx.now)}" value="${esc(e.now)}" maxlength="200" style="width:100%">
          <input data-f="lesson" placeholder="${esc(tx.lesson)}" value="${esc(e.lesson)}" maxlength="200" style="width:100%"><p class="hp-quote small">${esc(tx.joy)}</p>` : ""}
      </div>`;
    }).join("");
    el.querySelectorAll("[data-id]").forEach((row) => {
      const e = st.entries.find((x) => x.id === row.dataset.id);
      row.querySelectorAll("input[type=radio]").forEach((r) => (r.onchange = () => { e.status = r.value; e.checked = today(); save(); draw(); }));
      row.querySelectorAll("[data-f]").forEach((inp) => (inp.oninput = () => { e[inp.dataset.f] = inp.value; save(); }));
      const ck = row.querySelector("[data-check]"); if (ck) ck.onclick = () => { e.checked = today(); save(); draw(); };
      row.querySelector("[data-del]").onclick = () => { st.entries = st.entries.filter((x) => x !== e); save(); draw(); };
    });
  };
  $("[data-add]").onclick = () => {
    const belief = $("[data-belief]").value.trim(); if (!belief) return;
    st.entries.push({ id: Date.now().toString(36), belief, conf: Math.max(0, Math.min(100, Number($("[data-conf]").value) || 0)), change: $("[data-change]").value.trim(), created: today(), checked: today(), status: "holding", now: "", lesson: "" });
    $("[data-belief]").value = ""; $("[data-change]").value = ""; save(); draw();
  };
  $("[data-every]").oninput = (e) => { st.every = Math.max(1, Number(e.target.value) || 30); save(); draw(); };
  draw();
}

export const THINK_TOOLS = {
  calibrate: { title: { en: "Confidence calibrator", sl: "Umerjanje samozavesti" }, mount: mountCalibrate },
  rethink: { title: { en: "Rethinking log", sl: "Dnevnik ponovnega premisleka" }, mount: mountRethink },
};
