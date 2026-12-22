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

// ---------- 3. Argument dilution (chapter 5) ----------
// Anderson's averaging model of information integration: the impression is a weighted average of a prior attitude
// (weight w0) and each argument's strength (weight 1). A weak argument pulls the average down; it doesn't add.
export function impression(strengths, prior = 3, w0 = 2) {
  const xs = strengths.filter((x) => Number.isFinite(x));
  return (w0 * prior + xs.reduce((a, b) => a + b, 0)) / (w0 + xs.length);
}
// Best subset under averaging = the k strongest arguments for some k (adding the next one helps only while it beats the current average).
export function bestSubset(strengths, prior = 3, w0 = 2) {
  const idx = strengths.map((s, i) => [s, i]).filter(([s]) => Number.isFinite(s)).sort((a, b) => b[0] - a[0]);
  let best = { keep: [], value: prior };
  for (let k = 1; k <= idx.length; k++) {
    const v = impression(idx.slice(0, k).map((x) => x[0]), prior, w0);
    if (v > best.value + 1e-9) best = { keep: idx.slice(0, k).map((x) => x[1]), value: v };
  }
  return best;
}
const DIL_T = {
  en: { title: "Argument dilution: fewer, stronger reasons", claim: "What are you arguing for?", arg: "Reason", str: "Strength 1–10", add: "+ reason", prior: "Audience's starting attitude (0 hostile, 10 on your side)", w0: "How firmly they hold it",
    all: "All reasons together", best: "Best subset", keep: "Keep", drop: "Drop: it's weaker than the average and dilutes it", gain: "Dropping the weak ones moves the audience from", to: "to",
    sample: { claim: "Our team should adopt code review", args: [["Fewer bugs reach production", 9], ["Knowledge spreads across the team", 8], ["Google does it", 4], ["It looks more professional", 3], ["I read a blog post about it", 2]] },
    tryThis: ["Start with the sample: all five reasons give an impression of 4.6; the two strongest alone give 5.8. Grant's advice: two reasons instead of five.", "Add a sixth reason of strength 5: the best subset is still the two strongest, because 5 is below the 5.8 they already reach.", "Replace the three weak reasons with strong ones (7, 7, 6): now five reasons beat two (6.1 vs 5.8). The problem isn't the number of reasons but the weak ones.", "Set the audience to 0 and firmness to 6: four of five reasons are kept, because even a weak reason beats a very low starting point. The model has a limit: it ignores that a hostile listener attacks your weakest reason."] },
  sl: { title: "Razredčenje argumentov: manj, a močnejših razlogov", claim: "Za kaj se zavzemaš?", arg: "Razlog", str: "Moč 1–10", add: "+ razlog", prior: "Začetna drža občinstva (0 sovražno, 10 na tvoji strani)", w0: "Kako trdno se je drži",
    all: "Vsi razlogi skupaj", best: "Najboljša izbira", keep: "Obdrži", drop: "Izpusti: je šibkejši od povprečja in ga razredči", gain: "Ko izpustiš šibke, se občinstvo premakne s", to: "na",
    sample: { claim: "Naša ekipa naj uvede pregled kode", args: [["Manj napak pride v produkcijo", 9], ["Znanje se razširi po ekipi", 8], ["Google to počne", 4], ["Videti je bolj profesionalno", 3], ["Bral sem blog o tem", 2]] },
    tryThis: ["Začni s primerom: vseh pet razlogov da vtis 4,6; samo dva najmočnejša dasta 5,8. Grantov nasvet: dva razloga namesto petih.", "Dodaj šesti razlog moči 5: najboljša izbira sta še vedno dva najmočnejša, ker je 5 pod 5,8, ki ga že dosežeta.", "Tri šibke razloge zamenjaj z močnimi (7, 7, 6): zdaj pet razlogov premaga dva (6,1 proti 5,8). Težava ni število razlogov, ampak šibki razlogi.", "Občinstvo nastavi na 0 in trdnost na 6: obdržiš štiri od petih razlogov, ker že šibek razlog premaga zelo nizko izhodišče. Model ima mejo: ne upošteva, da sovražen poslušalec napade tvoj najšibkejši razlog."] },
};
const fmt1 = (x, lang) => (lang === "sl" ? x.toFixed(1).replace(".", ",") : x.toFixed(1));
function mountDilution(el, lang) {
  const tx = DIL_T[lang] || DIL_T.en;
  const st = store.get("dilution", null) || { claim: tx.sample.claim, prior: 3, w0: 2, args: tx.sample.args.map(([t, s]) => ({ t, s })) };
  el.classList.add("simw", "toolw", "ta-dil");
  el.innerHTML = `
    <div class="sim-head"><b>${esc(tx.title)}</b><span class="sim-btns"><button class="small" data-add>${tx.add}</button></span></div>
    <label class="small">${tx.claim} <input data-claim maxlength="100" style="width:100%"></label>
    <div class="hp-row small"><label>${tx.prior} <input type="range" min="0" max="10" step="1" data-prior> <b data-pv></b></label>
      <label>${tx.w0} <input type="range" min="0.5" max="6" step="0.5" data-w0> <b data-wv></b></label></div>
    <div data-rows></div><div data-out></div>${tryBox(lang, tx.tryThis)}`;
  const $ = (s) => el.querySelector(s);
  const save = () => store.set("dilution", st);
  $("[data-claim]").value = st.claim; $("[data-prior]").value = st.prior; $("[data-w0]").value = st.w0;
  const rows = () => {
    $("[data-rows]").innerHTML = st.args.map((a, i) => `<div class="hp-member" data-i="${i}"><input data-f="t" value="${esc(a.t)}" placeholder="${tx.arg}" maxlength="100">
      <input data-f="s" type="number" min="1" max="10" value="${a.s}" style="width:4.5em" title="${tx.str}"><span class="small" data-tag></span><button class="small ghost" data-del>×</button></div>`).join("");
    el.querySelectorAll("[data-i]").forEach((r) => {
      const a = st.args[Number(r.dataset.i)];
      r.querySelectorAll("[data-f]").forEach((inp) => (inp.oninput = () => { a[inp.dataset.f] = inp.dataset.f === "s" ? Math.max(1, Math.min(10, Number(inp.value) || 1)) : inp.value; save(); out(); }));
      r.querySelector("[data-del]").onclick = () => { st.args.splice(Number(r.dataset.i), 1); save(); rows(); out(); };
    });
  };
  const out = () => {
    $("[data-pv]").textContent = st.prior; $("[data-wv]").textContent = st.w0;
    const ss = st.args.map((a) => Number(a.s)), all = impression(ss, st.prior, st.w0), best = bestSubset(ss, st.prior, st.w0);
    el.querySelectorAll("[data-i]").forEach((r) => { const keep = best.keep.includes(Number(r.dataset.i)); r.querySelector("[data-tag]").innerHTML = keep ? `✓ ${tx.keep}` : `<span class="muted">✗ ${tx.drop}</span>`; });
    const bar = (label, v, cls = "") => `<div class="small">${label}: <b>${fmt1(v, lang)}</b></div><div class="hp-meter"><div class="bar ${cls}" style="width:${v * 10}%"></div></div>`;
    $("[data-out]").innerHTML = bar(tx.all + ` (${ss.length})`, all) + bar(tx.best + ` (${best.keep.length})`, best.value) +
      (best.value > all + 0.05 ? `<p class="hp-msg">${tx.gain} ${fmt1(all, lang)} ${tx.to} ${fmt1(best.value, lang)}.</p>` : "");
  };
  $("[data-claim]").oninput = (e) => { st.claim = e.target.value; save(); };
  $("[data-prior]").oninput = (e) => { st.prior = Number(e.target.value); save(); out(); };
  $("[data-w0]").oninput = (e) => { st.w0 = Number(e.target.value); save(); out(); };
  $("[data-add]").onclick = () => { st.args.push({ t: "", s: 5 }); save(); rows(); out(); };
  rows(); out();
}

