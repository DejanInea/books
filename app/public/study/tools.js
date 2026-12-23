// Interactive tools for the study section: calculators and games that are not stock-and-flow models.
// Embedded in a wiki page exactly like a simulation:  > [!sim] bayes   (sim.js hands them over to TOOLS).
// A tool: { title: {en, sl}, mount(el, lang) }.
import { SPEAK_TOOLS } from "./speak-tools.js";
import { POTENTIAL_TOOLS } from "./potential-tools.js";
import { THINK_TOOLS } from "./think-tools.js";
import { GIVE_TOOLS } from "./give-tools.js";
import { TFS_TOOLS } from "./tfs-tools.js";
import { POM_TOOLS } from "./pom-tools.js";
import { LS_TOOLS } from "./ls-tools.js";
import { REP_TOOLS } from "./rep-tools.js";
import { SW_TOOLS } from "./sw-tools.js";
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const pct = (x, d = 1) => (x * 100).toFixed(x * 100 < 1 && x > 0 ? 2 : d).replace(/\.0+$/, "") + " %";
const slider = (id, label, min, max, step, value, unit = "") =>
  `<label>${esc(label)} <output data-o="${id}">${value}${unit}</output><input type="range" data-p="${id}" min="${min}" max="${max}" step="${step}" value="${value}"></label>`;

const BAYES_T = {
  en: {
    title: "Bayes' rule with 1,000 people", base: "Base rate (how common is it?)", sens: "Sensitivity (positive if ill)", fpr: "False-positive rate (positive if healthy)",
    presets: "Examples", mammo: "Mammography", rare: "Rare disease, very good test", common: "Common condition", again: "Test the positives again",
    sick: "ill, test positive", missed: "ill, test negative (missed)", falsePos: "healthy, test positive (false alarm)", healthy: "healthy, test negative",
    story: (s) => `Of <b>1,000</b> people, <b>${s.sick}</b> are ill; <b>${s.tp}</b> of them test positive. Of the <b>${s.well}</b> who are healthy, <b>${s.fp}</b> also test positive. So of <b>${s.tp + s.fp}</b> positive tests, only <b>${s.tp}</b> belong to ill people.`,
    answer: "Probability of being ill after a positive test", formula: "Bayes' rule",
    tryThis: ["Start with the mammography example and guess the answer before you read it.", "Raise the base rate to 10 %: the same test suddenly looks much better.", "Press \"Test the positives again\": the posterior becomes the new prior, and a second positive test is far more convincing.", "Lower the false-positive rate to 1 %: for rare conditions, false alarms matter more than sensitivity."],
  },
  sl: {
    title: "Bayesovo pravilo na 1.000 ljudeh", base: "Osnovna verjetnost (kako pogosto je?)", sens: "Občutljivost (pozitiven, če bolan)", fpr: "Delež lažno pozitivnih (pozitiven, če zdrav)",
    presets: "Primeri", mammo: "Mamografija", rare: "Redka bolezen, zelo dober test", common: "Pogosto stanje", again: "Pozitivne testiraj še enkrat",
    sick: "bolni, test pozitiven", missed: "bolni, test negativen (spregledani)", falsePos: "zdravi, test pozitiven (lažni alarm)", healthy: "zdravi, test negativen",
    story: (s) => `Od <b>1.000</b> ljudi je <b>${s.sick}</b> bolnih; <b>${s.tp}</b> od njih ima pozitiven test. Od <b>${s.well}</b> zdravih ima pozitiven test tudi <b>${s.fp}</b>. Od <b>${s.tp + s.fp}</b> pozitivnih testov jih torej le <b>${s.tp}</b> pripada bolnim.`,
    answer: "Verjetnost bolezni po pozitivnem testu", formula: "Bayesovo pravilo",
    tryThis: ["Začni s primerom mamografije in odgovor ugani, preden ga prebereš.", "Osnovno verjetnost dvigni na 10 %: isti test je nenadoma videti veliko boljši.", "Pritisni »Pozitivne testiraj še enkrat«: posteriorna verjetnost postane nova apriorna in drugi pozitiven test je veliko prepričljivejši.", "Delež lažno pozitivnih znižaj na 1 %: pri redkih stanjih so lažni alarmi pomembnejši od občutljivosti."],
  },
};
const COL = { tp: "#c0632d", fn: "#e8b89a", fp: "#2f6f8f", tn: "#e3ddd2" };

function mountBayes(el, lang) {
  const tx = BAYES_T[lang] || BAYES_T.en;
  const p = { base: 1, sens: 90, fpr: 9 };
  const presets = { mammo: { base: 1, sens: 90, fpr: 9 }, rare: { base: 0.1, sens: 99, fpr: 1 }, common: { base: 20, sens: 90, fpr: 9 } };
  el.classList.add("simw", "toolw");
  el.innerHTML = `
    <div class="sim-head"><b>${esc(tx.title)}</b><span class="sim-btns">${tx.presets}:
      ${Object.keys(presets).map((k) => `<button class="small ghost" data-pre="${k}">${esc(tx[k])}</button>`).join("")}</span></div>
    <div class="sim-body">
      <div class="sim-controls">
        ${slider("base", tx.base, 0.1, 99, 0.1, p.base, " %")}
        ${slider("sens", tx.sens, 50, 100, 1, p.sens, " %")}
        ${slider("fpr", tx.fpr, 0, 30, 0.5, p.fpr, " %")}
        <button data-again>${esc(tx.again)}</button>
      </div>
      <div class="bayes-out">
        <div class="bayes-answer"><span class="muted">${esc(tx.answer)}:</span> <b data-ans></b></div>
        <div class="icon-grid" data-grid></div>
        <div class="legend">${[["tp", tx.sick], ["fp", tx.falsePos], ["fn", tx.missed], ["tn", tx.healthy]].map(([k, l]) => `<span><i style="background:${COL[k]}"></i>${esc(l)} <b data-n="${k}"></b></span>`).join("")}</div>
        <p class="bayes-story" data-story></p>
        <p class="bayes-formula muted small" data-formula></p>
      </div>
    </div>
    <div class="sim-try"><b>${lang === "sl" ? "Poskusi" : "Try this"}</b><ul>${tx.tryThis.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`;
  const grid = el.querySelector("[data-grid]");
  grid.innerHTML = Array.from({ length: 1000 }, () => "<i></i>").join("");
  const cells = [...grid.children];
  const draw = () => {
    const b = p.base / 100, se = p.sens / 100, f = p.fpr / 100;
    const sick = Math.round(1000 * b), tp = Math.round(sick * se), fn = sick - tp, well = 1000 - sick, fp = Math.round(well * f), tn = well - fp;
    const post = (se * b) / (se * b + f * (1 - b) || 1);
    // sick people first (hits, then misses), then the healthy (false alarms, then the rest)
    const kinds = [...Array(tp).fill("tp"), ...Array(fn).fill("fn"), ...Array(fp).fill("fp"), ...Array(tn).fill("tn")];
    cells.forEach((c, i) => (c.style.background = COL[kinds[i]]));
    el.querySelector("[data-ans]").textContent = lang === "sl" ? pct(post).replace(".", ",") : pct(post);
    Object.entries({ tp, fn, fp, tn }).forEach(([k, n]) => (el.querySelector(`[data-n="${k}"]`).textContent = n));
    el.querySelector("[data-story]").innerHTML = tx.story({ sick, tp, well, fp });
    el.querySelector("[data-formula]").textContent = `${tx.formula}: P(${lang === "sl" ? "bolan" : "ill"} | +) = ${se.toFixed(2)} × ${b.toFixed(3)} / (${se.toFixed(2)} × ${b.toFixed(3)} + ${f.toFixed(3)} × ${(1 - b).toFixed(3)}) = ${post.toFixed(3)}`;
  };
  const set = (k, v) => { p[k] = v; const i = el.querySelector(`[data-p="${k}"]`); i.value = v; el.querySelector(`[data-o="${k}"]`).textContent = v + " %"; };
  el.querySelectorAll("input[data-p]").forEach((i) => (i.oninput = () => { set(i.dataset.p, Number(i.value)); draw(); }));
  el.querySelectorAll("[data-pre]").forEach((bt) => (bt.onclick = () => { Object.entries(presets[bt.dataset.pre]).forEach(([k, v]) => set(k, v)); draw(); }));
  el.querySelector("[data-again]").onclick = () => {
    const b = p.base / 100, se = p.sens / 100, f = p.fpr / 100, post = (se * b) / (se * b + f * (1 - b) || 1);
    set("base", Math.min(99, Math.max(0.1, Math.round(post * 1000) / 10))); draw();
  };
  draw();
}

