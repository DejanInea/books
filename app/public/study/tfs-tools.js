// Practice tools for "Thinking, Fast and Slow" (Daniel Kahneman). Same contract as tools.js:
// a tool is { title: {en, sl}, mount(el, lang) }, embedded in a page with  > [!sim] id.
// Everything personal stays in this browser's localStorage (prefix "tfs:"). Pure helpers are exported for tests.
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const store = {
  get: (k, d) => { try { return JSON.parse(localStorage.getItem("tfs:" + k)) ?? d; } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem("tfs:" + k, JSON.stringify(v)); } catch { /* private mode */ } },
};
const tryBox = (lang, items) => `<div class="sim-try"><b>${lang === "sl" ? "Poskusi" : "Try this"}</b><ul>${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`;
const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const num = (x, lang, d = 1) => { const s = Number(x).toFixed(d); return lang === "sl" ? s.replace(".", ",") : s; };
const parseNum = (s) => Number(String(s ?? "").trim().replace(",", "."));

// ---------- 1. Cognitive reflection test (chapter 1–3) ----------
// The three classic items from Frederick (2005). Each: question, correct answer, the intuitive (wrong) answer, unit.
export const CRT_ITEMS = [
  { en: "A bat and a ball cost $1.10 in total. The bat costs $1.00 more than the ball. How many cents does the ball cost?",
    sl: "Lopar in žogica skupaj staneta 1,10 €. Lopar stane 1,00 € več kot žogica. Koliko centov stane žogica?", right: 5, intuitive: 10,
    why: { en: "If the ball cost 10 cents, the bat would cost $1.10 and the total $1.20. Ball 5 + bat 105 = 110.", sl: "Če bi žogica stala 10 centov, bi lopar stal 1,10 €, skupaj 1,20 €. Žogica 5 + lopar 105 = 110." } },
  { en: "If it takes 5 machines 5 minutes to make 5 widgets, how many minutes would it take 100 machines to make 100 widgets?",
    sl: "Če 5 strojev v 5 minutah izdela 5 izdelkov, koliko minut potrebuje 100 strojev za 100 izdelkov?", right: 5, intuitive: 100,
    why: { en: "Each machine makes one widget in 5 minutes, so 100 machines make 100 widgets in 5 minutes.", sl: "Vsak stroj v 5 minutah izdela en izdelek, zato 100 strojev v 5 minutah izdela 100 izdelkov." } },
  { en: "In a lake there is a patch of lily pads. Every day the patch doubles in size. If it takes 48 days to cover the whole lake, how many days does it take to cover half of it?",
    sl: "Na jezeru je zaplata lokvanjev, ki se vsak dan podvoji. Če v 48 dneh prekrije celo jezero, v koliko dneh prekrije polovico?", right: 47, intuitive: 24,
    why: { en: "The patch doubles daily, so the day before it covers the whole lake it covers half: day 47.", sl: "Zaplata se vsak dan podvoji, zato dan pred tem, ko prekrije vse jezero, prekrije polovico: 47. dan." } },
];
export function crtScore(answers) {
  let right = 0, intuitive = 0;
  CRT_ITEMS.forEach((it, i) => { const a = parseNum(answers[i]); if (a === it.right) right++; else if (a === it.intuitive) intuitive++; });
  return { right, intuitive, other: CRT_ITEMS.length - right - intuitive };
}
const CRT_T = {
  en: { title: "Cognitive reflection: System 1 answers first", answer: "Your answer", check: "Check", right: "Correct", intuitive: "The intuitive answer", other: "Not quite", score: "Correct", intuitiveCount: "intuitive answers", history: "Earlier attempts",
    note: "Answer quickly, the way you would if nobody were checking. Most people find the first number that comes to mind, then never check it.",
    tryThis: ["Notice the moment the first answer appears. That's System 1; checking it is System 2's job.", "In Frederick's samples, even at elite universities many students gave at least one intuitive answer.", "If you knew these items already, try them on someone else and watch for the confident wrong answer."] },
  sl: { title: "Kognitivna refleksija: sistem 1 odgovori prvi", answer: "Tvoj odgovor", check: "Preveri", right: "Pravilno", intuitive: "Intuitivni odgovor", other: "Ne čisto", score: "Pravilnih", intuitiveCount: "intuitivnih odgovorov", history: "Prejšnji poskusi",
    note: "Odgovori hitro, kot bi, če te nihče ne bi preverjal. Večina ljudi najde prvo število, ki se ji ponudi, in ga nikoli ne preveri.",
    tryThis: ["Opazi trenutek, ko se pojavi prvi odgovor. To je sistem 1; preverjanje je naloga sistema 2.", "V Frederickovih vzorcih je tudi na elitnih univerzah veliko študentov dalo vsaj en intuitivni odgovor.", "Če si naloge že poznal, jih preizkusi na nekom drugem in opazuj samozavesten napačen odgovor."] },
};
function mountCrt(el, lang) {
  const tx = CRT_T[lang] || CRT_T.en;
  el.classList.add("simw", "toolw", "tfs-crt");
  const hist = store.get("crt", []);
  el.innerHTML = `<div class="sim-head"><b>${esc(tx.title)}</b></div><p class="small">${esc(tx.note)}</p>
    ${CRT_ITEMS.map((it, i) => `<div class="tfs-q"><p>${i + 1}. ${esc(it[lang] || it.en)}</p><label class="small">${tx.answer}: <input type="text" inputmode="decimal" data-a="${i}" style="width:6em"></label> <span data-r="${i}"></span></div>`).join("")}
    <button data-check>${tx.check}</button> <span data-out></span>
    ${hist.length ? `<p class="small muted">${tx.history}: ${hist.slice(-6).map((h) => `${h.date} ${h.right}/3`).join(" · ")}</p>` : ""}${tryBox(lang, tx.tryThis)}`;
  el.querySelector("[data-check]").onclick = () => {
    const ans = CRT_ITEMS.map((_, i) => el.querySelector(`[data-a="${i}"]`).value);
    CRT_ITEMS.forEach((it, i) => {
      const a = parseNum(ans[i]), r = el.querySelector(`[data-r="${i}"]`);
      const lab = a === it.right ? tx.right : a === it.intuitive ? tx.intuitive : tx.other;
      r.innerHTML = `<b>${esc(lab)}</b><br><span class="small">${esc(it.why[lang] || it.why.en)}</span>`;
    });
    const s = crtScore(ans);
    const h = store.get("crt", []); h.push({ date: today(), right: s.right }); store.set("crt", h.slice(-20));
    el.querySelector("[data-out]").innerHTML = `${tx.score}: <b>${s.right}/3</b> · ${s.intuitive} ${tx.intuitiveCount}`;
  };
}

