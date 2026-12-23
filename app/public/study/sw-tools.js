// Tools for "How to Transform Your Ideas into Software Products" (Vijayashanker). Same contract as tools.js:
// a tool is { title: {en, sl}, mount(el, lang) }, embedded in a page with  > [!sim] id.
// risks: rank the assumptions behind an idea by importance × lack of evidence and suggest the cheapest test for the riskiest.
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const tryBox = (lang, items) => `<div class="sim-try"><b>${lang === "sl" ? "Poskusi" : "Try this"}</b><ul>${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`;

// Risk = importance (1–5) × (6 − evidence), evidence 1 = pure guess … 5 = people already paid. Range 1–25.
export const riskScore = (imp, ev) => imp * (6 - ev);
export const ASSUMPTIONS = [
  { k: "problem", imp: 5, ev: 2, en: "Studio owners really lose students and get paid late", sl: "Lastniki studiev res izgubljajo učence in dobivajo plačila prepozno" },
  { k: "price", imp: 5, ev: 1, en: "They will pay $27 a month for a tool that fixes it", sl: "Za orodje, ki to reši, bodo plačali 27 $ na mesec" },
  { k: "channel", imp: 4, ev: 2, en: "We can reach them cheaply (blog, studio communities)", sl: "Do njih pridemo poceni (blog, skupnosti studiev)" },
  { k: "behaviour", imp: 4, ev: 2, en: "They will switch from paper and spreadsheets", sl: "Zamenjali bodo papir in preglednice" },
  { k: "build", imp: 3, ev: 4, en: "We can build the first version in three months", sl: "Prvo različico zgradimo v treh mesecih" },
  { k: "segment", imp: 2, ev: 1, en: "Chains with several locations want it too", sl: "Želijo ga tudi verige z več lokacijami" },
];
const TESTS = {
  problem: L2("Ten problem interviews: ask how they handle it today and what it costs them, without pitching.", "Deset pogovorov o težavi: vprašaj, kako jo rešujejo danes in koliko jih stane, brez predstavljanja rešitve."),
  price: L2("Ask for money before you build: a pre-sale or a paid pilot. A \"yes, I'd pay\" is not evidence; a payment is.", "Prosi za denar, preden gradiš: prodaja vnaprej ali plačan pilot. »Ja, plačal bi« ni dokaz; plačilo je."),
  channel: L2("A landing page and one channel for two weeks: count sign-ups and what each one cost.", "Pristajalna stran in en kanal za dva tedna: preštej prijave in koliko je stala vsaka."),
  behaviour: L2("Do the job by hand for three customers (a concierge test) and see whether they keep using it.", "Delo za tri stranke opravi ročno (test »vratarja«) in poglej, ali ga še naprej uporabljajo."),
  build: L2("A short technical spike on the hardest part, not the whole product.", "Kratek tehnični poskus na najtežjem delu, ne na celem izdelku."),
  segment: L2("Five interviews with this segment; if their needs differ, leave them for later.", "Pet pogovorov s tem segmentom; če so njihove potrebe drugačne, jih pusti za pozneje."),
};
function L2(en, sl) { return { en, sl }; }
const T = {
  en: {
    title: "Which assumption could kill the idea? Test it first.",
    idea: "Example idea: booking and payments for independent yoga studios (like the author's BizeeBee).",
    imp: "importance", ev: "evidence", reset: "Reset", score: "risk", rank: "Test order", first: "Test first",
    scale: "Evidence: 1 = a guess, 2 = a few anecdotes, 3 = interviews, 4 = behaviour observed, 5 = people have paid. Risk = importance × (6 − evidence).",
    tryThis: ["Look at the top of the list: price, not technology, is the riskiest assumption. Most first-time founders test the build assumption first because it is the one they enjoy.", "Raise the evidence for price to 5 (three studios have pre-paid, as in the author's 2014 article): the order changes and the problem and the channel come up.", "Set every evidence to 3: importance alone decides, so the assumptions everything else depends on (problem, price) come first.", "An assumption with low importance (chains) should wait even if you know nothing about it: that is what \"one segment first\" means."],
  },
  sl: {
    title: "Katera predpostavka lahko ubije zamisel? Preizkusi jo najprej.",
    idea: "Primer zamisli: rezervacije in plačila za samostojne studie joge (kot avtoričin BizeeBee).",
    imp: "pomembnost", ev: "dokazi", reset: "Ponastavi", score: "tveganje", rank: "Vrstni red preizkusov", first: "Preizkusi najprej",
    scale: "Dokazi: 1 = ugibanje, 2 = nekaj zgodb, 3 = pogovori, 4 = opaženo vedenje, 5 = ljudje so plačali. Tveganje = pomembnost × (6 − dokazi).",
    tryThis: ["Poglej vrh seznama: najbolj tvegana predpostavka je cena, ne tehnologija. Večina začetnikov najprej preizkusi gradnjo, ker jih ta najbolj veseli.", "Dokaze za ceno dvigni na 5 (trije studii so plačali vnaprej, kot v avtoričinem članku iz leta 2014): vrstni red se spremeni, navzgor prideta težava in kanal.", "Vse dokaze nastavi na 3: odloča le pomembnost, zato pridejo prve predpostavke, od katerih je odvisno vse drugo (težava, cena).", "Predpostavka z nizko pomembnostjo (verige) naj počaka, tudi če o njej ne veš nič: to pomeni »najprej en segment«."],
  },
};