// ---------- Monty Hall: play by hand, or simulate many games ----------
const MH_T = {
  en: {
    title: "The Monty Hall problem", doors: "Doors", pick: "Pick a door.", host: (o) => `The host, who knows where the car is, opens ${o} with a goat. Stay or switch?`,
    stay: "Stay", sw: "Switch", win: "🚗 You win the car!", lose: "🐐 A goat.", again: "Play again", sim: "Simulate 1,000 games of each", reset: "Reset tally",
    tally: "Your tally", stayRow: "Always stay", swRow: "Always switch", games: "games", wins: "wins",
    why: (n) => `Your first pick is right with probability 1/${n}. The host never opens the car, so if your first pick was wrong (probability ${n - 1}/${n}), the one door he leaves closed must hide the car. Switching wins exactly when your first pick was wrong.`,
    door: "door", doorsList: (a) => a.join(", "),
  },
  sl: {
    title: "Problem Montyja Halla", doors: "Vrat", pick: "Izberi vrata.", host: (o) => `Voditelj, ki ve, kje je avto, odpre ${o} s kozo. Ostaneš ali zamenjaš?`,
    stay: "Ostanem", sw: "Zamenjam", win: "🚗 Zadel si avto!", lose: "🐐 Koza.", again: "Igraj znova", sim: "Simuliraj po 1.000 iger", reset: "Ponastavi štetje",
    tally: "Tvoje štetje", stayRow: "Vedno ostani", swRow: "Vedno zamenjaj", games: "iger", wins: "zmag",
    why: (n) => `Tvoja prva izbira je pravilna z verjetnostjo 1/${n}. Voditelj nikoli ne odpre vrat z avtom, zato mora biti avto za edinimi vrati, ki jih pusti zaprta, če je bila prva izbira napačna (verjetnost ${n - 1}/${n}). Zamenjava zmaga natanko takrat, ko je bila prva izbira napačna.`,
    door: "vrata", doorsList: (a) => a.join(", "),
  },
};
function mountMontyHall(el, lang) {
  const tx = MH_T[lang] || MH_T.en;
  const tally = { stay: [0, 0], sw: [0, 0] }; // [games, wins]
  let n = 3, g;
  const newGame = () => (g = { car: Math.floor(Math.random() * n), pick: null, open: [], other: null, final: null });
  const hostOpens = () => { // leave closed: the car, or (if the player picked the car) one random other door
    const others = [...Array(n).keys()].filter((d) => d !== g.pick);
    g.other = g.pick === g.car ? others[Math.floor(Math.random() * others.length)] : g.car;
    g.open = others.filter((d) => d !== g.other);
  };
  el.classList.add("simw", "toolw");
  const draw = () => {
    const phase = g.pick == null ? "pick" : g.final == null ? "decide" : "done";
    const won = phase === "done" && g.final === g.car;
    const pctW = (k) => (tally[k][0] ? Math.round((100 * tally[k][1]) / tally[k][0]) : 0);
    el.innerHTML = `
      <div class="sim-head"><b>${esc(tx.title)}</b><span class="sim-btns">${tx.doors}:
        ${[3, 10].map((k) => `<button class="small ${n === k ? "on" : "ghost"}" data-n="${k}">${k}</button>`).join("")}</span></div>
      <div class="mh-doors">${[...Array(n).keys()].map((d) => {
        const isOpen = g.open.includes(d) || phase === "done";
        const cls = ["mh-door", g.pick === d ? "picked" : "", g.final === d ? "final" : "", isOpen ? "open" : ""].join(" ");
        return `<button class="${cls}" data-d="${d}" ${phase !== "pick" ? "disabled" : ""}><span>${d + 1}</span>${isOpen ? (d === g.car ? "🚗" : "🐐") : "🚪"}</button>`;
      }).join("")}</div>
      <p class="mh-msg">${phase === "pick" ? tx.pick : phase === "decide" ? tx.host(n === 3 ? `${tx.door} ${g.open[0] + 1}` : `${n - 2} ${tx.door}`) : `<b>${won ? tx.win : tx.lose}</b>`}</p>
      <div class="actions">${phase === "decide" ? `<button data-a="stay">${tx.stay}</button><button class="primary" data-a="sw">${tx.sw}</button>` : phase === "done" ? `<button data-a="again">${tx.again}</button>` : ""}
        <button class="ghost" data-a="sim">${tx.sim}</button><button class="ghost small" data-a="reset">${tx.reset}</button></div>
      <h4>${tx.tally}</h4>
      ${[["stay", tx.stayRow], ["sw", tx.swRow]].map(([k, l]) => `<div class="mh-row"><span>${l}</span><span class="mh-bar"><i style="width:${pctW(k)}%"></i></span><span>${pctW(k)} % <small class="muted">(${tally[k][1]}/${tally[k][0]} ${tx.wins})</small></span></div>`).join("")}
      <p class="muted small">${esc(tx.why(n))}</p>`;
    el.querySelectorAll("[data-n]").forEach((b) => (b.onclick = () => { n = +b.dataset.n; tally.stay = [0, 0]; tally.sw = [0, 0]; newGame(); draw(); }));
    el.querySelectorAll("[data-d]").forEach((b) => (b.onclick = () => { g.pick = +b.dataset.d; hostOpens(); draw(); }));
    const act = (a, f) => { const b = el.querySelector(`[data-a="${a}"]`); if (b) b.onclick = f; };
    const finish = (k) => { g.final = k === "stay" ? g.pick : g.other; tally[k][0]++; if (g.final === g.car) tally[k][1]++; draw(); };
    act("stay", () => finish("stay")); act("sw", () => finish("sw"));
    act("again", () => { newGame(); draw(); });
    act("reset", () => { tally.stay = [0, 0]; tally.sw = [0, 0]; draw(); });
    act("sim", () => {
      for (let i = 0; i < 1000; i++) for (const k of ["stay", "sw"]) {
        const car = Math.floor(Math.random() * n), pick = Math.floor(Math.random() * n);
        tally[k][0]++; if (k === "stay" ? pick === car : pick !== car) tally[k][1]++; // switching wins iff the first pick was wrong
      }
      draw();
    });
  };
  newGame(); draw();
}

// ---------- Wason selection task: abstract vs. social-contract version ----------
const WASON = {
  abstract: {
    rule: { en: "Rule: if a card has a vowel on one side, it has an even number on the other side.", sl: "Pravilo: če ima karta na eni strani samoglasnik, ima na drugi strani sodo število." },
    cards: ["E", "K", "4", "7"], right: [0, 3],
    why: [
      { en: "E (P): must be checked; an odd number behind it would break the rule.", sl: "E (P): moraš preveriti; liho število na hrbtu bi kršilo pravilo." },
      { en: "K (not-P): irrelevant; the rule says nothing about consonants.", sl: "K (ne-P): nepomembna; pravilo o soglasnikih ne pove ničesar." },
      { en: "4 (Q): irrelevant; a consonant behind it breaks nothing (the rule isn't \"only vowels have even numbers\").", sl: "4 (Q): nepomembna; soglasnik na hrbtu ne krši ničesar (pravilo ni »samo samoglasniki imajo soda števila«)." },
      { en: "7 (not-Q): must be checked; a vowel behind it would break the rule.", sl: "7 (ne-Q): moraš preveriti; samoglasnik na hrbtu bi kršil pravilo." } ],
  },
  social: {
    rule: { en: "Rule: if a person is drinking beer, they must be over 18. Each card is a person: what they drink on one side, their age on the other.", sl: "Pravilo: kdor pije pivo, mora biti starejši od 18 let. Vsaka karta je oseba: na eni strani, kaj pije, na drugi, koliko je stara." },
    cards: ["🍺 beer|🍺 pivo", "🥤 cola|🥤 kokakola", "25", "16"], right: [0, 3],
    why: [
      { en: "Beer (P): check the age.", sl: "Pivo (P): preveri starost." },
      { en: "Cola (not-P): no rule applies.", sl: "Kokakola (ne-P): pravilo ne velja." },
      { en: "25 (Q): may drink anything.", sl: "25 (Q): sme piti karkoli." },
      { en: "16 (not-Q): check what they drink.", sl: "16 (ne-Q): preveri, kaj pije." } ],
  },
};
const WT = {
  en: { title: "The Wason selection task", abstract: "Abstract version", social: "Drinking-age version", ask: "Which cards must you turn over to find out whether the rule is broken? Click to select, then check.", check: "Check", right: "Correct: P and not-Q.", wrong: "Not quite. The answer is P and not-Q.", note: "The two versions have the same logical form. Most people fail the first and solve the second." },
  sl: { title: "Wasonova naloga izbire", abstract: "Abstraktna različica", social: "Različica s starostjo za pitje", ask: "Katere karte moraš obrniti, da ugotoviš, ali je pravilo kršeno? Klikni za izbiro, nato preveri.", check: "Preveri", right: "Pravilno: P in ne-Q.", wrong: "Ne čisto. Odgovor je P in ne-Q.", note: "Različici imata enako logično obliko. Večina pri prvi pade, drugo pa reši." },
};
function mountWason(el, lang) {
  const tx = WT[lang] || WT.en;
  let ver = "abstract", sel = new Set(), checked = false;
  el.classList.add("simw", "toolw");
  const label = (c) => (c.includes("|") ? c.split("|")[lang === "sl" ? 1 : 0] : c);
  const draw = () => {
    const v = WASON[ver];
    const ok = checked && v.right.length === sel.size && v.right.every((i) => sel.has(i));
    el.innerHTML = `
      <div class="sim-head"><b>${esc(tx.title)}</b><span class="sim-btns">
        ${["abstract", "social"].map((k) => `<button class="small ${ver === k ? "on" : "ghost"}" data-v="${k}">${tx[k]}</button>`).join("")}</span></div>
      <p><b>${esc(v.rule[lang] || v.rule.en)}</b></p><p class="muted small">${tx.ask}</p>
      <div class="w-cards">${v.cards.map((c, i) => `<button class="w-card ${sel.has(i) ? "sel" : ""} ${checked ? (v.right.includes(i) ? "need" : "skip") : ""}" data-c="${i}" ${checked ? "disabled" : ""}>${esc(label(c))}</button>`).join("")}</div>
      <div class="actions">${checked ? `<button data-again>↺</button>` : `<button class="primary" data-check ${sel.size ? "" : "disabled"}>${tx.check}</button>`}</div>
      ${checked ? `<div class="callout ${ok ? "c-note" : "c-warning"}"><b>${ok ? tx.right : tx.wrong}</b><ul>${v.why.map((w) => `<li>${esc(w[lang] || w.en)}</li>`).join("")}</ul></div><p class="muted small">${tx.note}</p>` : ""}`;
    el.querySelectorAll("[data-v]").forEach((b) => (b.onclick = () => { ver = b.dataset.v; sel = new Set(); checked = false; draw(); }));
    el.querySelectorAll("[data-c]").forEach((b) => (b.onclick = () => { const i = +b.dataset.c; sel.has(i) ? sel.delete(i) : sel.add(i); draw(); }));
    const c = el.querySelector("[data-check]"); if (c) c.onclick = () => { checked = true; draw(); };
    const a = el.querySelector("[data-again]"); if (a) a.onclick = () => { sel = new Set(); checked = false; draw(); };
  };
  draw();
}