// ---------- 4. Motivational interviewing trainer (chapter 7) ----------
// Each situation: [statement en, sl, options: [en, sl, type]]. MI-consistent types: reflect, open, affirm. Not: fix (righting reflex), closed, argue.
export const MI_GOOD = ["reflect", "open", "affirm"];
export const MI_ITEMS = [
  ["I know vaccines are supposed to be safe, but I keep reading stories that scare me.", "Vem, da naj bi bila cepiva varna, ampak berem zgodbe, ki me prestrašijo.", [
    ["Those stories are mostly misinformation. The science is clear.", "Te zgodbe so večinoma dezinformacije. Znanost je jasna.", "argue"],
    ["Part of you trusts the evidence, and part of you is worried by what you've read.", "Del tebe zaupa dokazom, drugi del pa skrbi zaradi tega, kar si prebral.", "reflect"],
    ["Have you talked to your doctor?", "Si se pogovoril z zdravnikom?", "closed"],
    ["You should only read reliable sources.", "Bral bi moral le zanesljive vire.", "fix"]]],
  ["I should probably exercise more, but I'm just too busy.", "Verjetno bi moral več telovaditi, ampak sem preprosto prezaposlen.", [
    ["What would make it worth fitting in?", "Kaj bi naredilo, da bi bilo vredno najti čas zanj?", "open"],
    ["Everyone has time if they make it a priority.", "Vsak ima čas, če je to zanj prednostna naloga.", "argue"],
    ["Try waking up 30 minutes earlier.", "Poskusi vstajati pol ure prej.", "fix"],
    ["Do you exercise at all?", "Sploh kaj telovadiš?", "closed"]]],
  ["My team will never accept the new system. They hate change.", "Moja ekipa nikoli ne bo sprejela novega sistema. Sovražijo spremembe.", [
    ["You need to show them the data on productivity.", "Pokazati jim moraš podatke o produktivnosti.", "fix"],
    ["You're worried that pushing it will cost you their goodwill.", "Skrbi te, da bi te vsiljevanje stalo njihove naklonjenosti.", "reflect"],
    ["Have you tried a pilot?", "Si poskusil s pilotnim projektom?", "closed"],
    ["That's a very negative way to see your team.", "To je zelo negativen pogled na ekipo.", "argue"]]],
  ["I've cut down to five cigarettes a day, but I can't seem to quit completely.", "Zmanjšal sem na pet cigaret na dan, ampak se mi ne uspe popolnoma odvaditi.", [
    ["Going from a pack to five took real determination.", "Od škatlice do pet cigaret je bila potrebna prava odločnost.", "affirm"],
    ["Five a day is still very harmful.", "Pet na dan je še vedno zelo škodljivo.", "argue"],
    ["Have you tried nicotine patches?", "Si poskusil z nikotinskimi obliži?", "closed"],
    ["Just set a quit date and stick to it.", "Določi datum in se ga drži.", "fix"]]],
  ["Climate change is real, but nothing I do will make a difference.", "Podnebne spremembe so resnične, ampak nič, kar naredim, ne bo spremenilo ničesar.", [
    ["If everyone thought that way, nothing would change.", "Če bi vsi tako razmišljali, se ne bi nič spremenilo.", "argue"],
    ["You care about the problem and feel powerless at the same time.", "Za problem ti je mar, hkrati pa se počutiš nemočnega.", "reflect"],
    ["You could start by eating less meat.", "Lahko začneš z manj mesa.", "fix"],
    ["Do you recycle?", "Ali ločuješ odpadke?", "closed"]]],
  ["I keep putting off my thesis. I'll start properly next month.", "Diplomo kar naprej odlagam. Zares bom začel naslednji mesec.", [
    ["What gets in the way when you sit down to write?", "Kaj te ovira, ko se usedeš k pisanju?", "open"],
    ["You said that last month too.", "To si rekel tudi prejšnji mesec.", "argue"],
    ["Use the Pomodoro technique.", "Uporabi tehniko pomodoro.", "fix"],
    ["Is your supervisor pressuring you?", "Te mentor priganja?", "closed"]]],
  ["I don't think I drink too much. It's just what everyone does on weekends.", "Mislim, da ne pijem preveč. Ob vikendih to počnejo vsi.", [
    ["Drinking every weekend can still be a problem.", "Pitje vsak vikend je lahko vseeno problem.", "argue"],
    ["You should keep a drinking diary.", "Voditi bi moral dnevnik pitja.", "fix"],
    ["For you, weekend drinking feels normal, and you're not sure it's a concern.", "Pitje ob vikendih se ti zdi običajno in nisi prepričan, da je to razlog za skrb.", "reflect"],
    ["How many drinks do you have?", "Koliko pijač spiješ?", "closed"]]],
  ["I want to change careers, but I'd be throwing away ten years of experience.", "Rad bi zamenjal kariero, ampak bi s tem zavrgel deset let izkušenj.", [
    ["Experience is never wasted; you'll find a way to use it.", "Izkušnje nikoli niso zavržene; našel boš način, kako jih uporabiti.", "fix"],
    ["What would you miss most, and what would you gain?", "Kaj bi najbolj pogrešal in kaj bi pridobil?", "open"],
    ["Plenty of people change careers at your age.", "Veliko ljudi pri tvojih letih zamenja kariero.", "argue"],
    ["Have you updated your CV?", "Si posodobil življenjepis?", "closed"]]],
];
export function miScore(picks) {
  const xs = picks.filter(Boolean), n = xs.length;
  const good = xs.filter((t) => MI_GOOD.includes(t)).length, refl = xs.filter((t) => t === "reflect").length, q = xs.filter((t) => t === "open" || t === "closed").length;
  return { n, good, share: n ? good / n : 0, refl, q, ratio: q ? refl / q : refl ? Infinity : 0 };
}
const MI_T = {
  en: { title: "Motivational interviewing trainer", of: "of", pick: "How do you respond?", next: "Next", again: "Start over", result: "Result", good: "MI-consistent responses", ratio: "Reflections per question (MI aims for about 2 : 1)",
    types: { reflect: "Reflection", open: "Open question", affirm: "Affirmation", fix: "Righting reflex", closed: "Closed question", argue: "Arguing" },
    fb: { reflect: "Reflective listening: you mirror what they said, including both sides of their ambivalence. People hear their own reasons and feel understood.", open: "Open question: it invites them to explore their own reasons for change (change talk) rather than answering yes or no.", affirm: "Affirmation: you recognise a real strength or effort, which builds the confidence to change.", fix: "Righting reflex: the urge to fix it for them. Even good advice triggers resistance when it isn't asked for.", closed: "Closed question: it gets a fact, not their motivation, and puts you in the role of interrogator.", argue: "Arguing: you take one side of their ambivalence, so they defend the other (sustain talk)." },
    end: (s) => s.share >= 0.75 ? "Strong MI instincts: you guided rather than directed." : s.share >= 0.5 ? "Mixed: watch for the urge to fix or argue." : "The righting reflex is strong. That's normal; MI is a learned skill.",
    tryThis: ["Answer quickly, as you would in real life, then read the feedback.", "Notice which wrong option tempted you most: for most people it's the righting reflex (advice).", "In your next real conversation, try two reflections before you ask a question.", "Reflections can name both sides: 'Part of you… and part of you…'. That's where change talk starts."] },
  sl: { title: "Vadnica motivacijskega intervjuja", of: "od", pick: "Kako odgovoriš?", next: "Naprej", again: "Začni znova", result: "Rezultat", good: "Odzivi v duhu motivacijskega intervjuja", ratio: "Odsevi na vprašanje (cilj je približno 2 : 1)",
    types: { reflect: "Odsev", open: "Odprto vprašanje", affirm: "Potrditev", fix: "Popravljalni refleks", closed: "Zaprto vprašanje", argue: "Prepričevanje" },
    fb: { reflect: "Odsevno poslušanje: zrcališ, kar je rekel, vključno z obema stranema ambivalence. Človek sliši lastne razloge in se počuti razumljenega.", open: "Odprto vprašanje: povabi ga, da razišče lastne razloge za spremembo (govor o spremembi), namesto da odgovori z da ali ne.", affirm: "Potrditev: prepoznaš resnično moč ali trud, kar gradi zaupanje vase za spremembo.", fix: "Popravljalni refleks: želja, da bi stvar rešil namesto njega. Tudi dober nasvet sproži odpor, če ni zaželen.", closed: "Zaprto vprašanje: dobiš podatek, ne motivacije, in postaneš zasliševalec.", argue: "Prepričevanje: zavzameš eno stran njegove ambivalence, zato on brani drugo (govor o ohranjanju)." },
    end: (s) => s.share >= 0.75 ? "Močni nagoni za motivacijski intervju: vodil si, nisi ukazoval." : s.share >= 0.5 ? "Mešano: pazi na željo, da bi popravljal ali prepričeval." : "Popravljalni refleks je močan. To je običajno; motivacijski intervju je naučena veščina.",
    tryThis: ["Odgovarjaj hitro, kot bi v resničnem pogovoru, nato preberi povratno informacijo.", "Opazi, katera napačna možnost te je najbolj mamila: za večino je to popravljalni refleks (nasvet).", "V naslednjem resničnem pogovoru poskusi dva odseva, preden vprašaš.", "Odsev lahko poimenuje obe strani: »Del tebe… drugi del pa…«. Tam se začne govor o spremembi."] },
};
function mountMi(el, lang) {
  const tx = MI_T[lang] || MI_T.en, L = lang === "sl" ? 1 : 0;
  let i = 0, picks = [];
  el.classList.add("simw", "toolw", "ta-mi");
  const order = (k) => [0, 1, 2, 3].sort((a, b) => ((a * 7 + k * 3) % 4) - ((b * 7 + k * 3) % 4));
  const ask = () => {
    const it = MI_ITEMS[i];
    el.innerHTML = `<div class="sim-head"><b>${esc(tx.title)}</b><span class="muted small">${i + 1} ${tx.of} ${MI_ITEMS.length}</span></div>
      <p class="hp-msg">“${esc(it[L])}”</p><p class="small">${tx.pick}</p>
      <div data-opts>${order(i).map((j) => `<button class="hp-big" data-j="${j}">${esc(it[2][j][L])}</button>`).join("")}</div><div data-fb></div>${i === 0 ? tryBox(lang, tx.tryThis) : ""}`;
    el.querySelectorAll("[data-j]").forEach((b) => (b.onclick = () => {
      const o = it[2][Number(b.dataset.j)], ok = MI_GOOD.includes(o[2]);
      picks[i] = o[2];
      el.querySelectorAll("[data-j]").forEach((x) => { x.disabled = true; const t = it[2][Number(x.dataset.j)][2]; x.classList.toggle("on", x === b); x.insertAdjacentHTML("beforeend", ` <span class="small muted">· ${tx.types[t]}</span>`); });
      el.querySelector("[data-fb]").innerHTML = `<p class="small">${ok ? "✓" : "✗"} <b>${tx.types[o[2]]}.</b> ${esc(tx.fb[o[2]])}</p><button class="small" data-next>${i + 1 < MI_ITEMS.length ? tx.next : tx.result}</button>`;
      el.querySelector("[data-next]").onclick = () => { i++; if (i < MI_ITEMS.length) ask(); else finish(); };
    }));
  };
  const finish = () => {
    const s = miScore(picks);
    const hist = store.get("mi", []); hist.push({ date: today(), share: s.share }); store.set("mi", hist.slice(-20));
    el.innerHTML = `<div class="sim-head"><b>${tx.result}</b><span class="sim-btns"><button class="small" data-again>${tx.again}</button></span></div>
      <p>${tx.good}: <b>${s.good} ${tx.of} ${s.n}</b></p><div class="hp-meter"><div class="bar" style="width:${Math.round(100 * s.share)}%"></div></div>
      <p class="small">${tx.ratio}: <b>${s.refl} : ${s.q}</b></p><p class="hp-msg">${esc(tx.end(s))}</p>`;
    el.querySelector("[data-again]").onclick = () => { i = 0; picks = []; ask(); };
  };
  ask();
}