// ---------- 2. Anchoring (chapter 11) ----------
// Each question has a low and a high anchor; the tool picks one at random, asks higher/lower, then an estimate.
export const ANCHOR_ITEMS = [
  { id: "redwood", en: "the height of the tallest redwood tree, in meters", sl: "višina najvišje sekvoje, v metrih", lo: 55, hi: 365, truth: 116 },
  { id: "gandhi", en: "Gandhi's age when he died", sl: "Gandhijeva starost ob smrti", lo: 35, hi: 114, truth: 78 },
  { id: "africa", en: "the percentage of UN member states that are in Africa", sl: "delež držav članic OZN, ki so v Afriki, v odstotkih", lo: 10, hi: 65, truth: 28 },
  { id: "danube", en: "the length of the Danube, in kilometers", sl: "dolžina Donave, v kilometrih", lo: 900, hi: 6500, truth: 2850 },
];
// Anchoring index for one question: (mean estimate after the high anchor − mean after the low) / (high − low). 0 = no effect, 1 = estimates move fully with the anchor.
export function anchoringIndex(entries, item) {
  const hi = entries.filter((e) => e.id === item.id && e.anchor === item.hi).map((e) => e.est);
  const lo = entries.filter((e) => e.id === item.id && e.anchor === item.lo).map((e) => e.est);
  if (!hi.length || !lo.length) return null;
  const m = (a) => a.reduce((x, y) => x + y, 0) / a.length;
  return (m(hi) - m(lo)) / (item.hi - item.lo);
}
const ANC_T = {
  en: { title: "Anchoring: does a random number move your estimate?", q1: "Is it more or less than", more: "More", less: "Less", q2: "Your best estimate", next: "Next", done: "Results", truth: "true value", anchor: "anchor", yours: "your estimate", again: "Start again", index: "Anchoring index (all your attempts, needs both anchors)", noIndex: "Not enough data yet: repeat a few times so each question gets both a high and a low anchor.",
    note: "The anchors are chosen at random, high or low, the way Tversky and Kahneman's wheel of fortune stopped at 10 or 65. They carry no information.",
    tryThis: ["Repeat the exercise several times (or ask friends on your device). The index compares estimates after high and low anchors; Kahneman reports about 55 % for the redwood question.", "Before estimating, deliberately argue why the anchor is wrong (\"think the opposite\"). Does your estimate move less?", "Notice that knowing about anchoring doesn't switch it off."] },
  sl: { title: "Sidranje: ali naključno število premakne tvojo oceno?", q1: "Je več ali manj kot", more: "Več", less: "Manj", q2: "Tvoja najboljša ocena", next: "Naprej", done: "Rezultati", truth: "prava vrednost", anchor: "sidro", yours: "tvoja ocena", again: "Začni znova", index: "Indeks sidranja (vsi tvoji poskusi, potrebna obe sidri)", noIndex: "Premalo podatkov: ponovi nekajkrat, da vsako vprašanje dobi visoko in nizko sidro.",
    note: "Sidra so izbrana naključno, visoko ali nizko, tako kot se je kolo sreče Tverskega in Kahnemana ustavilo pri 10 ali 65. Ne nosijo nobene informacije.",
    tryThis: ["Vajo ponovi večkrat (ali jo na svoji napravi daj prijateljem). Indeks primerja ocene po visokem in nizkem sidru; Kahneman za vprašanje o sekvoji navaja okoli 55 %.", "Preden oceniš, namerno utemelji, zakaj je sidro napačno (»pomisli nasprotno«). Se tvoja ocena premakne manj?", "Opazi, da poznavanje sidranja učinka ne izklopi."] },
};
function mountAnchor(el, lang) {
  const tx = ANC_T[lang] || ANC_T.en;
  el.classList.add("simw", "toolw", "tfs-anc");
  let i = 0, run = [];
  const start = () => { i = 0; run = ANCHOR_ITEMS.map((it) => ({ id: it.id, anchor: Math.random() < 0.5 ? it.lo : it.hi })); draw(); };
  const draw = () => {
    if (i < ANCHOR_ITEMS.length) {
      const it = ANCHOR_ITEMS[i], r = run[i];
      el.innerHTML = `<div class="sim-head"><b>${esc(tx.title)}</b></div><p class="small">${esc(tx.note)}</p>
        <p>${i + 1}/${ANCHOR_ITEMS.length}. ${esc(tx.q1)} <b>${r.anchor}</b>: ${esc(it[lang] || it.en)}?</p>
        <label><input type="radio" name="ml" value="m"> ${tx.more}</label> <label><input type="radio" name="ml" value="l"> ${tx.less}</label>
        <p><label>${tx.q2}: <input type="text" inputmode="decimal" data-est style="width:7em"></label> <button data-next>${tx.next}</button></p>${tryBox(lang, tx.tryThis)}`;
      el.querySelector("[data-next]").onclick = () => {
        const v = parseNum(el.querySelector("[data-est]").value);
        if (!Number.isFinite(v)) return;
        r.est = v; i++; if (i === ANCHOR_ITEMS.length) { const all = store.get("anchor", []); store.set("anchor", all.concat(run.map((x) => ({ ...x, date: today() }))).slice(-400)); } draw();
      };
      return;
    }
    const all = store.get("anchor", []);
    const idx = ANCHOR_ITEMS.map((it) => [it, anchoringIndex(all, it)]).filter(([, v]) => v !== null);
    el.innerHTML = `<div class="sim-head"><b>${esc(tx.done)}</b></div>
      <table class="small"><tr><th></th><th>${tx.anchor}</th><th>${tx.yours}</th><th>${tx.truth}</th></tr>
      ${ANCHOR_ITEMS.map((it, k) => `<tr><td>${esc(it[lang] || it.en)}</td><td>${run[k].anchor}</td><td>${run[k].est}</td><td>${it.truth}</td></tr>`).join("")}</table>
      <p class="small"><b>${tx.index}:</b> ${idx.length ? idx.map(([it, v]) => `${esc(it[lang] || it.en)}: <b>${num(100 * v, lang, 0)} %</b>`).join(" · ") : esc(tx.noIndex)}</p>
      <button data-again>${tx.again}</button>${tryBox(lang, tx.tryThis)}`;
    el.querySelector("[data-again]").onclick = start;
  };
  start();
}