// ---------- Risk: one choice, three models (expected value, expected utility, prospect theory) ----------
// Option A is a sure outcome; option B gives x with probability p, otherwise y. Outcomes are changes from the
// reference point; expected utility works on final states (base + outcome), so it ignores how a choice is framed.
export const PT = { beta: 0.88, lambda: 2.25, gPlus: 0.61, gMinus: 0.69 };
const ptV = (x, k) => (x >= 0 ? Math.pow(x, k.beta) : -k.lambda * Math.pow(-x, k.beta));
const ptInv = (v, k) => (v >= 0 ? Math.pow(v, 1 / k.beta) : -Math.pow(-v / k.lambda, 1 / k.beta));
export const ptW = (p, g) => (p <= 0 ? 0 : p >= 1 ? 1 : Math.pow(p, g) / Math.pow(Math.pow(p, g) + Math.pow(1 - p, g), 1 / g));
export function riskCalc(s, k = PT, alpha = 0.5, weighting = true) {
  const u = (st) => Math.pow(Math.max(st, 0), alpha), uInv = (v) => Math.pow(v, 1 / alpha);
  const w = (p, x) => (weighting ? ptW(p, x >= 0 ? k.gPlus : k.gMinus) : p);
  const ev = { A: s.A, B: s.p * s.x + (1 - s.p) * s.y };
  const eu = { A: s.A, B: uInv(s.p * u(s.base + s.x) + (1 - s.p) * u(s.base + s.y)) - s.base }; // certainty equivalents
  // prospect theory: gains and losses are weighted separately (cumulative weighting; for one-sided gambles this is just w(p))
  let V;
  if (s.x >= 0 && s.y >= 0) V = s.x >= s.y ? w(s.p, 1) * ptV(s.x, k) + (1 - w(s.p, 1)) * ptV(s.y, k) : w(1 - s.p, 1) * ptV(s.y, k) + (1 - w(1 - s.p, 1)) * ptV(s.x, k);
  else if (s.x <= 0 && s.y <= 0) V = s.x <= s.y ? w(s.p, -1) * ptV(s.x, k) + (1 - w(s.p, -1)) * ptV(s.y, k) : w(1 - s.p, -1) * ptV(s.y, k) + (1 - w(1 - s.p, -1)) * ptV(s.x, k);
  else { const [pg, g, l] = s.x > 0 ? [s.p, s.x, s.y] : [1 - s.p, s.y, s.x]; V = w(pg, 1) * ptV(g, k) + w(1 - pg, -1) * ptV(l, k); }
  const pt = { A: s.A, B: ptInv(V, k) };
  const pick = (m) => (Math.abs(m.A - m.B) < 1e-6 * (1 + Math.abs(m.A)) ? "=" : m.A > m.B ? "A" : "B");
  return { ev, eu, pt, choice: { ev: pick(ev), eu: pick(eu), pt: pick(pt) } };
}
export const RISK_PRESETS = {
  asianGain: { base: 0, A: 200, p: 1 / 3, x: 600, y: 0, unit: "lives", people: "A" },
  asianLoss: { base: 600, A: -400, p: 1 / 3, x: 0, y: -600, unit: "lives", people: "B" },
  lottery: { base: 20000, A: 10, p: 0.001, x: 10000, y: 0, unit: "eur", people: "B" },
  insurance: { base: 20000, A: -10, p: 0.001, x: -10000, y: 0, unit: "eur", people: "A" },
  mixed: { base: 20000, A: 0, p: 0.5, x: 150, y: -100, unit: "eur", people: "A" },
};
const RISK_T = {
  en: {
    title: "One choice, three theories of risk", choice: "Choice",
    presets: { asianGain: "Disease: lives saved", asianLoss: "Disease: lives lost", lottery: "Lottery ticket", insurance: "Insurance", mixed: "Coin flip: +150 / −100" },
    desc: {
      asianGain: "An outbreak is expected to kill 600 people. Programme A saves 200. Programme B saves all 600 with probability 1/3, and nobody with probability 2/3.",
      asianLoss: "The same outbreak. Under programme A, 400 people die. Under programme B, nobody dies with probability 1/3, and all 600 die with probability 2/3.",
      lottery: "A: get €10 for sure. B: a 0.1 % chance of €10,000, otherwise nothing (a lottery ticket with the same expected value).",
      insurance: "A: pay €10 for sure (an insurance premium). B: a 0.1 % chance of losing €10,000, otherwise nothing.",
      mixed: "A: do nothing. B: a fair coin flip: win €150 on heads, lose €100 on tails.",
    },
    unit: { lives: " lives", eur: " €" }, A: "A (sure)", B: "B (gamble)",
    models: { ev: "Expected value", eu: "Expected utility", pt: "Prospect theory" },
    modelNote: { ev: "average outcome", eu: "certainty equivalent, concave utility of the final state", pt: "certainty equivalent, value of gains and losses with weighted probabilities" },
    people: "Most people choose", indiff: "indifferent",
    alpha: "Risk aversion in expected utility (utility = state^α)", lambda: "Loss aversion λ", beta: "Curvature of the value function", weight: "Weight probabilities (overweight rare events)",
    vfun: "Prospect theory value function", wfun: "Probability weighting w(p)", gains: "gains", losses: "losses",
    tryThis: ["Compare the two disease presets: the outcomes are identical, only the wording differs. Expected utility gives the same answer to both; prospect theory flips.", "In the coin flip, set λ to 1: without loss aversion, prospect theory accepts the bet.", "Turn off probability weighting: the lottery ticket and insurance lose their appeal.", "Lower α: expected utility becomes more risk-averse, but it never depends on the frame."],
  },
  sl: {
    title: "Ena izbira, tri teorije tveganja", choice: "Izbira",
    presets: { asianGain: "Bolezen: rešena življenja", asianLoss: "Bolezen: izgubljena življenja", lottery: "Loterijska srečka", insurance: "Zavarovanje", mixed: "Met kovanca: +150 / −100" },
    desc: {
      asianGain: "Izbruh bolezni naj bi ubil 600 ljudi. Program A reši 200 ljudi. Program B reši vseh 600 z verjetnostjo 1/3 in nikogar z verjetnostjo 2/3.",
      asianLoss: "Isti izbruh. Pri programu A umre 400 ljudi. Pri programu B z verjetnostjo 1/3 ne umre nihče, z verjetnostjo 2/3 umre vseh 600.",
      lottery: "A: zagotovo dobiš 10 €. B: 0,1-odstotna možnost za 10.000 €, sicer nič (srečka z enako pričakovano vrednostjo).",
      insurance: "A: zagotovo plačaš 10 € (zavarovalna premija). B: 0,1-odstotna možnost, da izgubiš 10.000 €, sicer nič.",
      mixed: "A: ne narediš ničesar. B: pošten met kovanca: pri grbu dobiš 150 €, pri cifri izgubiš 100 €.",
    },
    unit: { lives: " življenj", eur: " €" }, A: "A (zagotovo)", B: "B (stava)",
    models: { ev: "Pričakovana vrednost", eu: "Pričakovana korist", pt: "Teorija obetov" },
    modelNote: { ev: "povprečni izid", eu: "gotovinski ekvivalent, konkavna korist končnega stanja", pt: "gotovinski ekvivalent, vrednost dobičkov in izgub z uteženimi verjetnostmi" },
    people: "Večina ljudi izbere", indiff: "vseeno",
    alpha: "Nenaklonjenost tveganju pri pričakovani koristi (korist = stanje^α)", lambda: "Nenaklonjenost izgubi λ", beta: "Ukrivljenost funkcije vrednosti", weight: "Uteži verjetnosti (precenjevanje redkih dogodkov)",
    vfun: "Funkcija vrednosti teorije obetov", wfun: "Uteževanje verjetnosti w(p)", gains: "dobički", losses: "izgube",
    tryThis: ["Primerjaj oba primera z boleznijo: izidi so enaki, razlikuje se le ubeseditev. Pričakovana korist da obakrat isti odgovor, teorija obetov se obrne.", "Pri metu kovanca nastavi λ na 1: brez nenaklonjenosti izgubi teorija obetov stavo sprejme.", "Izklopi uteževanje verjetnosti: srečka in zavarovanje izgubita privlačnost.", "Znižaj α: pričakovana korist postane bolj nenaklonjena tveganju, a nikoli ni odvisna od okvira."],
  },
};
const num = (x, lang, d = 0) => { // thousands grouped, decimal comma in Slovenian, true minus sign
  const [i, f] = Math.abs(x).toFixed(d).split(".");
  const g = i.replace(/\B(?=(\d{3})+(?!\d))/g, lang === "sl" ? "." : ",");
  return (x < 0 && Math.abs(x) >= 0.5 * Math.pow(10, -d) ? "−" : "") + g + (f ? (lang === "sl" ? "," : ".") + f : "");
};
function mountRisk(el, lang) {
  const tx = RISK_T[lang] || RISK_T.en;
  let pre = "asianGain", alpha = 0.5, weighting = true;
  const k = { ...PT };
  el.classList.add("simw", "toolw");
  el.innerHTML = `
    <div class="sim-head"><b>${esc(tx.title)}</b><span class="sim-btns">${Object.keys(RISK_PRESETS).map((p) => `<button class="small" data-pre="${p}">${esc(tx.presets[p])}</button>`).join("")}</span></div>
    <p class="risk-desc" data-desc></p>
    <div class="sim-body">
      <div class="sim-controls">
        ${slider("alpha", tx.alpha, 0.1, 1, 0.05, alpha)}
        ${slider("lambda", tx.lambda, 1, 4, 0.05, k.lambda)}
        ${slider("beta", tx.beta, 0.3, 1, 0.01, k.beta)}
        <label class="chk-l"><input type="checkbox" data-w checked> ${esc(tx.weight)}</label>
      </div>
      <div><table class="risk-tab"><thead><tr><th></th><th>${esc(tx.A)}</th><th>${esc(tx.B)}</th><th>${esc(tx.choice)}</th></tr></thead><tbody data-rows></tbody></table>
        <p class="small"><b>${esc(tx.people)}:</b> <span data-people></span></p>
        <div class="risk-plots"><figure><svg data-vf viewBox="0 0 220 160"></svg><figcaption>${esc(tx.vfun)}</figcaption></figure><figure><svg data-wf viewBox="0 0 160 160"></svg><figcaption>${esc(tx.wfun)}</figcaption></figure></div>
      </div>
    </div>
    <div class="sim-try"><b>${lang === "sl" ? "Poskusi" : "Try this"}</b><ul>${tx.tryThis.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`;
  const draw = () => {
    const s = RISK_PRESETS[pre], r = riskCalc(s, k, alpha, weighting), u = tx.unit[s.unit];
    el.querySelectorAll("[data-pre]").forEach((b) => b.classList.toggle("on", b.dataset.pre === pre));
    el.querySelector("[data-desc]").textContent = tx.desc[pre];
    el.querySelector("[data-rows]").innerHTML = ["ev", "eu", "pt"].map((m) => `<tr><th>${esc(tx.models[m])}<br><small class="muted">${esc(tx.modelNote[m])}</small></th>
      <td class="${r.choice[m] === "A" ? "win" : ""}">${num(r[m].A, lang)}${u}</td><td class="${r.choice[m] === "B" ? "win" : ""}">${num(r[m].B, lang)}${u}</td>
      <td><b>${r.choice[m] === "=" ? tx.indiff : r.choice[m]}</b></td></tr>`).join("");
    el.querySelector("[data-people]").textContent = s.people === "A" ? tx.A : tx.B;
    // value function
    const R = Math.max(Math.abs(s.A), Math.abs(s.x), Math.abs(s.y)) * 1.15, vmax = Math.abs(ptV(-R, k));
    const X = (x) => 110 + (x / R) * 100, Y = (v) => 80 - (v / vmax) * 70;
    const path = Array.from({ length: 81 }, (_, i) => { const x = -R + (2 * R * i) / 80; return `${i ? "L" : "M"}${X(x).toFixed(1)},${Y(ptV(x, k)).toFixed(1)}`; }).join("");
    const dot = (x, c, l) => `<circle cx="${X(x)}" cy="${Y(ptV(x, k))}" r="3.5" fill="${c}"/><text x="${X(x) + 4}" y="${Y(ptV(x, k)) - 4}" font-size="9" fill="${c}">${l}</text>`;
    el.querySelector("[data-vf]").innerHTML = `<line x1="10" y1="80" x2="210" y2="80" class="ax"/><line x1="110" y1="8" x2="110" y2="152" class="ax"/>
      <text x="205" y="92" font-size="8" text-anchor="end" class="muted">${tx.gains}</text><text x="14" y="74" font-size="8" class="muted">${tx.losses}</text>
      <path d="${path}" class="curve"/>${dot(s.A, "#c0632d", "A")}${dot(s.x, "#2f6f8f", "B")}${s.y !== s.x ? dot(s.y, "#2f6f8f", "B") : ""}`;
    // weighting function
    const P = (p) => 10 + p * 140, Q = (w) => 150 - w * 140;
    const wp = (g) => Array.from({ length: 101 }, (_, i) => `${i ? "L" : "M"}${P(i / 100).toFixed(1)},${Q(weighting ? ptW(i / 100, g) : i / 100).toFixed(1)}`).join("");
    el.querySelector("[data-wf]").innerHTML = `<rect x="10" y="10" width="140" height="140" class="frame"/><line x1="10" y1="150" x2="150" y2="10" class="ax" stroke-dasharray="3 3"/>
      <path d="${wp(k.gPlus)}" class="curve"/><path d="${wp(k.gMinus)}" class="curve c2"/>
      <line x1="${P(s.p)}" y1="10" x2="${P(s.p)}" y2="150" class="mark"/><text x="14" y="22" font-size="8" class="muted">p = ${num(s.p, lang, 3)}</text>
      <text x="146" y="128" font-size="8" text-anchor="end" style="fill:#c0632d">${tx.gains}</text><text x="146" y="140" font-size="8" text-anchor="end" style="fill:#2f6f8f">${tx.losses}</text>`;
  };
  el.querySelectorAll("[data-pre]").forEach((b) => (b.onclick = () => { pre = b.dataset.pre; draw(); }));
  el.querySelectorAll("input[data-p]").forEach((i) => (i.oninput = () => {
    const v = Number(i.value); el.querySelector(`[data-o="${i.dataset.p}"]`).textContent = v;
    if (i.dataset.p === "alpha") alpha = v; else k[i.dataset.p] = v; draw();
  }));
  el.querySelector("[data-w]").onchange = (e) => { weighting = e.target.checked; draw(); };
  draw();
}