// ---------- 5. Career and life checkup (chapter 11) ----------
// A dated checkup: ratings 1–5 on a few dimensions plus three open prompts. Compared with the previous checkup.
export const CHECK_DIMS = ["learning", "meaning", "people", "autonomy", "enjoyment", "values", "energy"];
export function checkupSummary(cur, prev) {
  const dims = CHECK_DIMS.filter((d) => Number.isFinite(cur?.r?.[d]));
  if (!dims.length) return { n: 0 };
  const avg = dims.reduce((s, d) => s + cur.r[d], 0) / dims.length;
  const low = Math.min(...dims.map((d) => cur.r[d]));
  const lowest = dims.filter((d) => cur.r[d] === low);
  const deltas = prev ? Object.fromEntries(dims.filter((d) => Number.isFinite(prev.r?.[d])).map((d) => [d, cur.r[d] - prev.r[d]])) : {};
  const dropped = Object.entries(deltas).filter(([, v]) => v <= -1).map(([d]) => d);
  return { n: dims.length, avg, lowest, low, deltas, dropped };
}
export function nextCheckup(date, months = 6) {
  const d = new Date(date + "T12:00:00"), day = d.getDate(); d.setDate(1); d.setMonth(d.getMonth() + months);
  d.setDate(Math.min(day, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate())); return today(d);
}
const CHK_T = {
  en: { title: "Career and life checkup", intro: "Grant suggests putting a checkup in your calendar twice a year, like a visit to the doctor, to ask whether your plans still fit who you are becoming.",
    dims: { learning: "I'm still learning and growing", meaning: "My work feels meaningful; I contribute", people: "I'm with people I admire and enjoy", autonomy: "I have a say in what I do and how", enjoyment: "I enjoy most days", values: "What I do matches my values", energy: "I have energy left for life outside work" },
    prompts: ["Is this plan still mine, or one I inherited (from parents, peers, my past self)?", "If I were choosing today from scratch, would I choose this again?", "What's one thing I've been avoiding rethinking?", "One small experiment for the next six months:"],
    save: "Save checkup", saved: "Saved.", avg: "Average", lowest: "Lowest", since: "Change since last checkup", dropped: "Dropped by a point or more:", due: "Next checkup", overdue: "A checkup is due.", history: "Past checkups", none: "No checkup yet.", del: "delete",
    lowMsg: "Low areas are where to look for an experiment, not proof you chose wrong.", foreclose: "If the first two answers are 'inherited' and 'no', you may be in identity foreclosure: committed without having explored.",
    tryThis: ["Rate each statement honestly for the past month, not for your best or worst week.", "Answer the four questions in a sentence each. The last one matters most: rethinking happens through small experiments, not big leaps.", "Come back in six months and compare. A one-point drop is a signal to look closer.", "Grant's advice: aim for meaning and contribution rather than chasing happiness directly; happiness tends to follow."] },
  sl: { title: "Karierni in življenjski pregled", intro: "Grant predlaga, da si pregled dvakrat na leto zapišeš v koledar, kot obisk pri zdravniku, in se vprašaš, ali se tvoji načrti še ujemajo s tem, kdo postajaš.",
    dims: { learning: "Še se učim in rastem", meaning: "Moje delo ima smisel; prispevam", people: "Sem z ljudmi, ki jih cenim in v katerih družbi uživam", autonomy: "Imam besedo pri tem, kaj in kako delam", enjoyment: "V večini dni uživam", values: "To, kar počnem, se ujema z mojimi vrednotami", energy: "Ostane mi energija za življenje zunaj dela" },
    prompts: ["Je ta načrt še moj ali sem ga podedoval (od staršev, vrstnikov, preteklega sebe)?", "Če bi danes izbiral od začetka, bi to spet izbral?", "Kaj se izogibam premisliti?", "En majhen poskus za naslednjih šest mesecev:"],
    save: "Shrani pregled", saved: "Shranjeno.", avg: "Povprečje", lowest: "Najnižje", since: "Sprememba od zadnjega pregleda", dropped: "Padlo za točko ali več:", due: "Naslednji pregled", overdue: "Čas je za pregled.", history: "Pretekli pregledi", none: "Še ni pregleda.", del: "izbriši",
    lowMsg: "Nizka področja so mesto, kjer iščeš poskus, ne dokaz, da si izbral narobe.", foreclose: "Če sta prva dva odgovora »podedoval« in »ne«, si morda v prezgodnji zapori identitete: zavezal si se, ne da bi raziskal.",
    tryThis: ["Vsako trditev pošteno oceni za zadnji mesec, ne za najboljši ali najslabši teden.", "Na štiri vprašanja odgovori z enim stavkom. Zadnje je najpomembnejše: premislek se zgodi z majhnimi poskusi, ne z velikimi skoki.", "Čez šest mesecev se vrni in primerjaj. Padec za točko je znak, da pogledaš natančneje.", "Grantov nasvet: ciljaj na smisel in prispevek, ne lovi neposredno sreče; ta običajno sledi."] },
};
function mountCheckup(el, lang) {
  const tx = CHK_T[lang] || CHK_T.en;
  const hist = store.get("checkup", []);
  const draft = { r: {}, a: ["", "", "", ""] };
  el.classList.add("simw", "toolw", "ta-chk");
  const $ = (s) => el.querySelector(s);
  el.innerHTML = `<div class="sim-head"><b>${esc(tx.title)}</b><span class="muted small" data-due></span></div>
    <p class="small">${esc(tx.intro)}</p>
    <table class="small ta-dims">${CHECK_DIMS.map((d) => `<tr><td>${esc(tx.dims[d])}</td><td>${[1, 2, 3, 4, 5].map((v) => `<label><input type="radio" name="ck-${d}" value="${v}"> ${v}</label>`).join(" ")}</td></tr>`).join("")}</table>
    ${tx.prompts.map((p, i) => `<label class="small">${esc(p)} <input data-a="${i}" maxlength="200" style="width:100%"></label>`).join("")}
    <p><button class="small" data-save>${tx.save}</button> <span class="small muted" data-msg></span></p>
    <div data-out></div><div data-hist></div>${tryBox(lang, tx.tryThis)}`;
  el.querySelectorAll(".ta-dims input").forEach((r) => (r.onchange = () => { draft.r[r.name.slice(3)] = Number(r.value); out(); }));
  el.querySelectorAll("[data-a]").forEach((inp) => (inp.oninput = () => { draft.a[Number(inp.dataset.a)] = inp.value; }));
  const label = (d) => tx.dims[d];
  const out = () => {
    const prev = hist[hist.length - 1], s = checkupSummary(draft, prev);
    if (!s.n) { $("[data-out]").innerHTML = ""; return; }
    const fmt = (x) => (lang === "sl" ? x.toFixed(1).replace(".", ",") : x.toFixed(1));
    $("[data-out]").innerHTML = `<p class="small">${tx.avg}: <b>${fmt(s.avg)}</b> · ${tx.lowest} (${s.low}): ${s.lowest.map(label).map(esc).join("; ")}</p>
      ${prev ? `<p class="small">${tx.since} (${prev.date}): ${Object.entries(s.deltas).map(([d, v]) => `${esc(label(d)).split(" ").slice(0, 3).join(" ")}… <b>${v > 0 ? "+" : ""}${v}</b>`).join(" · ")}</p>${s.dropped.length ? `<p class="hp-msg">${tx.dropped} ${s.dropped.map(label).map(esc).join("; ")}</p>` : ""}` : ""}
      <p class="small muted">${esc(tx.lowMsg)}</p>`;
  };
  const drawHist = () => {
    const last = hist[hist.length - 1];
    $("[data-due]").textContent = last ? (nextCheckup(last.date) <= today() ? tx.overdue : `${tx.due}: ${nextCheckup(last.date)}`) : tx.none;
    $("[data-hist]").innerHTML = !hist.length ? "" : `<h4 class="small">${tx.history}</h4>` + hist.slice().reverse().map((h, j) => {
      const s = checkupSummary(h); const i = hist.length - 1 - j;
      return `<details class="small"><summary>${h.date} · ${tx.avg} ${s.n ? s.avg.toFixed(1) : "–"}</summary><ul>${CHECK_DIMS.filter((d) => h.r[d]).map((d) => `<li>${esc(label(d))}: ${h.r[d]}</li>`).join("")}${h.a.map((a, k) => (a ? `<li><i>${esc(tx.prompts[k])}</i> ${esc(a)}</li>` : "")).join("")}</ul><button class="small ghost" data-del="${i}">${tx.del}</button></details>`;
    }).join("") + `<p class="small muted">${esc(tx.foreclose)}</p>`;
    el.querySelectorAll("[data-del]").forEach((b) => (b.onclick = () => { hist.splice(Number(b.dataset.del), 1); store.set("checkup", hist); drawHist(); out(); }));
  };
  $("[data-save]").onclick = () => {
    if (!Object.keys(draft.r).length) return;
    hist.push({ date: today(), r: { ...draft.r }, a: [...draft.a] }); store.set("checkup", hist.slice(-20));
    $("[data-msg]").textContent = tx.saved; drawHist();
  };
  drawHist();
}

export const THINK_TOOLS = {
  calibrate: { title: { en: "Confidence calibrator", sl: "Umerjanje samozavesti" }, mount: mountCalibrate },
  rethink: { title: { en: "Rethinking log", sl: "Dnevnik ponovnega premisleka" }, mount: mountRethink },
  dilution: { title: { en: "Argument dilution", sl: "Razredčenje argumentov" }, mount: mountDilution },
  mi: { title: { en: "Motivational interviewing trainer", sl: "Vadnica motivacijskega intervjuja" }, mount: mountMi },
  checkup: { title: { en: "Career and life checkup", sl: "Karierni in življenjski pregled" }, mount: mountCheckup },
};