// ---------- 3. Linda: the conjunction fallacy (chapters 14–15) ----------
export const LINDA = {
  en: "Linda is 31 years old, single, outspoken, and very bright. She majored in philosophy. As a student, she was deeply concerned with issues of discrimination and social justice, and also participated in antinuclear demonstrations.",
  sl: "Linda je stara 31 let, samska, odkrita in zelo bistra. Študirala je filozofijo. Kot študentka se je močno zavzemala za vprašanja diskriminacije in socialne pravičnosti ter se udeleževala demonstracij proti jedrski energiji.",
};
// Checks the frequency answers: of 100 women like Linda, tellers ≥ feminist tellers must hold.
export function conjunctionCheck(choice, tellers, feministTellers) {
  const t = parseNum(tellers), f = parseNum(feministTellers);
  const freqOk = Number.isFinite(t) && Number.isFinite(f) ? f <= t : null;
  return { choiceOk: choice === "a", freqOk };
}
const LIN_T = {
  en: { title: "Linda: when a better story is less likely", q: "Which is more probable?", a: "Linda is a bank teller.", b: "Linda is a bank teller and is active in the feminist movement.",
    freq: "Now think of 100 women who fit this description.", t: "How many of them are bank tellers?", f: "How many are bank tellers active in the feminist movement?", check: "Check",
    okChoice: "Right: every feminist bank teller is a bank teller, so the conjunction can't be more probable.", badChoice: "The conjunction fallacy: \"feminist bank teller\" fits the description (representativeness), but it's a subset of \"bank teller\", so it can't be more probable. Most people in the original studies chose it too.",
    okFreq: "Your frequencies respect the logic: feminist tellers ≤ tellers.", badFreq: "Your feminist tellers outnumber all tellers: impossible.", freqNote: "In frequency format (\"how many of 100\") far fewer people make the error; Kahneman calls this the less-is-more effect of a good story.",
    tryThis: ["Ask yourself which answer is more plausible and which is more probable. They're different questions; System 1 answers the first.", "Notice that adding detail made the story more convincing and less probable at the same time.", "Kahneman also reports that Stanford graduate students with statistics training made the error in the ranking version."] },
  sl: { title: "Linda: ko je boljša zgodba manj verjetna", q: "Kaj je bolj verjetno?", a: "Linda je bančna uslužbenka.", b: "Linda je bančna uslužbenka in je dejavna v feminističnem gibanju.",
    freq: "Zdaj pomisli na 100 žensk, ki ustrezajo temu opisu.", t: "Koliko jih je bančnih uslužbenk?", f: "Koliko jih je bančnih uslužbenk, dejavnih v feminističnem gibanju?", check: "Preveri",
    okChoice: "Pravilno: vsaka feministična bančna uslužbenka je bančna uslužbenka, zato konjunkcija ne more biti bolj verjetna.", badChoice: "Konjunkcijska zmota: »feministična bančna uslužbenka« ustreza opisu (reprezentativnost), a je podmnožica »bančne uslužbenke«, zato ne more biti bolj verjetna. Večina v izvirnih raziskavah jo je izbrala prav tako.",
    okFreq: "Tvoje frekvence spoštujejo logiko: feministične uslužbenke ≤ vse uslužbenke.", badFreq: "Feminističnih uslužbenk je pri tebi več kot vseh uslužbenk: nemogoče.", freqNote: "V frekvenčni obliki (»koliko od 100«) napako naredi veliko manj ljudi; Kahneman to imenuje učinek »manj je več« dobre zgodbe.",
    tryThis: ["Vprašaj se, kateri odgovor je bolj verjeten na videz in kateri je bolj verjeten. To sta različni vprašanji; sistem 1 odgovori na prvo.", "Opazi, da je dodatna podrobnost zgodbo naredila prepričljivejšo in hkrati manj verjetno.", "Kahneman navaja, da so napako v različici z razvrščanjem naredili tudi podiplomski študenti s Stanforda, ki so imeli statistično znanje."] },
};
function mountLinda(el, lang) {
  const tx = LIN_T[lang] || LIN_T.en;
  el.classList.add("simw", "toolw", "tfs-lin");
  el.innerHTML = `<div class="sim-head"><b>${esc(tx.title)}</b></div><blockquote>${esc(LINDA[lang] || LINDA.en)}</blockquote>
    <p>${esc(tx.q)}</p><label><input type="radio" name="lin" value="a"> ${esc(tx.a)}</label><br><label><input type="radio" name="lin" value="b"> ${esc(tx.b)}</label>
    <p class="small">${esc(tx.freq)}</p><label class="small">${esc(tx.t)} <input type="text" inputmode="decimal" data-t style="width:5em"></label><br>
    <label class="small">${esc(tx.f)} <input type="text" inputmode="decimal" data-f style="width:5em"></label>
    <div><button data-check>${tx.check}</button></div><div data-out></div>${tryBox(lang, tx.tryThis)}`;
  el.querySelector("[data-check]").onclick = () => {
    const ch = (el.querySelector('input[name="lin"]:checked') || {}).value;
    const r = conjunctionCheck(ch, el.querySelector("[data-t]").value, el.querySelector("[data-f]").value);
    el.querySelector("[data-out]").innerHTML = `<p class="hp-msg">${esc(r.choiceOk ? tx.okChoice : tx.badChoice)}</p>${r.freqOk === null ? "" : `<p class="small">${esc(r.freqOk ? tx.okFreq : tx.badFreq)} ${esc(tx.freqNote)}</p>`}`;
  };
}

