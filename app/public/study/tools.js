// Interactive tools for the study section: calculators and games that are not stock-and-flow models.
// Embedded in a wiki page exactly like a simulation:  > [!sim] bayes   (sim.js hands them over to TOOLS).
// A tool: { title: {en, sl}, mount(el, lang) }.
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

export const TOOLS = {
  bayes: { title: { en: BAYES_T.en.title, sl: BAYES_T.sl.title }, mount: mountBayes },
  montyhall: { title: { en: MH_T.en.title, sl: MH_T.sl.title }, mount: mountMontyHall },
  wason: { title: { en: WT.en.title, sl: WT.sl.title }, mount: mountWason },
};