// ---------- Signal detection: two overlapping distributions, one criterion ----------
const erf = (x) => { // Abramowitz & Stegun 7.1.26
  const t = 1 / (1 + 0.3275911 * Math.abs(x)), y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
  return x >= 0 ? y : -y;
};
export const Phi = (z) => 0.5 * (1 + erf(z / Math.SQRT2));
const phi = (z) => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
// noise ~ N(0,1), signal ~ N(d,1); say "yes" when evidence > c
export function sdtCalc({ d, c, base, missCost, faCost }) {
  const hit = 1 - Phi(c - d), fa = 1 - Phi(c);
  const N = Math.max(1000, Math.pow(10, Math.ceil(Math.log10(10 / base)))), S = Math.round(N * base), Nn = N - S; // enough cases to see ~10 signals
  const counts = { hit: Math.round(S * hit), miss: S - Math.round(S * hit), fa: Math.round(Nn * fa), cr: Nn - Math.round(Nn * fa) };
  const ppv = base * hit + (1 - base) * fa ? (base * hit) / (base * hit + (1 - base) * fa) : 0;
  // optimal criterion: say "yes" when the likelihood ratio exceeds beta = (P(noise)·cost of FA) / (P(signal)·cost of miss)
  const beta = ((1 - base) * faCost) / (base * missCost), cOpt = d > 0 ? Math.log(beta) / d + d / 2 : c;
  const cost = (cc) => 1000 * ((1 - base) * (1 - Phi(cc)) * faCost + base * Phi(cc - d) * missCost);
  return { N, hit, fa, counts, ppv, beta, cOpt, cost: cost(c), costOpt: cost(cOpt) };
}
export const SDT_PRESETS = {
  screening: { d: 2, c: 1, base: 0.01, missCost: 20, faCost: 1 },
  jury: { d: 1.5, c: 0.75, base: 0.5, missCost: 1, faCost: 10 },
  smoke: { d: 2.5, c: 1.5, base: 0.01, missCost: 1000, faCost: 1 },
  security: { d: 3, c: 1.5, base: 0.0001, missCost: 1000, faCost: 1 },
};
const SDT_T = {
  en: {
    title: "Signal detection: hits and false alarms", presets: { screening: "Cancer screening", jury: "Jury (Blackstone)", smoke: "Smoke alarm", security: "Airport security" },
    d: "Sensitivity d′ (how well evidence separates the two)", c: "Criterion (how much evidence before you say yes)", base: "Base rate of the signal", miss: "Cost of a miss", fa: "Cost of a false alarm",
    noise: "noise", signal: "signal", hit: "hits", miss2: "misses", fa2: "false alarms", cr: "correct rejections",
    rates: (r) => `Hit rate <b>${r.h}</b>, false-alarm rate <b>${r.f}</b>. Of every <b>${r.N}</b> cases: hits <b>${r.hit}</b>, misses <b>${r.miss}</b>, false alarms <b>${r.fa}</b>, correct rejections <b>${r.cr}</b>. When the answer is "yes", it is right <b>${r.ppv}</b> of the time.`,
    opt: "Set the optimal criterion", optLbl: "optimum", cost: "Expected cost per 1,000 cases", now: "now", best: "at the optimum", roc: "ROC curve",
    tryThis: ["Move the criterion: hits and false alarms always rise and fall together. Only a larger d′ (better evidence) improves both.", "Jury: Blackstone's ratio (a false conviction is 10 times worse than a false acquittal) pushes the optimal criterion far to the right.", "Airport security: even with d′ = 3, almost every alarm is false, because real threats are so rare.", "Watch the ROC point slide along the curve as you move the criterion; d′ changes the curve itself."],
  },
  sl: {
    title: "Zaznavanje signala: zadetki in lažni alarmi", presets: { screening: "Presejanje za raka", jury: "Porota (Blackstone)", smoke: "Dimni alarm", security: "Varnost na letališču" },
    d: "Občutljivost d′ (kako dobro dokaz loči oboje)", c: "Kriterij (koliko dokazov, preden rečeš da)", base: "Osnovna verjetnost signala", miss: "Cena zgrešitve", fa: "Cena lažnega alarma",
    noise: "šum", signal: "signal", hit: "zadetki", miss2: "zgrešitve", fa2: "lažni alarmi", cr: "pravilne zavrnitve",
    rates: (r) => `Delež zadetkov <b>${r.h}</b>, delež lažnih alarmov <b>${r.f}</b>. Na vsakih <b>${r.N}</b> primerov: zadetki <b>${r.hit}</b>, zgrešitve <b>${r.miss}</b>, lažni alarmi <b>${r.fa}</b>, pravilne zavrnitve <b>${r.cr}</b>. Ko je odgovor »da«, je pravilen v <b>${r.ppv}</b> primerov.`,
    opt: "Nastavi optimalni kriterij", optLbl: "optimum", cost: "Pričakovana cena na 1.000 primerov", now: "zdaj", best: "pri optimumu", roc: "Krivulja ROC",
    tryThis: ["Premikaj kriterij: zadetki in lažni alarmi vedno rastejo in padajo skupaj. Oboje izboljša le večji d′ (boljši dokazi).", "Porota: Blackstonovo razmerje (napačna obsodba je 10-krat hujša od napačne oprostitve) potisne optimalni kriterij daleč v desno.", "Varnost na letališču: tudi pri d′ = 3 je skoraj vsak alarm lažen, ker so prave grožnje tako redke.", "Opazuj, kako točka ROC drsi po krivulji, ko premikaš kriterij; d′ spremeni samo krivuljo."],
  },
};
function mountSignal(el, lang) {
  const tx = SDT_T[lang] || SDT_T.en, L = lang === "sl";
  const p = { ...SDT_PRESETS.screening };
  const fmtP = (x) => (L ? pct(x).replace(".", ",") : pct(x));
  el.classList.add("simw", "toolw");
  el.innerHTML = `
    <div class="sim-head"><b>${esc(tx.title)}</b><span class="sim-btns">${Object.keys(SDT_PRESETS).map((k) => `<button class="small" data-pre="${k}">${esc(tx.presets[k])}</button>`).join("")}</span></div>
    <div class="sim-body">
      <div class="sim-controls">
        ${slider("d", tx.d, 0, 4, 0.1, p.d)}
        ${slider("c", tx.c, -2, 6, 0.05, p.c)}
        ${slider("base", tx.base, -4, -0.05, 0.05, 0)}
        ${slider("missCost", tx.miss, 0, 3, 0.05, 0)}
        ${slider("faCost", tx.fa, 0, 3, 0.05, 0)}
        <button data-opt>${esc(tx.opt)}</button>
        <p class="small"><b>${esc(tx.cost)}</b><br><span data-cost></span></p>
      </div>
      <div><svg data-dist viewBox="0 0 420 170" class="sdt"></svg>
        <div class="sdt-row"><p class="small" data-rates></p><figure><svg data-roc viewBox="0 0 130 130" class="sdt"></svg><figcaption>${esc(tx.roc)}</figcaption></figure></div>
      </div>
    </div>
    <div class="sim-try"><b>${L ? "Poskusi" : "Try this"}</b><ul>${tx.tryThis.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`;
  const LOG = { base: 1, missCost: 1, faCost: 1 }; // these sliders move on a log10 scale
  const outFmt = (k, v) => (k === "base" ? fmtP(v) : LOG[k] ? num(v, lang) : L ? String(v).replace(".", ",") : String(v));
  const set = (k, v) => { p[k] = v; el.querySelector(`[data-p="${k}"]`).value = LOG[k] ? Math.log10(v) : v; el.querySelector(`[data-o="${k}"]`).textContent = outFmt(k, v); };
  const draw = () => {
    const r = sdtCalc(p);
    const lo = -3.5, hi = Math.max(4, p.d + 3.5), X = (z) => 10 + ((z - lo) / (hi - lo)) * 400, Y = (y) => 150 - y * 330;
    const curve = (m, from = lo, to = hi, close = false) => {
      const pts = Array.from({ length: 121 }, (_, i) => from + ((to - from) * i) / 120).map((z) => `${X(z).toFixed(1)},${Y(phi(z - m)).toFixed(1)}`);
      return close ? `M${X(from).toFixed(1)},150L${pts.join("L")}L${X(to).toFixed(1)},150Z` : `M${pts.join("L")}`;
    };
    const cc = Math.min(hi, Math.max(lo, p.c));
    el.querySelector("[data-dist]").innerHTML = `
      <path d="${curve(0, cc, hi, true)}" class="fa"/><path d="${curve(p.d, cc, hi, true)}" class="hit"/>
      <path d="${curve(0)}" class="noise"/><path d="${curve(p.d)}" class="sig"/>
      <line x1="10" y1="150" x2="410" y2="150" class="ax"/>
      <line x1="${X(cc)}" y1="8" x2="${X(cc)}" y2="155" class="crit"/>
      <line x1="${X(Math.min(hi, Math.max(lo, r.cOpt)))}" y1="8" x2="${X(Math.min(hi, Math.max(lo, r.cOpt)))}" y2="155" class="copt"/>
      <text x="${X(Math.min(hi, Math.max(lo, r.cOpt))) + 3}" y="44" font-size="8" style="fill:#3c8a4f">${tx.optLbl}</text>
      <text x="${X(0)}" y="${Y(phi(0)) - 4}" font-size="10" text-anchor="middle">${tx.noise}</text>
      <text x="${X(p.d)}" y="${Y(phi(0)) - 4 - (p.d < 0.6 ? 11 : 0)}" font-size="10" text-anchor="middle">${tx.signal}</text>
      <text x="${X(cc) + 4}" y="164" font-size="9">${L ? "da →" : "yes →"}</text><text x="${X(cc) - 4}" y="164" font-size="9" text-anchor="end">${L ? "← ne" : "← no"}</text>`;
    const RX = (f) => 10 + f * 110, RY = (h) => 120 - h * 110;
    const roc = Array.from({ length: 81 }, (_, i) => -4 + (i * (p.d + 8)) / 80).reverse().map((c, i) => `${i ? "L" : "M"}${RX(1 - Phi(c)).toFixed(1)},${RY(1 - Phi(c - p.d)).toFixed(1)}`).join("");
    el.querySelector("[data-roc]").innerHTML = `<rect x="10" y="10" width="110" height="110" class="frame"/><line x1="10" y1="120" x2="120" y2="10" class="ax" stroke-dasharray="3 3"/>
      <path d="${roc}" class="sig" fill="none"/><circle cx="${RX(r.fa)}" cy="${RY(r.hit)}" r="4" class="pt"/>`;
    el.querySelector("[data-rates]").innerHTML = tx.rates({ h: fmtP(r.hit), f: fmtP(r.fa), ...Object.fromEntries(Object.entries(r.counts).map(([k, v]) => [k, num(v, lang)])), N: num(r.N, lang), ppv: fmtP(r.ppv) });
    el.querySelector("[data-cost]").textContent = `${tx.now}: ${num(r.cost, lang, 1)} · ${tx.best}: ${num(r.costOpt, lang, 1)}`;
  };
  el.querySelectorAll("input[data-p]").forEach((i) => (i.oninput = () => {
    const k = i.dataset.p, v = Number(i.value);
    set(k, LOG[k] ? (k === "base" ? Number(Math.pow(10, v).toPrecision(2)) : Math.round(Math.pow(10, v))) : v); draw();
  }));
  const mark = (k) => el.querySelectorAll("[data-pre]").forEach((b) => b.classList.toggle("on", b.dataset.pre === k));
  el.querySelectorAll("[data-pre]").forEach((b) => (b.onclick = () => { Object.entries(SDT_PRESETS[b.dataset.pre]).forEach(([k, v]) => set(k, v)); mark(b.dataset.pre); draw(); }));
  mark("screening");
  el.querySelector("[data-opt]").onclick = () => { const r = sdtCalc(p); set("c", Math.round(Math.min(6, Math.max(-2, r.cOpt)) * 100) / 100); draw(); };
  Object.keys(p).forEach((k) => set(k, p[k]));
  draw();
}