// ---------- 4. The outside view: reference-class forecasting (chapter 23) ----------
// From past outcomes of similar projects (actual ÷ planned), compute the median and 80th-percentile overrun,
// then shift the inside-view estimate toward the baseline by the weight you give the baseline.
export function quantile(xs, q) {
  const a = xs.filter(Number.isFinite).slice().sort((x, y) => x - y);
  if (!a.length) return null;
  const pos = (a.length - 1) * q, lo = Math.floor(pos), hi = Math.ceil(pos);
  return a[lo] + (a[hi] - a[lo]) * (pos - lo);
}
export function outsideView(inside, ratios, weight = 1) {
  const med = quantile(ratios, 0.5), p80 = quantile(ratios, 0.8);
  if (med === null || !Number.isFinite(inside)) return null;
  const baseline = inside * med;
  return { median: med, p80, baseline, p80Estimate: inside * p80, adjusted: inside + weight * (baseline - inside) };
}
const OUT_T = {
  en: { title: "The outside view: forecast from the reference class", name: "Project", inside: "Your inside-view estimate (e.g. months, days, euros)", ratios: "Past similar projects: actual ÷ planned, separated by spaces (1.5 = 50 % over)", weight: "Weight of the baseline (1 = trust the reference class fully)", calc: "Forecast", save: "Save forecast",
    median: "Median overrun", p80: "80th percentile", baseline: "Baseline forecast", p80e: "Safe (80 %) forecast", adjusted: "Your adjusted forecast", saved: "Saved forecasts", outcome: "actual", log: "Log the actual outcome", personal: "Your own overrun ratio so far",
    example: "Example: Kahneman's curriculum team estimated about 2 years; similar teams had taken 7 to 10 years, and about 40 % never finished.",
    tryThis: ["Enter Kahneman's case: inside 2, ratios 3.5 4 5 2 (and remember the 40 % that never finished). The baseline is 7.5 years, the safe forecast 8.8.", "Set the weight to 0.5 if you have strong, specific reasons your case is different; Kahneman recommends starting from the baseline and adjusting only modestly.", "Log actual outcomes of your saved forecasts. After a few, your own ratio becomes your best reference class."] },
  sl: { title: "Pogled od zunaj: napoved iz referenčnega razreda", name: "Projekt", inside: "Tvoja ocena od znotraj (npr. meseci, dnevi, evri)", ratios: "Pretekli podobni projekti: dejansko ÷ načrtovano, ločeno s presledki (1,5 = 50 % prekoračitve)", weight: "Teža izhodišča (1 = popolnoma zaupaj referenčnemu razredu)", calc: "Napovej", save: "Shrani napoved",
    median: "Mediana prekoračitve", p80: "80. percentil", baseline: "Izhodiščna napoved", p80e: "Varna (80 %) napoved", adjusted: "Tvoja prilagojena napoved", saved: "Shranjene napovedi", outcome: "dejansko", log: "Vpiši dejanski izid", personal: "Tvoje dosedanje razmerje prekoračitve",
    example: "Primer: Kahnemanova ekipa za učni načrt je ocenila okoli 2 leti; podobne ekipe so potrebovale 7 do 10 let, okoli 40 % jih ni nikoli končalo.",
    tryThis: ["Vnesi Kahnemanov primer: od znotraj 2, razmerja 3,5 4 5 2 (in ne pozabi 40 %, ki niso končali). Izhodišče je 7,5 leta, varna napoved 8,8.", "Težo nastavi na 0,5, če imaš močne, konkretne razloge, da je tvoj primer drugačen; Kahneman priporoča, da začneš pri izhodišču in prilagajaš le zmerno.", "Vpisuj dejanske izide shranjenih napovedi. Po nekaj primerih postane tvoje lastno razmerje najboljši referenčni razred."] },
};
function mountOutside(el, lang) {
  const tx = OUT_T[lang] || OUT_T.en;
  el.classList.add("simw", "toolw", "tfs-out");
  let st = { name: "", inside: "", ratios: "", weight: 1 }, res = null;
  const draw = () => {
    const saved = store.get("outside", []);
    const done = saved.filter((s) => Number.isFinite(s.actual) && s.inside > 0).map((s) => s.actual / s.inside);
    el.innerHTML = `<div class="sim-head"><b>${esc(tx.title)}</b></div><p class="small">${esc(tx.example)}</p>
      <label class="small">${tx.name}: <input data-k="name" value="${esc(st.name)}"></label><br>
      <label class="small">${tx.inside}: <input data-k="inside" inputmode="decimal" value="${esc(st.inside)}" style="width:6em"></label><br>
      <label class="small">${tx.ratios}: <input data-k="ratios" value="${esc(st.ratios)}" style="width:16em"></label><br>
      <label class="small">${tx.weight}: <input type="range" min="0" max="1" step="0.1" value="${st.weight}" data-k="weight"> <b>${num(st.weight, lang)}</b></label>
      <div><button data-calc>${tx.calc}</button> ${res ? `<button data-save>${tx.save}</button>` : ""}</div>
      ${res ? `<p class="small">${tx.median}: <b>${num(res.median, lang, 2)}×</b> · ${tx.p80}: <b>${num(res.p80, lang, 2)}×</b><br>${tx.baseline}: <b>${num(res.baseline, lang)}</b> · ${tx.p80e}: <b>${num(res.p80Estimate, lang)}</b><br>${tx.adjusted}: <b>${num(res.adjusted, lang)}</b></p>` : ""}
      ${saved.length ? `<p class="small"><b>${tx.saved}</b></p><ul class="small">${saved.slice(-8).map((s, k) => `<li>${esc(s.date)} ${esc(s.name || "…")}: ${num(s.inside, lang)} → ${num(s.adjusted, lang)}${Number.isFinite(s.actual) ? ` · ${tx.outcome} ${num(s.actual, lang)}` : ` <input data-act="${saved.length - Math.min(8, saved.length) + k}" placeholder="${esc(tx.log)}" style="width:9em">`}</li>`).join("")}</ul>` : ""}
      ${done.length ? `<p class="small">${tx.personal}: <b>${num(quantile(done, 0.5), lang, 2)}×</b> (n = ${done.length})</p>` : ""}${tryBox(lang, tx.tryThis)}`;
    el.querySelectorAll("[data-k]").forEach((x) => (x.oninput = () => { st[x.dataset.k] = x.dataset.k === "weight" ? Number(x.value) : x.value; if (x.dataset.k === "weight") x.nextElementSibling.textContent = num(st.weight, lang); }));
    el.querySelector("[data-calc]").onclick = () => { res = outsideView(parseNum(st.inside), st.ratios.split(/[\s;]+/).map(parseNum), st.weight); draw(); };
    const sv = el.querySelector("[data-save]");
    if (sv) sv.onclick = () => { const s = store.get("outside", []); s.push({ date: today(), name: st.name, inside: parseNum(st.inside), adjusted: res.adjusted }); store.set("outside", s.slice(-50)); draw(); };
    el.querySelectorAll("[data-act]").forEach((x) => (x.onchange = () => { const s = store.get("outside", []); const v = parseNum(x.value); if (Number.isFinite(v)) { s[Number(x.dataset.act)].actual = v; store.set("outside", s); draw(); } }));
  };
  draw();
}