function mountRisks(el, lang) {
  const tx = T[lang] || T.en;
  const v = ASSUMPTIONS.map((a) => ({ ...a }));
  el.classList.add("simw", "toolw", "sw-risks");
  const rows = v.map((a, i) => `<tr><td>${esc(a[lang] || a.en)}</td>
      <td><input type="range" min="1" max="5" step="1" value="${a.imp}" data-i="${i}" data-f="imp" aria-label="${esc(tx.imp)}"> <output data-oi="${i}imp">${a.imp}</output></td>
      <td><input type="range" min="1" max="5" step="1" value="${a.ev}" data-i="${i}" data-f="ev" aria-label="${esc(tx.ev)}"> <output data-oi="${i}ev">${a.ev}</output></td>
      <td><b data-os="${i}"></b></td></tr>`).join("");
  el.innerHTML = `
    <div class="sim-head"><b>${esc(tx.title)}</b><span class="sim-btns"><button class="small ghost" data-reset>${esc(tx.reset)}</button></span></div>
    <p class="small muted">${esc(tx.idea)}</p>
    <table class="small"><thead><tr><th></th><th>${esc(tx.imp)}</th><th>${esc(tx.ev)}</th><th>${esc(tx.score)}</th></tr></thead><tbody>${rows}</tbody></table>
    <p class="small muted">${esc(tx.scale)}</p>
    <div><b>${esc(tx.rank)}</b><ol data-rank></ol></div>
    <p data-first></p>${tryBox(lang, tx.tryThis)}`;
  const draw = () => {
    v.forEach((a, i) => (el.querySelector(`[data-os="${i}"]`).textContent = riskScore(a.imp, a.ev)));
    const order = v.map((a, i) => ({ a, i, r: riskScore(a.imp, a.ev) })).sort((x, y) => y.r - x.r || y.a.imp - x.a.imp || x.i - y.i);
    el.querySelector("[data-rank]").innerHTML = order.map((o) => `<li>${esc(o.a[lang] || o.a.en)} <span class="muted">(${o.r})</span></li>`).join("");
    const top = order[0].a, t = TESTS[top.k];
    el.querySelector("[data-first]").innerHTML = `<b>${esc(tx.first)}:</b> ${esc(top[lang] || top.en)}. ${esc(t[lang] || t.en)}`;
  };
  el.querySelectorAll("input[data-i]").forEach((inp) => (inp.oninput = () => {
    const a = v[+inp.dataset.i]; a[inp.dataset.f] = +inp.value;
    el.querySelector(`[data-oi="${inp.dataset.i}${inp.dataset.f}"]`).textContent = inp.value; draw();
  }));
  el.querySelector("[data-reset]").onclick = () => {
    v.forEach((a, i) => { a.imp = ASSUMPTIONS[i].imp; a.ev = ASSUMPTIONS[i].ev;
      for (const f of ["imp", "ev"]) { el.querySelector(`input[data-i="${i}"][data-f="${f}"]`).value = a[f]; el.querySelector(`[data-oi="${i}${f}"]`).textContent = a[f]; } });
    draw();
  };
  draw();
}

export const SW_TOOLS = {
  risks: { title: { en: T.en.title, sl: T.sl.title }, mount: mountRisks },
};