// ---------- Prisoner's dilemma: play by hand, round-robin tournament, ecological evolution ----------
// Moves: true = cooperate, false = defect. A strategy sees (my history, their history, rng) and returns a move.
export const PD_STRATS = {
  allc: { f: () => true },
  alld: { f: () => false },
  tft: { f: (m, t) => (t.length ? t[t.length - 1] : true) },
  grim: { f: (m, t) => !t.includes(false) },
  tf2t: { f: (m, t) => !(t.length >= 2 && !t[t.length - 1] && !t[t.length - 2]) },
  gtft: { f: (m, t, r) => (t.length && !t[t.length - 1] ? r() < 1 / 3 : true) }, // forgives a third of defections
  pavlov: { f: (m, t) => (m.length ? (m[m.length - 1] === t[t.length - 1]) : true) }, // win-stay, lose-shift
  stft: { f: (m, t) => (t.length ? t[t.length - 1] : false) }, // suspicious tit for tat: opens with D
  rand: { f: (m, t, r) => r() < 0.5 },
};
export const PD_PAY = { T: 5, R: 3, P: 1, S: 0 };
export const rng = (seed) => () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const pay = (a, b, P) => (a ? (b ? [P.R, P.R] : [P.S, P.T]) : b ? [P.T, P.S] : [P.P, P.P]);
export function playMatch(a, b, rounds, noise, r, P = PD_PAY) {
  const ma = [], mb = []; let sa = 0, sb = 0;
  for (let i = 0; i < rounds; i++) {
    let x = PD_STRATS[a].f(ma, mb, r), y = PD_STRATS[b].f(mb, ma, r);
    if (noise && r() < noise) x = !x; if (noise && r() < noise) y = !y; // trembling hand
    const [pa, pb] = pay(x, y, P); sa += pa; sb += pb; ma.push(x); mb.push(y);
  }
  return [sa / rounds, sb / rounds, ma, mb];
}
// average score per round of every strategy against every other (self-play included, as in Axelrod's tournament)
export function scoreMatrix(list, rounds, noise, seed = 1, reps = 5, P = PD_PAY) {
  const r = rng(seed), M = {};
  list.forEach((a) => (M[a] = {}));
  list.forEach((a, i) => list.slice(i).forEach((b) => {
    let sa = 0, sb = 0;
    for (let k = 0; k < reps; k++) { const [x, y] = playMatch(a, b, rounds, noise, r, P); sa += x; sb += y; }
    M[a][b] = sa / reps; M[b][a] = a === b ? sa / reps : sb / reps;
  }));
  return M;
}
export function tournament(list, rounds, noise, seed, P) {
  const M = scoreMatrix(list, rounds, noise, seed, 5, P);
  return { M, ranking: list.map((a) => ({ s: a, avg: list.reduce((t, b) => t + M[a][b], 0) / list.length })).sort((x, y) => y.avg - x.avg) };
}
// ecological (replicator) dynamics: shares grow in proportion to their average payoff against the current population
export function ecology(list, M, gens = 150) {
  let x = Object.fromEntries(list.map((a) => [a, 1 / list.length])); const hist = [x];
  for (let g = 0; g < gens; g++) {
    const f = Object.fromEntries(list.map((a) => [a, list.reduce((t, b) => t + x[b] * M[a][b], 0)]));
    const mean = list.reduce((t, a) => t + x[a] * f[a], 0);
    x = Object.fromEntries(list.map((a) => [a, (x[a] * f[a]) / mean])); hist.push(x);
  }
  return hist;
}
const PD_T = {
  en: {
    title: "The prisoner's dilemma: play, tournament, evolution", modes: { play: "Play", tour: "Tournament", evo: "Evolution" },
    names: { allc: "Always cooperate", alld: "Always defect", tft: "Tit for Tat", grim: "Grim trigger", tf2t: "Tit for Two Tats", gtft: "Generous Tit for Tat", pavlov: "Pavlov (win-stay, lose-shift)", stft: "Suspicious Tit for Tat", rand: "Random" },
    desc: { allc: "Always cooperates.", alld: "Always defects.", tft: "Cooperates first, then copies your last move.", grim: "Cooperates until you defect once, then defects forever.", tf2t: "Defects only after two defections in a row.", gtft: "Like Tit for Tat, but forgives a third of defections.", pavlov: "Repeats its move if both did the same last round, switches otherwise.", stft: "Like Tit for Tat, but opens by defecting.", rand: "Flips a coin." },
    matrix: "Points per round (you, them)", coop: "Cooperate", defect: "Defect", you: "You", them: "Opponent", mystery: "Mystery opponent", round: "Round", of: "of", total: "Total",
    reveal: (n, a, b) => `Your opponent was <b>${n}</b>. You scored <b>${a}</b>, they scored <b>${b}</b>. Mutual cooperation every round would have given each of you 30.`,
    again: "New game", players: "Players", rounds: "Rounds per match", noise: "Noise (chance a move is flipped by mistake)", run: "Run",
    presets: { axelrod: "All, no noise", noisy: "All, 5 % noise", small: "Small field" }, rank: "Average points per round", gens: "Generation", share: "Share of population",
    tryThis: ["Play a few games against the mystery opponent and try to work out who it is.", "Small field: Always defect wins the tournament, but in the Evolution tab Tit for Tat takes over once there is no one left to exploit.", "Add 5 % noise: one mistake sends two Tit for Tat players into a long feud, and forgiving strategies come out ahead.", "Tit for Tat never scores more than its opponent in a single match, yet it does well overall."],
  },
  sl: {
    title: "Zapornikova dilema: igra, turnir, evolucija", modes: { play: "Igraj", tour: "Turnir", evo: "Evolucija" },
    names: { allc: "Vedno sodeluj", alld: "Vedno izdaj", tft: "Milo za drago", grim: "Neizprosni", tf2t: "Milo za dvakrat drago", gtft: "Velikodušni milo za drago", pavlov: "Pavlov (zmaga ostani, poraz zamenjaj)", stft: "Nezaupljivi milo za drago", rand: "Naključni" },
    desc: { allc: "Vedno sodeluje.", alld: "Vedno izda.", tft: "Najprej sodeluje, nato ponovi tvojo zadnjo potezo.", grim: "Sodeluje, dokler enkrat ne izdaš, nato izdaja za vedno.", tf2t: "Izda šele po dveh zaporednih izdajah.", gtft: "Kot milo za drago, a odpusti tretjino izdaj.", pavlov: "Ponovi potezo, če sta prejšnji krog oba igrala enako, sicer zamenja.", stft: "Kot milo za drago, a začne z izdajo.", rand: "Vrže kovanec." },
    matrix: "Točke na krog (ti, nasprotnik)", coop: "Sodeluj", defect: "Izdaj", you: "Ti", them: "Nasprotnik", mystery: "Skrivnostni nasprotnik", round: "Krog", of: "od", total: "Skupaj",
    reveal: (n, a, b) => `Tvoj nasprotnik je bil <b>${n}</b>. Tvoje točke: <b>${a}</b>, nasprotnikove: <b>${b}</b>. Ob sodelovanju v vsakem krogu bi imela oba po 30.`,
    again: "Nova igra", players: "Igralci", rounds: "Krogov na tekmo", noise: "Šum (verjetnost, da se poteza po pomoti obrne)", run: "Poženi",
    presets: { axelrod: "Vsi, brez šuma", noisy: "Vsi, 5 % šuma", small: "Majhno polje" }, rank: "Povprečne točke na krog", gens: "Generacija", share: "Delež populacije",
    tryThis: ["Odigraj nekaj iger s skrivnostnim nasprotnikom in ugani, kdo je.", "Majhno polje: turnir zmaga »vedno izdaj«, v zavihku Evolucija pa prevlada »milo za drago«, ko ni več nikogar za izkoriščanje.", "Dodaj 5 % šuma: ena napaka zaplete dva igralca »milo za drago« v dolgo maščevanje, odpuščajoče strategije pa pridejo v ospredje.", "»Milo za drago« v nobeni posamezni tekmi ne dobi več točk od nasprotnika, skupno pa se odreže dobro."],
  },
};
const PD_COL = { allc: "#3c8a4f", alld: "#8c2f2f", tft: "#c0632d", grim: "#6b4a8a", tf2t: "#d9a441", gtft: "#2f6f8f", pavlov: "#4fa3a5", stft: "#9a7b5f", rand: "#8c8680" };
function mountDilemma(el, lang) {
  const tx = PD_T[lang] || PD_T.en, L = lang === "sl", all = Object.keys(PD_STRATS);
  const PRE = { axelrod: [all, 0], noisy: [all, 0.05], small: [["allc", "alld", "tft", "rand"], 0] };
  let mode = "play", sel = new Set(all), noise = 0, rounds = 200, res = null;
  let opp = "mystery", game = null;
  const fmt = (x, d = 2) => (L ? x.toFixed(d).replace(".", ",") : x.toFixed(d));
  const newGame = () => { const pick = opp === "mystery" ? all[Math.floor(Math.random() * all.length)] : opp; game = { s: pick, me: [], them: [], a: 0, b: 0, r: Math.random }; };
  newGame();
  el.classList.add("simw", "toolw");
  const move = (c) => {
    const y = PD_STRATS[game.s].f(game.them, game.me, game.r); const [pa, pb] = pay(c, y, PD_PAY);
    game.me.push(c); game.them.push(y); game.a += pa; game.b += pb; draw();
  };
  const run = () => { const list = all.filter((s) => sel.has(s)); if (list.length < 2) return; const t = tournament(list, rounds, noise, 7); res = { list, ...t, hist: ecology(list, t.M, 150) }; };
  const icon = (c) => (c ? "🤝" : "🗡️");
  const draw = () => {
    const head = `<div class="sim-head"><b>${esc(tx.title)}</b><span class="sim-btns">${Object.keys(tx.modes).map((m) => `<button class="small ${mode === m ? "on" : "ghost"}" data-m="${m}">${tx.modes[m]}</button>`).join("")}</span></div>`;
    let body = "";
    if (mode === "play") {
      const done = game.me.length >= 10;
      body = `<div class="pd-play"><div><label class="small">${tx.them}: <select data-opp><option value="mystery">${tx.mystery}</option>${all.map((s) => `<option value="${s}" ${opp === s ? "selected" : ""}>${esc(tx.names[s])}</option>`).join("")}</select></label>
        <table class="pd-matrix"><caption class="small muted">${tx.matrix}</caption><tr><th></th><th>${tx.them}: ${icon(true)}</th><th>${tx.them}: ${icon(false)}</th></tr>
        <tr><th>${tx.you}: ${icon(true)}</th><td>3, 3</td><td>0, 5</td></tr><tr><th>${tx.you}: ${icon(false)}</th><td>5, 0</td><td>1, 1</td></tr></table></div>
        <div><p>${tx.round} <b>${Math.min(game.me.length + 1, 10)}</b> ${tx.of} 10 · ${tx.you} <b>${game.a}</b> · ${tx.them} <b>${game.b}</b></p>
        <div class="pd-hist"><div><span>${tx.you}</span>${game.me.map(icon).join("")}</div><div><span>${tx.them}</span>${game.them.map(icon).join("")}</div></div>
        <div class="actions">${done ? `<button data-again>${tx.again}</button>` : `<button class="primary" data-c="1">🤝 ${tx.coop}</button><button data-c="0">🗡️ ${tx.defect}</button>`}</div>
        ${done ? `<p>${tx.reveal(esc(tx.names[game.s]), game.a, game.b)}</p><p class="muted small">${esc(tx.desc[game.s])}</p>` : ""}</div></div>`;
    } else {
      if (!res) run();
      const controls = `<div class="sim-controls"><div class="small"><b>${tx.players}</b></div>
        ${all.map((s) => `<label class="chk-l small" title="${esc(tx.desc[s])}"><input type="checkbox" data-s="${s}" ${sel.has(s) ? "checked" : ""}><i class="sw" style="background:${PD_COL[s]}"></i>${esc(tx.names[s])}</label>`).join("")}
        ${slider("noise", tx.noise, 0, 0.2, 0.01, noise)}${slider("rounds", tx.rounds, 10, 400, 10, rounds)}
        <div class="sim-btns">${Object.keys(PRE).map((k) => `<button class="small ghost" data-pre="${k}">${tx.presets[k]}</button>`).join("")}</div></div>`;
      let out;
      if (mode === "tour") {
        const max = res.ranking[0].avg;
        out = `<p class="small"><b>${tx.rank}</b></p>${res.ranking.map((x, i) => `<div class="mh-row pd-row"><span>${i + 1}. ${esc(tx.names[x.s])}</span><span class="mh-bar"><i style="width:${(100 * x.avg) / Math.max(max, 3)}%;background:${PD_COL[x.s]}"></i></span><span>${fmt(x.avg)}</span></div>`).join("")}`;
      } else {
        const G = res.hist.length - 1, X = (g) => 30 + (g / G) * 370, Y = (v) => 170 - v * 160;
        const lines = res.list.map((s) => `<path d="${res.hist.map((h, g) => `${g ? "L" : "M"}${X(g).toFixed(1)},${Y(h[s]).toFixed(1)}`).join("")}" fill="none" stroke="${PD_COL[s]}" stroke-width="2"/>`).join("");
        const last = res.hist[G];
        out = `<svg viewBox="0 0 410 195" class="pd-evo"><line x1="30" y1="170" x2="400" y2="170" class="ax"/><line x1="30" y1="10" x2="30" y2="170" class="ax"/>
          <text x="26" y="14" font-size="8" text-anchor="end">100 %</text><text x="26" y="172" font-size="8" text-anchor="end">0</text><text x="400" y="184" font-size="8" text-anchor="end">${tx.gens} ${G}</text>${lines}</svg>
          <p class="small">${res.list.filter((s) => last[s] > 0.005).sort((a, b) => last[b] - last[a]).map((s) => `<span class="nw"><i class="sw" style="background:${PD_COL[s]}"></i>${esc(tx.names[s])} <b>${Math.round(last[s] * 100)}&nbsp;%</b></span>`).join(" · ")}</p>`;
      }
      body = `<div class="sim-body">${controls}<div>${out}</div></div>`;
    }
    el.innerHTML = head + body + `<div class="sim-try"><b>${L ? "Poskusi" : "Try this"}</b><ul>${tx.tryThis.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`;
    el.querySelectorAll("[data-m]").forEach((b) => (b.onclick = () => { mode = b.dataset.m; draw(); }));
    el.querySelectorAll("[data-c]").forEach((b) => (b.onclick = () => move(b.dataset.c === "1")));
    const ag = el.querySelector("[data-again]"); if (ag) ag.onclick = () => { newGame(); draw(); };
    const so = el.querySelector("[data-opp]"); if (so) so.onchange = () => { opp = so.value; newGame(); draw(); };
    el.querySelectorAll("[data-s]").forEach((c) => (c.onchange = () => { c.checked ? sel.add(c.dataset.s) : sel.delete(c.dataset.s); run(); draw(); }));
    el.querySelectorAll("input[data-p]").forEach((i) => (i.onchange = () => { if (i.dataset.p === "noise") noise = Number(i.value); else rounds = Number(i.value); run(); draw(); }));
    el.querySelectorAll("input[data-p]").forEach((i) => (i.oninput = () => (el.querySelector(`[data-o="${i.dataset.p}"]`).textContent = L ? i.value.replace(".", ",") : i.value)));
    el.querySelectorAll("[data-pre]").forEach((b) => (b.onclick = () => { const [l, n] = PRE[b.dataset.pre]; sel = new Set(l); noise = n; run(); draw(); }));
  };
  draw();
}