// ---------- 5. Prospect theory (chapters 25–30) ----------
// Value function v(x) = x^a for gains, −λ(−x)^a for losses; weighting w(p) = p^g / (p^g + (1−p)^g)^(1/g).
// Defaults from Tversky & Kahneman (1992): a = 0.88, λ = 2.25, g = 0.61 (gains; 0.69 for losses, simplified here to one g).
export const value = (x, a, lam) => (x >= 0 ? Math.pow(x, a) : -lam * Math.pow(-x, a));
export const weight = (p, g) => (p <= 0 ? 0 : p >= 1 ? 1 : Math.pow(p, g) / Math.pow(Math.pow(p, g) + Math.pow(1 - p, g), 1 / g));
// Certainty equivalent of a one-outcome prospect (p chance of x, else 0).
export function certaintyEquivalent(p, x, a, lam, g) {
  const u = weight(p, g) * value(x, a, lam);
  return u >= 0 ? Math.pow(u, 1 / a) : -Math.pow(-u / lam, 1 / a);
}
// The four cells of the fourfold pattern for a prize of size x; CLASSIC is the pattern Kahneman describes.
const CLASSIC = ["averse", "seeking", "seeking", "averse"];
export function fourfold(x, a, lam, g) {
  return [[0.95, x], [0.05, x], [0.95, -x], [0.05, -x]].map(([p, v]) => {
    const ce = certaintyEquivalent(p, v, a, lam, g), ev = p * v;
    return { p, x: v, ev, ce, attitude: ce < ev ? "averse" : ce > ev ? "seeking" : "neutral" };
  });
}
// Smallest gain G that makes a 50/50 gamble (lose L, win G) acceptable, with equal weights for both outcomes.
export const minGainFor = (L, a, lam) => L * Math.pow(lam, 1 / a);
const PRO_T = {
  en: { title: "Prospect theory: value and decision weights", lam: "Loss aversion λ", a: "Diminishing sensitivity α", g: "Probability distortion γ (1 = none)", value: "Value function", weight: "Decision weight w(p)", gain: "gain", loss: "loss",
    four: "The fourfold pattern for a prize of 10,000", p: "chance", ev: "expected value", ce: "sure amount it's worth", averse: "risk averse", seeking: "risk seeking", neutral: "risk neutral", mixed: "To accept a coin flip that loses 100, you need to be able to win at least",
    cells: ["high chance of a gain: fear of disappointment, accept a worse settlement", "low chance of a gain: hope of a large win, lotteries", "high chance of a loss: hope to avoid the loss, desperate gambles", "low chance of a loss: fear of a large loss, insurance"],
    tryThis: ["Default (λ = 2.25): a 50/50 gamble that loses 100 needs a win of about 250. Kahneman reports that most people ask for 150 to 250.", "Set γ to 1 (no distortion): the fourfold pattern collapses to plain risk aversion for gains and risk seeking for losses.", "Set α to 1 and λ to 1: you're an Econ. Every sure amount equals the expected value, and the coin flip is accepted for any win above 100."] },
  sl: { title: "Teorija obetov: vrednost in uteži odločanja", lam: "Odpor do izgube λ", a: "Upadajoča občutljivost α", g: "Popačenje verjetnosti γ (1 = brez)", value: "Funkcija vrednosti", weight: "Utež odločanja w(p)", gain: "dobiček", loss: "izguba",
    four: "Štiridelni vzorec za znesek 10.000", p: "verjetnost", ev: "pričakovana vrednost", ce: "gotov znesek, ki je vreden enako", averse: "izogibanje tveganju", seeking: "iskanje tveganja", neutral: "nevtralno do tveganja", mixed: "Da sprejmeš met kovanca, pri katerem izgubiš 100, moraš lahko dobiti vsaj",
    cells: ["velika verjetnost dobička: strah pred razočaranjem, sprejmeš slabšo poravnavo", "majhna verjetnost dobička: upanje na velik dobitek, loterije", "velika verjetnost izgube: upanje, da se izgubi izogneš, obupane stave", "majhna verjetnost izgube: strah pred veliko izgubo, zavarovanja"],
    tryThis: ["Privzeto (λ = 2,25): met kovanca, pri katerem izgubiš 100, zahteva dobitek okoli 250. Kahneman navaja, da večina ljudi zahteva 150 do 250.", "γ nastavi na 1 (brez popačenja): štiridelni vzorec se skrči na navadno izogibanje tveganju pri dobičkih in iskanje tveganja pri izgubah.", "α nastavi na 1 in λ na 1: postaneš Ekon. Vsak gotov znesek je enak pričakovani vrednosti, met kovanca pa sprejmeš pri vsakem dobitku nad 100."] },
};
function curve(fn, x0, x1, X, Y, n = 80) {
  const pts = []; for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n; pts.push(`${X(x).toFixed(1)},${Y(fn(x)).toFixed(1)}`); }
  return pts.join(" ");
}
function mountProspect(el, lang) {
  const tx = PRO_T[lang] || PRO_T.en;
  el.classList.add("simw", "toolw", "tfs-pro");
  const st = { lam: 2.25, a: 0.88, g: 0.61 };
  const draw = () => {
    const W = 240, H = 200, m = 20;
    const vmax = value(100, st.a, 1) * Math.max(1, st.lam);
    const X1 = (x) => m + (x + 100) / 200 * (W - 2 * m), Y1 = (y) => H / 2 - y / vmax * (H / 2 - m);
    const X2 = (p) => m + p * (W - 2 * m), Y2 = (w) => H - m - w * (H - 2 * m);
    const ff = fourfold(10000, st.a, st.lam, st.g);
    const f = (x) => num(x, lang, 0);
    el.innerHTML = `<div class="sim-head"><b>${esc(tx.title)}</b></div>
      <label class="small">${tx.lam}: <input type="range" min="1" max="4" step="0.05" value="${st.lam}" data-k="lam"> <b>${num(st.lam, lang, 2)}</b></label><br>
      <label class="small">${tx.a}: <input type="range" min="0.3" max="1" step="0.01" value="${st.a}" data-k="a"> <b>${num(st.a, lang, 2)}</b></label><br>
      <label class="small">${tx.g}: <input type="range" min="0.3" max="1" step="0.01" value="${st.g}" data-k="g"> <b>${num(st.g, lang, 2)}</b></label>
      <div class="tfs-plots"><figure><svg viewBox="0 0 ${W} ${H}" class="tfs-svg"><line x1="${m}" y1="${H / 2}" x2="${W - m}" y2="${H / 2}" class="ax"/><line x1="${W / 2}" y1="${m}" x2="${W / 2}" y2="${H - m}" class="ax"/>
        <polyline points="${curve((x) => value(x, st.a, st.lam), -100, 100, X1, Y1)}" class="ln"/><text x="${W - m}" y="${H / 2 - 4}" text-anchor="end" class="lb">${tx.gain}</text><text x="${m}" y="${H / 2 + 12}" class="lb">${tx.loss}</text></svg><figcaption class="small">${tx.value}</figcaption></figure>
      <figure><svg viewBox="0 0 ${W} ${H}" class="tfs-svg"><line x1="${m}" y1="${H - m}" x2="${W - m}" y2="${H - m}" class="ax"/><line x1="${m}" y1="${m}" x2="${m}" y2="${H - m}" class="ax"/>
        <line x1="${X2(0)}" y1="${Y2(0)}" x2="${X2(1)}" y2="${Y2(1)}" class="ax dash"/><polyline points="${curve((p) => weight(p, st.g), 0, 1, X2, Y2)}" class="ln"/><text x="${W - m}" y="${H - 4}" text-anchor="end" class="lb">p</text></svg><figcaption class="small">${tx.weight}</figcaption></figure></div>
      <p class="small"><b>${tx.four}</b></p><table class="small tfs-four"><tr><th>${tx.p}</th><th>${tx.ev}</th><th>${tx.ce}</th><th></th></tr>
      ${ff.map((c, k) => `<tr><td>${Math.round(c.p * 100)} % → ${f(c.x)}</td><td>${f(c.ev)}</td><td>${f(c.ce)}</td><td><b>${tx[c.attitude]}</b>${c.attitude === CLASSIC[k] ? ": " + esc(tx.cells[k]) : ""}</td></tr>`).join("")}</table>
      <p class="small">${tx.mixed} <b>${f(minGainFor(100, st.a, st.lam))}</b>.</p>${tryBox(lang, tx.tryThis)}`;
    el.querySelectorAll("[data-k]").forEach((x) => (x.onchange = x.oninput = () => { st[x.dataset.k] = Number(x.value); draw(); }));
  };
  draw();
}

