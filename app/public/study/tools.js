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

export const TOOLS = {
  bayes: { title: { en: BAYES_T.en.title, sl: BAYES_T.sl.title }, mount: mountBayes },
};