// ---------- Regression to the mean: the same people measured twice ----------
const gauss = (r) => { let u = 0; while (!u) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r()); };
const mean = (a) => a.reduce((s, x) => s + x, 0) / (a.length || 1);
// test score = ability + luck; r is the test–retest correlation (the share of variance that is ability)
export function regressionSample(r, n = 500, seed = 11) {
  const R = rng(seed), a = Math.sqrt(r), e = Math.sqrt(1 - r);
  return Array.from({ length: n }, () => { const t = gauss(R); return [100 + 15 * (a * t + e * gauss(R)), 100 + 15 * (a * t + e * gauss(R))]; });
}
export function regressionGroup(pts, group, pill = 0) {
  const s = [...pts].sort((p, q) => p[0] - q[0]), k = Math.round(pts.length * 0.1);
  const g = group === "top" ? s.slice(-k) : s.slice(0, k);
  return { g, m1: mean(g.map((p) => p[0])), m2: mean(g.map((p) => p[1])) + pill };
}
const REG_T = {
  en: {
    title: "Regression to the mean: measure the same people twice", r: "Test–retest correlation (how much of the score is skill rather than luck)",
    top: "Select the top 10 % on test 1", bottom: "Select the bottom 10 % on test 1", pill: "Give the selected group a useless pill", fresh: "New sample",
    t1: "Test 1", t2: "Test 2", diag: "no change", line: "expected retest",
    story: (g, a, b, r) => `The ${g} averaged <b>${a}</b> on test 1 and <b>${b}</b> on test 2, with nothing done to them. The expected retest score is 100 + ${r} × (${a} − 100).`,
    pillStory: (g, a, b, r) => `The ${g} averaged <b>${a}</b> on test 1. They then took a useless pill and averaged <b>${b}</b> on test 2. It looks as if the pill worked, but the same people score exactly this without it: the expected retest score is 100 + ${r} × (${a} − 100).`,
    topG: "top 10 %", bottomG: "bottom 10 %",
    tryThis: ["Select the top 10 %: they do worse on test 2, without any \"jinx\".", "Select the bottom 10 % and give them the pill: an apparent cure.", "Set the correlation to 1 (pure skill): regression disappears. Set it to 0 (pure luck): the group falls all the way back to 100.", "Kahneman's flight instructors praised good landings and criticised bad ones, then saw the opposite happen next time. Which group are they looking at?"],
  },
  sl: {
    title: "Regresija k povprečju: iste ljudi izmeri dvakrat", r: "Korelacija med testoma (koliko rezultata je znanje in koliko sreča)",
    top: "Izberi zgornjih 10 % na 1. testu", bottom: "Izberi spodnjih 10 % na 1. testu", pill: "Izbrani skupini daj neučinkovito tableto", fresh: "Nov vzorec",
    t1: "1. test", t2: "2. test", diag: "brez spremembe", line: "pričakovani 2. test",
    story: (g, a, b, r) => `Skupina ${g} je imela na 1. testu povprečje <b>${a}</b>, na 2. testu pa <b>${b}</b>, ne da bi z njimi kaj naredili. Pričakovani rezultat ponovitve je 100 + ${r} × (${a} − 100).`,
    pillStory: (g, a, b, r) => `Skupina ${g} je imela na 1. testu povprečje <b>${a}</b>. Nato so vzeli neučinkovito tableto in na 2. testu dosegli <b>${b}</b>. Videti je, da tableta deluje, a natanko toliko isti ljudje dosežejo tudi brez nje: pričakovani rezultat ponovitve je 100 + ${r} × (${a} − 100).`,
    topG: "zgornjih 10 %", bottomG: "spodnjih 10 %",
    tryThis: ["Izberi zgornjih 10 %: na 2. testu se odrežejo slabše, brez kakršnega koli »prekletstva«.", "Izberi spodnjih 10 % in jim daj tableto: navidezno ozdravljenje.", "Korelacijo nastavi na 1 (čisto znanje): regresija izgine. Nastavi jo na 0 (čista sreča): skupina pade vse do 100.", "Kahnemanovi učitelji letenja so hvalili dobre pristanke in grajali slabe, nato pa videli, da je naslednjič obratno. Katero skupino gledajo?"],
  },
};
function mountRegression(el, lang) {
  const tx = REG_T[lang] || REG_T.en, L = lang === "sl";
  let r = 0.5, group = "top", pill = false, seed = 11, pts = regressionSample(r, 500, seed);
  el.classList.add("simw", "toolw");
  el.innerHTML = `
    <div class="sim-head"><b>${esc(tx.title)}</b><span class="sim-btns"><button class="small ghost" data-fresh>${esc(tx.fresh)}</button></span></div>
    <div class="sim-body">
      <div class="sim-controls">
        ${slider("r", tx.r, 0, 1, 0.05, r)}
        <label class="chk-l small"><input type="radio" name="rg" value="top" checked> ${esc(tx.top)}</label>
        <label class="chk-l small"><input type="radio" name="rg" value="bottom"> ${esc(tx.bottom)}</label>
        <label class="chk-l small"><input type="checkbox" data-pill> ${esc(tx.pill)}</label>
      </div>
      <div><svg data-sc viewBox="0 0 300 300" class="reg-sc"></svg><p class="small" data-story></p></div>
    </div>
    <div class="sim-try"><b>${L ? "Poskusi" : "Try this"}</b><ul>${tx.tryThis.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`;
  const draw = () => {
    const { g, m1, m2 } = regressionGroup(pts, group), inG = new Set(g);
    const S = (v) => 30 + ((Math.max(40, Math.min(160, v)) - 40) / 120) * 260, Yv = (v) => 270 - ((Math.max(40, Math.min(160, v)) - 40) / 120) * 260;
    const ticks = [60, 80, 100, 120, 140].map((v) => `<line x1="${S(v)}" y1="270" x2="${S(v)}" y2="274" class="ax"/><text x="${S(v)}" y="284" font-size="8" text-anchor="middle">${v}</text><line x1="26" y1="${Yv(v)}" x2="30" y2="${Yv(v)}" class="ax"/><text x="24" y="${Yv(v) + 3}" font-size="8" text-anchor="end">${v}</text>`).join("");
    el.querySelector("[data-sc]").innerHTML = `<rect x="30" y="10" width="260" height="260" class="frame"/>${ticks}
      ${pts.filter((p) => !inG.has(p)).map((p) => `<circle cx="${S(p[0]).toFixed(1)}" cy="${Yv(p[1]).toFixed(1)}" r="1.6" class="dot"/>`).join("")}
      ${g.map((p) => `<circle cx="${S(p[0]).toFixed(1)}" cy="${Yv(p[1]).toFixed(1)}" r="2.2" class="dot sel"/>`).join("")}
      <line x1="${S(40)}" y1="${Yv(40)}" x2="${S(160)}" y2="${Yv(160)}" class="ax" stroke-dasharray="3 3"/>
      <line x1="${S(40)}" y1="${Yv(100 + r * -60)}" x2="${S(160)}" y2="${Yv(100 + r * 60)}" class="curve"/>
      <line x1="${S(m1)}" y1="${Yv(m1)}" x2="${S(m1)}" y2="${Yv(m2)}" class="arrow"/><circle cx="${S(m1)}" cy="${Yv(m1)}" r="4" class="m1"/><circle cx="${S(m1)}" cy="${Yv(m2)}" r="4" class="m2"/>
      <text x="160" y="298" font-size="9" text-anchor="middle">${tx.t1}</text><text x="8" y="140" font-size="9" text-anchor="middle" transform="rotate(-90 8 140)">${tx.t2}</text>
      <text x="${S(150)}" y="${Yv(150) - 4}" font-size="8" text-anchor="end" class="muted">${tx.diag}</text><text x="${S(155)}" y="${Yv(100 + r * 55) + 12}" font-size="8" text-anchor="end" style="fill:#c0632d">${tx.line}</text>`;
    const f = (x) => num(x, lang, 1), rs = L ? String(r).replace(".", ",") : String(r);
    el.querySelector("[data-story]").innerHTML = (pill ? tx.pillStory : tx.story)(group === "top" ? tx.topG : tx.bottomG, f(m1), f(m2), rs);
  };
  el.querySelector('[data-p="r"]').oninput = (e) => { r = Number(e.target.value); el.querySelector('[data-o="r"]').textContent = L ? String(r).replace(".", ",") : r; pts = regressionSample(r, 500, seed); draw(); };
  el.querySelectorAll('input[name="rg"]').forEach((i) => (i.onchange = () => { group = i.value; draw(); }));
  el.querySelector("[data-pill]").onchange = (e) => { pill = e.target.checked; draw(); };
  el.querySelector("[data-fresh]").onclick = () => { seed = Math.floor(Math.random() * 1e6); pts = regressionSample(r, 500, seed); draw(); };
  draw();
}