// ---------- 6. Decision checklist (conclusions; after Kahneman, Lovallo & Sibony 2011) ----------
// Our own wording of twelve questions a decision maker asks about a recommendation before deciding.
export const CHECK_ITEMS = [
  ["Self-interest: could the people recommending this gain from it in ways that bias them?", "Lastni interes: bi lahko predlagatelji od tega imeli korist, ki jih pristransko usmerja?"],
  ["Affect: has the team fallen in love with its proposal?", "Čustva: se je ekipa zaljubila v svoj predlog?"],
  ["Groupthink: were dissenting views heard and explored?", "Skupinsko mišljenje: so bila nasprotna mnenja slišana in raziskana?"],
  ["Salience: is the case built on an analogy to one memorable success?", "Izstopanje: ali predlog temelji na primerjavi z enim samim odmevnim uspehom?"],
  ["Confirmation: were real alternatives considered?", "Potrjevanje: so bile resno pretehtane prave alternative?"],
  ["Availability: what information would you want if you made this decision again in a year, and can you get it now?", "Razpoložljivost: katere informacije bi želel, če bi se o tem odločal čez leto dni, in jih lahko dobiš zdaj?"],
  ["Anchoring: do you know where the key numbers come from?", "Sidranje: veš, od kod prihajajo ključne številke?"],
  ["Halo: is someone assuming that success in one area carries over to another?", "Učinek haloja: ali kdo predpostavlja, da se uspeh na enem področju prenese na drugo?"],
  ["Sunk cost: is the recommendation attached to past decisions?", "Utopljeni stroški: je predlog navezan na pretekle odločitve?"],
  ["Planning fallacy: is the base case based on the outside view, or on the plan?", "Zmota načrtovanja: ali osnovni scenarij temelji na pogledu od zunaj ali na načrtu?"],
  ["Disaster neglect: is the worst case bad enough? Run a premortem.", "Zanemarjanje katastrofe: je najslabši scenarij dovolj slab? Izvedi predhodno obdukcijo."],
  ["Loss aversion: is the team being too cautious?", "Odpor do izgube: je ekipa preveč previdna?"],
];
export function checklistSummary(marks) {
  const flags = marks.filter((m) => m === "flag").length, ok = marks.filter((m) => m === "ok").length;
  return { flags, ok, open: CHECK_ITEMS.length - flags - ok };
}
const CHK_T = {
  en: { title: "Before a big decision: a 12-question bias check", decision: "Decision", ok: "fine", flag: "concern", note: "Notes", save: "Save check", flags: "concerns", open: "unanswered", saved: "Saved checks",
    intro: "Use it on a recommendation, yours or someone else's. Kahneman's point: you can't see your own System 1 at work, but you can design a procedure that catches others' errors, and invite others to catch yours.",
    tryThis: ["Apply it to a decision you made last year. Which questions would have changed it?", "Two or more concerns: ask for the outside view or run a premortem before deciding.", "The list works best when the people reviewing are not the people proposing."] },
  sl: { title: "Pred veliko odločitvijo: preverba pristranosti v 12 vprašanjih", decision: "Odločitev", ok: "v redu", flag: "pomislek", note: "Opombe", save: "Shrani preverbo", flags: "pomislekov", open: "neodgovorjenih", saved: "Shranjene preverbe",
    intro: "Uporabi jo na predlogu, svojem ali tujem. Kahnemanova poanta: lastnega sistema 1 pri delu ne vidiš, lahko pa oblikuješ postopek, ki ujame napake drugih, in povabiš druge, da ujamejo tvoje.",
    tryThis: ["Uporabi jo na odločitvi, ki si jo sprejel lani. Katera vprašanja bi jo spremenila?", "Dva ali več pomislekov: pred odločitvijo zahtevaj pogled od zunaj ali izvedi predhodno obdukcijo.", "Seznam deluje najbolje, ko predlog pregledujejo drugi, ne predlagatelji."] },
};
function mountChecklist(el, lang) {
  const tx = CHK_T[lang] || CHK_T.en;
  el.classList.add("simw", "toolw", "tfs-chk");
  let name = "", marks = CHECK_ITEMS.map(() => ""), notes = "";
  const draw = () => {
    const s = checklistSummary(marks), saved = store.get("checklist", []);
    el.innerHTML = `<div class="sim-head"><b>${esc(tx.title)}</b></div><p class="small">${esc(tx.intro)}</p>
      <label class="small">${tx.decision}: <input data-name value="${esc(name)}" style="width:18em"></label>
      <ol class="small tfs-chk-list">${CHECK_ITEMS.map((q, k) => `<li>${esc(lang === "sl" ? q[1] : q[0])}<br><label><input type="radio" name="c${k}" value="ok" ${marks[k] === "ok" ? "checked" : ""}> ${tx.ok}</label> <label><input type="radio" name="c${k}" value="flag" ${marks[k] === "flag" ? "checked" : ""}> ${tx.flag}</label></li>`).join("")}</ol>
      <label class="small">${tx.note}: <textarea data-notes rows="2" style="width:100%">${esc(notes)}</textarea></label>
      <p><b>${s.flags}</b> ${tx.flags} · ${s.open} ${tx.open} <button data-save>${tx.save}</button></p>
      ${saved.length ? `<p class="small muted">${tx.saved}: ${saved.slice(-6).map((x) => `${esc(x.date)} ${esc(x.name || "…")} (${x.flags})`).join(" · ")}</p>` : ""}${tryBox(lang, tx.tryThis)}`;
    el.querySelector("[data-name]").oninput = (e) => (name = e.target.value);
    el.querySelector("[data-notes]").oninput = (e) => (notes = e.target.value);
    CHECK_ITEMS.forEach((_, k) => el.querySelectorAll(`input[name="c${k}"]`).forEach((r) => (r.onchange = () => { marks[k] = r.value; draw(); })));
    el.querySelector("[data-save]").onclick = () => { const a = store.get("checklist", []); a.push({ date: today(), name, flags: s.flags, marks, notes }); store.set("checklist", a.slice(-30)); draw(); };
  };
  draw();
}

export const TFS_TOOLS = {
  crt: { title: { en: CRT_T.en.title, sl: CRT_T.sl.title }, mount: mountCrt },
  anchor: { title: { en: ANC_T.en.title, sl: ANC_T.sl.title }, mount: mountAnchor },
  linda: { title: { en: LIN_T.en.title, sl: LIN_T.sl.title }, mount: mountLinda },
  outside: { title: { en: OUT_T.en.title, sl: OUT_T.sl.title }, mount: mountOutside },
  prospect: { title: { en: PRO_T.en.title, sl: PRO_T.sl.title }, mount: mountProspect },
  checklist: { title: { en: CHK_T.en.title, sl: CHK_T.sl.title }, mount: mountChecklist },
};