// ---------- Confounding: a third variable Z drives both X and Y ----------
// Z ~ N(0,1); X = γZ + √(1−γ²)·e; Y = βX + δZ + e. The naive slope of Y on X is β + γδ; adjusting for Z or randomising X recovers β.
export function confoundSample({ beta, gamma, delta }, n = 400, seed = 5, randomise = false) {
  const R = rng(seed);
  return Array.from({ length: n }, () => {
    const z = gauss(R), x = randomise ? gauss(R) : gamma * z + Math.sqrt(1 - gamma * gamma) * gauss(R);
    return [x, beta * x + delta * z + 0.6 * gauss(R), z];
  });
}
export function slopes(d) {
  const mx = mean(d.map((p) => p[0])), my = mean(d.map((p) => p[1])), mz = mean(d.map((p) => p[2]));
  let sxx = 0, sxy = 0, sxz = 0, szz = 0, szy = 0, syy = 0;
  d.forEach(([x, y, z]) => { x -= mx; y -= my; z -= mz; sxx += x * x; sxy += x * y; sxz += x * z; szz += z * z; szy += z * y; syy += y * y; });
  return { naive: sxy / sxx, adjusted: (sxy * szz - sxz * szy) / (sxx * szz - sxz * sxz), r: sxy / Math.sqrt(sxx * syy) };
}
export const CONF_PRESETS = {
  icecream: { beta: 0, gamma: 0.8, delta: 0.8 },
  both: { beta: 0.3, gamma: 0.6, delta: 0.5 },
  masked: { beta: 0.4, gamma: 0.7, delta: -0.6 },
};
const CONF_T = {
  en: {
    title: "Confounding: when a third variable makes the link", presets: { icecream: "Ice cream and drowning", both: "Real effect + confounder", masked: "Hidden benefit" },
    vars: { icecream: ["ice-cream sales", "drownings", "temperature"], both: ["exercise", "health", "income"], masked: ["treatment", "recovery", "severity of illness"] },
    beta: "True effect of X on Y (β)", gamma: "Effect of Z on X (γ)", delta: "Effect of Z on Y (δ)", fresh: "New sample", rand: "Run a randomised experiment instead",
    obs: "Observational data", exp: "Randomised experiment (X assigned by coin flip)", colour: "colour = Z (low · middle · high)",
    naive: "Naive slope (Y on X)", adj: "Controlling for Z", rnd: "Randomised experiment", truth: "True effect", corr: "correlation",
    tryThis: ["Ice cream and drowning: a strong correlation with no causal effect at all. Look within one colour: the link is gone.", "Hidden benefit: doctors give the treatment to the sickest patients, so in the raw data it looks useless. Controlling for severity reveals the benefit.", "Tick the randomised experiment: the coin flip cuts the arrow from Z to X, and the naive slope becomes the true effect.", "Set γ or δ to 0: with no path through Z, correlation is causation (in this model)."],
  },
  sl: {
    title: "Motilna spremenljivka: ko povezavo ustvari tretja", presets: { icecream: "Sladoled in utopitve", both: "Pravi učinek + motilec", masked: "Skrita korist" },
    vars: { icecream: ["prodaja sladoleda", "utopitve", "temperatura"], both: ["telovadba", "zdravje", "dohodek"], masked: ["zdravljenje", "okrevanje", "resnost bolezni"] },
    beta: "Pravi učinek X na Y (β)", gamma: "Učinek Z na X (γ)", delta: "Učinek Z na Y (δ)", fresh: "Nov vzorec", rand: "Namesto tega izvedi randomiziran poskus",
    obs: "Opazovalni podatki", exp: "Randomiziran poskus (X dodeljen z metom kovanca)", colour: "barva = Z (nizek · srednji · visok)",
    naive: "Naivni naklon (Y na X)", adj: "Ob nadzoru Z", rnd: "Randomiziran poskus", truth: "Pravi učinek", corr: "korelacija",
    tryThis: ["Sladoled in utopitve: močna korelacija brez kakršnega koli vzročnega učinka. Poglej znotraj ene barve: povezave ni.", "Skrita korist: zdravniki zdravijo najbolj bolne, zato je zdravljenje v surovih podatkih videti neuporabno. Nadzor resnosti bolezni korist razkrije.", "Označi randomiziran poskus: met kovanca preseka puščico od Z do X in naivni naklon postane pravi učinek.", "γ ali δ nastavi na 0: brez poti prek Z je korelacija vzročnost (v tem modelu)."],
  },
};
function mountConfounder(el, lang) {
  const tx = CONF_T[lang] || CONF_T.en, L = lang === "sl";
  let pre = "icecream", p = { ...CONF_PRESETS.icecream }, seed = 5, randomise = false;
  el.classList.add("simw", "toolw");
  el.innerHTML = `
    <div class="sim-head"><b>${esc(tx.title)}</b><span class="sim-btns">${Object.keys(CONF_PRESETS).map((k) => `<button class="small" data-pre="${k}">${esc(tx.presets[k])}</button>`).join("")}<button class="small ghost" data-fresh>${esc(tx.fresh)}</button></span></div>
    <div class="sim-body">
      <div class="sim-controls">
        <svg viewBox="0 0 220 100" class="dag" data-dag></svg>
        ${slider("beta", tx.beta, -1, 1, 0.05, p.beta)}${slider("gamma", tx.gamma, 0, 0.95, 0.05, p.gamma)}${slider("delta", tx.delta, -1, 1, 0.05, p.delta)}
        <label class="chk-l small"><input type="checkbox" data-rand> ${esc(tx.rand)}</label>
      </div>
      <div><p class="small"><b data-mode></b> · <span class="muted">${tx.colour}</span> <i class="sw" style="background:#2f6f8f"></i><i class="sw" style="background:#d9a441"></i><i class="sw" style="background:#c0632d"></i></p><svg data-sc viewBox="0 0 300 260" class="reg-sc"></svg><table class="risk-tab" data-tab></table></div>
    </div>
    <div class="sim-try"><b>${L ? "Poskusi" : "Try this"}</b><ul>${tx.tryThis.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`;
  const f = (x) => num(x, lang, 2);
  const draw = () => {
    const v = tx.vars[pre], d = confoundSample(p, 400, seed, randomise), s = slopes(d), sr = slopes(confoundSample(p, 400, seed + 1, true));
    el.querySelectorAll("[data-pre]").forEach((b) => b.classList.toggle("on", b.dataset.pre === pre));
    const arrow = (x1, y1, x2, y2, w, lbl, cut, dx = 0, dy = -4) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="dag-a${cut ? " cut" : ""}" stroke-width="${0.8 + 3 * Math.abs(w)}" marker-end="url(#ah)"/><text x="${(x1 + x2) / 2 + dx}" y="${(y1 + y2) / 2 + dy}" font-size="8" text-anchor="middle">${lbl} ${f(w)}</text>`;
    el.querySelector("[data-dag]").innerHTML = `<defs><marker id="ah" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="4" markerHeight="4" orient="auto"><path d="M0,0L6,3L0,6z" fill="currentColor"/></marker></defs>
      <text x="110" y="11" font-size="9" text-anchor="middle"><tspan font-weight="700">Z</tspan> ${esc(v[2])}</text>
      <text x="4" y="96" font-size="9" text-anchor="start"><tspan font-weight="700">X</tspan> ${esc(v[0])}</text><text x="216" y="96" font-size="9" text-anchor="end"><tspan font-weight="700">Y</tspan> ${esc(v[1])}</text>
      ${arrow(100, 17, 30, 72, randomise ? 0 : p.gamma, "γ", randomise, -22, 0)}${arrow(120, 17, 190, 72, p.delta, "δ", false, 24, 0)}${arrow(36, 82, 184, 82, p.beta, "β", false, 0, -4)}`;
    el.querySelector("[data-mode]").textContent = randomise ? tx.exp : tx.obs;
    const S = (x) => 30 + ((Math.max(-3, Math.min(3, x)) + 3) / 6) * 260, Y = (y) => 230 - ((Math.max(-3.5, Math.min(3.5, y)) + 3.5) / 7) * 220;
    const col = (z) => (z < -0.43 ? "#2f6f8f" : z > 0.43 ? "#c0632d" : "#d9a441");
    const my = mean(d.map((q) => q[1])), mx = mean(d.map((q) => q[0]));
    el.querySelector("[data-sc]").innerHTML = `<rect x="30" y="10" width="260" height="220" class="frame"/>
      ${d.map((q) => `<circle cx="${S(q[0]).toFixed(1)}" cy="${Y(q[1]).toFixed(1)}" r="1.8" fill="${col(q[2])}" opacity=".75"/>`).join("")}
      <line x1="${S(-3)}" y1="${Y(my + s.naive * (-3 - mx))}" x2="${S(3)}" y2="${Y(my + s.naive * (3 - mx))}" class="curve" style="stroke:var(--ink)"/>
      <text x="160" y="248" font-size="9" text-anchor="middle">X: ${esc(v[0])}</text><text x="12" y="120" font-size="9" text-anchor="middle" transform="rotate(-90 12 120)">Y: ${esc(v[1])}</text>`;
    el.querySelector("[data-tab]").innerHTML = `<tr><th>${tx.naive} <small class="muted">(${tx.corr} ${f(s.r)})</small></th><td><b>${f(s.naive)}</b></td></tr>
      <tr><th>${tx.adj}</th><td><b>${f(s.adjusted)}</b></td></tr><tr><th>${tx.rnd}</th><td><b>${f(sr.naive)}</b></td></tr><tr><th>${tx.truth} β</th><td class="win"><b>${f(p.beta)}</b></td></tr>`;
  };
  const set = (k, val) => { p[k] = val; el.querySelector(`[data-p="${k}"]`).value = val; el.querySelector(`[data-o="${k}"]`).textContent = f(val); };
  el.querySelectorAll("input[data-p]").forEach((i) => (i.oninput = () => { set(i.dataset.p, Number(i.value)); draw(); }));
  el.querySelectorAll("[data-pre]").forEach((b) => (b.onclick = () => { pre = b.dataset.pre; Object.entries(CONF_PRESETS[pre]).forEach(([k, val]) => set(k, val)); draw(); }));
  el.querySelector("[data-rand]").onchange = (e) => { randomise = e.target.checked; draw(); };
  el.querySelector("[data-fresh]").onclick = () => { seed = Math.floor(Math.random() * 1e6); draw(); };
  Object.keys(p).forEach((k) => set(k, p[k]));
  draw();
}

export const TOOLS = {
  bayes: { title: { en: BAYES_T.en.title, sl: BAYES_T.sl.title }, mount: mountBayes },
  montyhall: { title: { en: MH_T.en.title, sl: MH_T.sl.title }, mount: mountMontyHall },
  wason: { title: { en: WT.en.title, sl: WT.sl.title }, mount: mountWason },
  risk: { title: { en: RISK_T.en.title, sl: RISK_T.sl.title }, mount: mountRisk },
  signal: { title: { en: SDT_T.en.title, sl: SDT_T.sl.title }, mount: mountSignal },
  dilemma: { title: { en: PD_T.en.title, sl: PD_T.sl.title }, mount: mountDilemma },
  regression: { title: { en: REG_T.en.title, sl: REG_T.sl.title }, mount: mountRegression },
  confounder: { title: { en: CONF_T.en.title, sl: CONF_T.sl.title }, mount: mountConfounder },
  ...SPEAK_TOOLS,
  ...POTENTIAL_TOOLS,
  ...THINK_TOOLS,
  ...GIVE_TOOLS,
  ...TFS_TOOLS,
  ...POM_TOOLS,
  ...LS_TOOLS,
  ...REP_TOOLS,
  ...SW_TOOLS,
};
