// Practice tools for "The Psychology of Money" (Morgan Housel). Same contract as tools.js:
// a tool is { title: {en, sl}, mount(el, lang) }, embedded in a page with  > [!sim] id.
// Simulations use a seeded random generator, so the numbers quoted in the wiki are reproducible (seed 1);
// "New draw" changes the seed. Personal entries stay in this browser's localStorage (prefix "pom:").
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const store = {
  get: (k, d) => { try { return JSON.parse(localStorage.getItem("pom:" + k)) ?? d; } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem("pom:" + k, JSON.stringify(v)); } catch { /* private mode */ } },
};
const tryBox = (lang, items) => `<div class="sim-try"><b>${lang === "sl" ? "Poskusi" : "Try this"}</b><ul>${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`;
const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const num = (x, lang, d = 1) => { const s = Number(x).toLocaleString(lang === "sl" ? "sl-SI" : "en-US", { minimumFractionDigits: d, maximumFractionDigits: d }); return s; };
const parseNum = (s) => Number(String(s ?? "").trim().replace(/\s/g, "").replace(",", "."));
const slider = (id, label, min, max, step, value, unit = "") =>
  `<label class="small">${esc(label)} <b data-o="${id}">${value}${unit}</b><input type="range" data-p="${id}" min="${min}" max="${max}" step="${step}" value="${value}"></label>`;

// Mulberry32 + Box-Muller: a small deterministic generator.
export function rng(seed) {
  let a = seed >>> 0;
  const u = () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const n = () => { let x = 0; while (x === 0) x = u(); return Math.sqrt(-2 * Math.log(x)) * Math.cos(2 * Math.PI * u()); };
  return { u, n };
}
const quantile = (arr, q) => { const a = [...arr].sort((x, y) => x - y); const i = (a.length - 1) * q, lo = Math.floor(i); return a[lo] + (a[Math.min(lo + 1, a.length - 1)] - a[lo]) * (i - lo); };

// ---------- 1. Luck & risk (chapter 2) ----------
// n investors with the same skill: yearly return ~ Normal(mu, sigma). One investor (index 0) has an extra edge.
// Returns final wealth multiples, the rank of the skilled investor, and how many of the top 1 % are "ordinary".
export function luckRun({ n = 1000, years = 20, mu = 0.07, sigma = 0.2, edge = 0.03, seed = 1 } = {}) {
  const r = rng(seed), w = [];
  for (let i = 0; i < n; i++) {
    let x = 1;
    for (let y = 0; y < years; y++) x *= Math.max(0, 1 + mu + (i === 0 ? edge : 0) + sigma * r.n());
    w.push(x);
  }
  const order = w.map((x, i) => [x, i]).sort((a, b) => b[0] - a[0]);
  const rank = order.findIndex((o) => o[1] === 0) + 1, top = Math.max(1, Math.round(n / 100));
  return { w, rank, top, median: quantile(w, 0.5), p99: quantile(w, 0.99), best: order[0][0], worst: order[n - 1][0], skilledW: w[0], expected: Math.pow(1 + mu + edge, years) };
}
const LUCK_T = {
  en: { title: "Luck and risk: 1,000 investors with the same skill", mu: "Average return per year", sigma: "Volatility (risk) per year", years: "Years", edge: "Extra skill of one investor (per year)", draw: "New draw",
    out: (s, lang) => `The best investor turned 1 € into <b>${num(s.best, lang)} €</b>, the median investor into <b>${num(s.median, lang)} €</b>, the worst into <b>${num(s.worst, lang, 2)} €</b>. All but one had exactly the same skill. The one investor with an extra edge finished <b>#${s.rank}</b> of 1,000 (${num(s.skilledW, lang)} €). The top 1 % (${s.top} people) are, at best, one skilled investor and the rest luck.`,
    note: "Everyone here makes the same decision every year; only the dice differ. Housel: luck and risk are two sides of the same coin, and both show up only as outcomes.",
    tryThis: ["With the defaults (7 %, volatility 20 %, 20 years, edge 3 %), seed 1: the best investor ends with about 28 €, the median with 2.7 €, and the skilled investor (4.8 €) ranks only 241st. Skill of 3 % a year is real, and still invisible in one 20-year record.", "Lower volatility to 5 %: the spread shrinks and the skilled investor climbs to 4th. When risk is low, results reveal skill; when it's high, they mostly reveal luck.", "Raise the years to 40: the skilled investor climbs to 29th, but the best result (337 €) is still luck. Time reveals skill slowly.", "Housel's advice: be careful whom you praise and admire, and careful whom you look down on."] },
  sl: { title: "Sreča in tveganje: 1.000 vlagateljev z enakim znanjem", mu: "Povprečni donos na leto", sigma: "Nihajnost (tveganje) na leto", years: "Leta", edge: "Dodatno znanje enega vlagatelja (na leto)", draw: "Novo žrebanje",
    out: (s, lang) => `Najboljši vlagatelj je 1 € spremenil v <b>${num(s.best, lang)} €</b>, mediani v <b>${num(s.median, lang)} €</b>, najslabši v <b>${num(s.worst, lang, 2)} €</b>. Vsi razen enega so imeli popolnoma enako znanje. Edini vlagatelj z dodatno prednostjo je končal na <b>${s.rank}.</b> mestu od 1.000 (${num(s.skilledW, lang)} €). Med najboljšim 1 % (${s.top} ljudi) je kvečjemu en vešč vlagatelj, ostalo je sreča.`,
    note: "Vsi tu vsako leto sprejmejo enako odločitev; razlikujejo se le kocke. Housel: sreča in tveganje sta dve strani istega kovanca in oba se pokažeta le kot izid.",
    tryThis: ["Pri privzetih nastavitvah (7 %, nihajnost 20 %, 20 let, prednost 3 %) in semenu 1 najboljši vlagatelj konča s približno 28 €, mediani z 2,7 €, vešči vlagatelj (4,8 €) pa šele na 241. mestu. Znanje, vredno 3 % na leto, je resnično, pa vendar nevidno v enem 20-letnem izidu.", "Nihajnost znižaj na 5 %: razpon se skrči in vešči vlagatelj se povzpne na 4. mesto. Ko je tveganje majhno, izidi razkrijejo znanje; ko je veliko, razkrijejo predvsem srečo.", "Leta dvigni na 40: vešči vlagatelj se povzpne na 29. mesto, najboljši izid (337 €) pa je še vedno sreča. Čas razkriva znanje počasi.", "Houslov nasvet: previdno, koga hvališ in občuduješ, in previdno, na koga gledaš zviška."] },
};
function mountLuck(el, lang) {
  const tx = LUCK_T[lang] || LUCK_T.en;
  el.classList.add("simw", "toolw", "pom-luck");
  const p = { mu: 7, sigma: 20, years: 20, edge: 3 }; let seed = 1;
  el.innerHTML = `<div class="sim-head"><b>${esc(tx.title)}</b><span class="sim-btns"><button data-draw>${tx.draw}</button></span></div><p class="small">${esc(tx.note)}</p>
    <div class="sim-ctl">${slider("mu", tx.mu, 0, 12, 0.5, p.mu, " %")}${slider("sigma", tx.sigma, 0, 40, 1, p.sigma, " %")}${slider("years", tx.years, 5, 40, 1, p.years)}${slider("edge", tx.edge, 0, 6, 0.5, p.edge, " %")}</div>
    <svg viewBox="0 0 420 150" width="100%" data-svg></svg><p class="small" data-out></p>${tryBox(lang, tx.tryThis)}`;
  const draw = () => {
    const s = luckRun({ years: p.years, mu: p.mu / 100, sigma: p.sigma / 100, edge: p.edge / 100, seed });
    // histogram of log10(wealth)
    const lw = s.w.map((x) => Math.log10(Math.max(x, 1e-3))), lo = Math.min(...lw), hi = Math.max(...lw) + 1e-9, B = 40;
    const h = new Array(B).fill(0); lw.forEach((v) => h[Math.floor((v - lo) / (hi - lo) * B)]++);
    const mx = Math.max(...h), bw = 400 / B, sk = Math.floor((Math.log10(Math.max(s.skilledW, 1e-3)) - lo) / (hi - lo) * B);
    el.querySelector("[data-svg]").innerHTML = h.map((c, i) => `<rect x="${10 + i * bw}" y="${130 - c / mx * 120}" width="${bw - 1}" height="${c / mx * 120}" class="${i === sk ? "pt" : "dot"}"></rect>`).join("") +
      `<line class="ax" x1="10" y1="130" x2="410" y2="130"></line><text x="10" y="146" font-size="10">${num(Math.pow(10, lo), lang, 2)} €</text><text x="410" y="146" font-size="10" text-anchor="end">${num(Math.pow(10, hi), lang, 0)} €</text>`;
    el.querySelector("[data-out]").innerHTML = tx.out(s, lang);
  };
  el.querySelectorAll("[data-p]").forEach((x) => (x.oninput = () => { p[x.dataset.p] = Number(x.value); el.querySelector(`[data-o="${x.dataset.p}"]`).textContent = x.value + (x.dataset.p === "years" ? "" : " %"); draw(); }));
  el.querySelector("[data-draw]").onclick = () => { seed++; draw(); };
  draw();
}

// ---------- 2. Tails (chapter 6) ----------
// n companies held for `years`; each ends at a multiple exp(Normal(m, s)) of its start, where m and s are solved so that
// a share `loss` of companies loses 70 % or more and the average company multiplies `avg` times.
export function tailsParams(loss = 0.4, avg = 10) {
  // P(X < 0.3) = loss → (ln 0.3 − m)/s = z ; mean = exp(m + s²/2) = avg
  const z = invNorm(loss), a = Math.log(0.3), b = Math.log(avg);
  // m = a − z s ; a − z s + s²/2 = b → s²/2 − z s + (a − b) = 0
  const s = z + Math.sqrt(z * z - 2 * (a - b));
  return { m: a - z * s, s };
}
function invNorm(p) { // Acklam's approximation
  const a = [-39.6968302866538, 220.946098424521, -275.928510446969, 138.357751867269, -30.6647980661472, 2.50662827745924];
  const b = [-54.4760987982241, 161.585836858041, -155.698979859887, 66.8013118877197, -13.2806815528857];
  const c = [-0.00778489400243029, -0.322396458041136, -2.40075827716184, -2.54973253934373, 4.37466414146497, 2.93816398269878];
  const d = [0.00778469570904146, 0.32246712907004, 2.445134137143, 3.75440866190742];
  const q = p < 0.02425 ? Math.sqrt(-2 * Math.log(p)) : p > 1 - 0.02425 ? Math.sqrt(-2 * Math.log(1 - p)) : null;
  if (q === null) { const r = p - 0.5, t = r * r; return (((((a[0] * t + a[1]) * t + a[2]) * t + a[3]) * t + a[4]) * t + a[5]) * r / (((((b[0] * t + b[1]) * t + b[2]) * t + b[3]) * t + b[4]) * t + 1); }
  const v = (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  return p < 0.5 ? v : -v;
}
export function tailsRun({ n = 3000, loss = 0.4, avg = 10, pick = 10, trials = 2000, seed = 1 } = {}) {
  const { m, s } = tailsParams(loss, avg), r = rng(seed);
  const x = Array.from({ length: n }, () => Math.exp(m + s * r.n()));
  const gains = x.map((v) => v - 1), total = gains.reduce((a, g) => a + g, 0);
  const sorted = [...gains].sort((a, b) => b - a), k7 = Math.round(n * 0.07);
  const top7 = sorted.slice(0, k7).reduce((a, g) => a + g, 0);
  const lost70 = x.filter((v) => v <= 0.3).length / n, losers = x.filter((v) => v < 1).length / n;
  // a stock picker who holds `pick` random companies, equal weights
  const picks = [];
  for (let t = 0; t < trials; t++) { let sum = 0; for (let j = 0; j < pick; j++) sum += x[Math.floor(r.u() * n)]; picks.push(sum / pick); }
  const index = x.reduce((a, v) => a + v, 0) / n;
  return { x, index, lost70, losers, top7Share: top7 / total, pickMedian: quantile(picks, 0.5), pickBeat: picks.filter((v) => v > index).length / trials, sorted };
}
const TAILS_T = {
  en: { title: "Tails: a few companies make almost all the return", loss: "Share of companies that lose 70 % or more", avg: "Average company multiplies its value by", pick: "Companies in a stock picker's portfolio", draw: "New draw",
    out: (s, lang) => `Of 3,000 companies held for decades, <b>${num(100 * s.lost70, lang, 0)} %</b> lose at least 70 % and <b>${num(100 * s.losers, lang, 0)} %</b> lose money. The best <b>7 %</b> produce <b>${num(100 * s.top7Share, lang, 0)} %</b> of all the gains. The whole index multiplies by <b>${num(s.index, lang)}×</b>, but a typical portfolio of a few randomly chosen companies by only <b>${num(s.pickMedian, lang)}×</b>; it beats the index in <b>${num(100 * s.pickBeat, lang, 0)} %</b> of cases.`,
    note: "Calibrated to the J.P. Morgan finding Housel cites: of Russell 3000 companies (1980–2014), 40 % lost at least 70 % of their value and never recovered, and effectively all of the index's return came from 7 % of companies. The distribution (lognormal) is Claude's simplification.",
    tryThis: ["Defaults (seed 1): the top 7 % make about 89 % of all gains; the index multiplies by 8.6×, but a typical 10-stock portfolio only by 3.5×, and only a quarter of such portfolios beat the index. Most portfolios miss the tails.", "Raise the portfolio to 100 companies: the typical result rises to 7.1×, close to the index. Diversification is a way of making sure you own the tails.", "Lower the share of big losers to 20 %: the top 7 % now make 72 % of gains; tails matter less, and stock picking becomes less of a lottery.", "Housel: you can be wrong half the time and still make a fortune. What counts is what happens on the few days, decisions or companies that are tails."] },
  sl: { title: "Repi: nekaj podjetij ustvari skoraj ves donos", loss: "Delež podjetij, ki izgubijo 70 % ali več", avg: "Povprečno podjetje pomnoži svojo vrednost za", pick: "Podjetja v portfelju izbiralca delnic", draw: "Novo žrebanje",
    out: (s, lang) => `Od 3.000 podjetij, ki jih imaš desetletja, jih <b>${num(100 * s.lost70, lang, 0)} %</b> izgubi vsaj 70 %, <b>${num(100 * s.losers, lang, 0)} %</b> pa izgubi denar. Najboljših <b>7 %</b> ustvari <b>${num(100 * s.top7Share, lang, 0)} %</b> vseh dobičkov. Celoten indeks se pomnoži za <b>${num(s.index, lang)}×</b>, tipičen portfelj nekaj naključno izbranih podjetij pa le za <b>${num(s.pickMedian, lang)}×</b>; indeks premaga v <b>${num(100 * s.pickBeat, lang, 0)} %</b> primerov.`,
    note: "Umerjeno na ugotovitev J.P. Morgan, ki jo navaja Housel: od podjetij v indeksu Russell 3000 (1980–2014) jih je 40 % izgubilo vsaj 70 % vrednosti in si nikoli opomoglo, praktično ves donos indeksa pa je prišel od 7 % podjetij. Porazdelitev (logaritemsko normalna) je Claudova poenostavitev.",
    tryThis: ["Privzeto (seme 1): najboljših 7 % ustvari okoli 89 % vseh dobičkov; indeks se pomnoži za 8,6×, tipičen portfelj 10 delnic pa le za 3,5× in indeks premaga le četrtina takih portfeljev. Večina portfeljev zgreši repe.", "Portfelj povečaj na 100 podjetij: tipičen izid zraste na 7,1×, blizu indeksa. Razpršitev je način, da zagotovo imaš repe.", "Delež velikih poražencev znižaj na 20 %: najboljših 7 % zdaj ustvari 72 % dobičkov; repi so manj pomembni in izbiranje delnic je manj loterija.", "Housel: lahko se motiš polovico časa in vseeno obogatiš. Šteje, kaj se zgodi v redkih dneh, odločitvah ali podjetjih, ki so repi."] },
};
function mountTails(el, lang) {
  const tx = TAILS_T[lang] || TAILS_T.en;
  el.classList.add("simw", "toolw", "pom-tails");
  const p = { loss: 40, avg: 10, pick: 10 }; let seed = 1;
  el.innerHTML = `<div class="sim-head"><b>${esc(tx.title)}</b><span class="sim-btns"><button data-draw>${tx.draw}</button></span></div><p class="small">${esc(tx.note)}</p>
    <div class="sim-ctl">${slider("loss", tx.loss, 10, 60, 5, p.loss, " %")}${slider("avg", tx.avg, 2, 30, 1, p.avg, "×")}${slider("pick", tx.pick, 1, 200, 1, p.pick)}</div>
    <svg viewBox="0 0 420 150" width="100%" data-svg></svg><p class="small" data-out></p>${tryBox(lang, tx.tryThis)}`;
  const draw = () => {
    const s = tailsRun({ loss: p.loss / 100, avg: p.avg, pick: p.pick, seed });
    // cumulative share of total gains vs share of companies (best first)
    const tot = s.sorted.reduce((a, g) => a + g, 0); let acc = 0; const pts = [];
    s.sorted.forEach((g, i) => { acc += g; if (i % 15 === 0 || i === s.sorted.length - 1) pts.push([10 + 400 * (i + 1) / s.sorted.length, 130 - 120 * Math.max(-0.1, Math.min(1.1, acc / tot)) / 1.1]); });
    const y1 = 130 - 120 / 1.1, x7 = 10 + 400 * 0.07;
    el.querySelector("[data-svg]").innerHTML = `<rect class="frame" x="10" y="10" width="400" height="120"></rect><line class="mark" x1="10" y1="${y1}" x2="410" y2="${y1}"></line><line class="mark" x1="${x7}" y1="10" x2="${x7}" y2="130"></line>
      <polyline class="curve" points="${pts.map((q) => q.map((v) => v.toFixed(1)).join(",")).join(" ")}"></polyline><text x="${x7 + 3}" y="24" font-size="10">7 %</text><text x="12" y="${y1 - 3}" font-size="10">100 %</text>
      <text x="410" y="146" font-size="10" text-anchor="end">${lang === "sl" ? "delež podjetij (najboljša najprej) → delež vseh dobičkov" : "share of companies (best first) → share of all gains"}</text>`;
    el.querySelector("[data-out]").innerHTML = tx.out(s, lang);
  };
  el.querySelectorAll("[data-p]").forEach((x) => (x.oninput = () => { p[x.dataset.p] = Number(x.value); el.querySelector(`[data-o="${x.dataset.p}"]`).textContent = x.value + (x.dataset.p === "loss" ? " %" : x.dataset.p === "avg" ? "×" : ""); draw(); }));
  el.querySelector("[data-draw]").onclick = () => { seed++; draw(); };
  draw();
}

// ---------- 3. Survival: leverage and ruin (chapters 5 and 13) ----------
// `paths` investors over `years`. Yearly market return ~ Normal(mu, sigma), plus a crash of −crash with probability pc per year.
// With leverage L the investor earns L·r − (L − 1)·cost; wealth ≤ 0 means ruin (forced out, never comes back).
export function ruinRun({ paths = 2000, years = 30, mu = 0.07, sigma = 0.16, pc = 0.05, crash = 0.35, lev = 1, cost = 0.03, seed = 1 } = {}) {
  const r = rng(seed), end = []; let ruined = 0;
  for (let i = 0; i < paths; i++) {
    let w = 1, dead = false;
    for (let y = 0; y < years && !dead; y++) {
      let ret = mu + sigma * r.n(); if (r.u() < pc) ret -= crash;
      w *= 1 + lev * ret - (lev - 1) * cost;
      if (w <= 0.0) { w = 0; dead = true; }
    }
    if (dead) ruined++; end.push(w);
  }
  return { median: quantile(end, 0.5), mean: end.reduce((a, b) => a + b, 0) / paths, p10: quantile(end, 0.1), ruin: ruined / paths };
}
const RUIN_T = {
  en: { title: "Getting wealthy vs. staying wealthy: leverage and ruin", lev: "Leverage (1 = no borrowing)", crash: "Size of a crash", pc: "Chance of a crash in a year", draw: "New draw", table: "Leverage", median: "Median result", mean: "Average result", p10: "Worst 10 %", ruin: "Ruined",
    note: "2,000 investors, 30 years, the same market (7 % a year on average, volatility 16 %, plus occasional crashes). Borrowing costs 3 %. Anyone whose wealth reaches zero is out of the game for good. Claude's illustration of Housel's ch. 5 and 13.",
    tryThis: ["Defaults (seed 1): with no leverage nobody is ruined and the median investor multiplies wealth 3.1×. At 2× the average result almost doubles (4.8× → 8.9×), but the median falls to 1.0× and 15 % are wiped out; at 3× the median investor is ruined (58 %). The average is carried by a few lucky survivors.", "Set the crash chance to 0: 2× leverage now looks smart (median 6.2× vs 5.6×). That's the world the leveraged investor planned for; even there, 3× ruins a fifth through ordinary volatility. Room for error means planning for the crash you can't predict.", "Housel: the ability to stay in the game for a long time, without being forced out, is what makes the biggest difference. Compounding only works if you survive.", "Look at the ‘worst 10 %’ column. Ruin is not the average outcome, but it's the one you can never recover from."] },
  sl: { title: "Obogateti in ostati bogat: vzvod in propad", lev: "Vzvod (1 = brez zadolževanja)", crash: "Velikost zloma", pc: "Verjetnost zloma v enem letu", draw: "Novo žrebanje", table: "Vzvod", median: "Mediani izid", mean: "Povprečni izid", p10: "Najslabših 10 %", ruin: "Propadlo",
    note: "2.000 vlagateljev, 30 let, isti trg (povprečno 7 % na leto, nihajnost 16 %, občasni zlomi). Izposojanje stane 3 %. Kdor pade na nič, je za vedno izločen iz igre. Claudova ponazoritev 5. in 13. poglavja.",
    tryThis: ["Privzeto (seme 1): brez vzvoda ne propade nihče in mediani vlagatelj premoženje pomnoži 3,1×. Pri 2× se povprečni izid skoraj podvoji (4,8× → 8,9×), mediana pa pade na 1,0× in 15 % jih propade; pri 3× propade mediani vlagatelj (58 %). Povprečje nosi nekaj srečnih preživelih.", "Verjetnost zloma nastavi na 0: 2× vzvod je zdaj videti pameten (mediana 6,2× proti 5,6×). To je svet, za katerega je načrtoval zadolženi vlagatelj; tudi tam 3× uniči petino že zaradi običajnega nihanja. Prostor za napako pomeni načrtovati za zlom, ki ga ne moreš napovedati.", "Housel: največjo razliko naredi sposobnost, da dolgo ostaneš v igri in te ne izločijo. Obrestno obrestovanje deluje le, če preživiš.", "Poglej stolpec »najslabših 10 %«. Propad ni povprečen izid, je pa edini, od katerega si nikoli ne opomoreš."] },
};
function mountRuin(el, lang) {
  const tx = RUIN_T[lang] || RUIN_T.en;
  el.classList.add("simw", "toolw", "pom-ruin");
  const p = { lev: 1, crash: 35, pc: 5 }; let seed = 1;
  el.innerHTML = `<div class="sim-head"><b>${esc(tx.title)}</b><span class="sim-btns"><button data-draw>${tx.draw}</button></span></div><p class="small">${esc(tx.note)}</p>
    <div class="sim-ctl">${slider("lev", tx.lev, 1, 4, 0.5, p.lev, "×")}${slider("crash", tx.crash, 0, 60, 5, p.crash, " %")}${slider("pc", tx.pc, 0, 20, 1, p.pc, " %")}</div><div data-out></div>${tryBox(lang, tx.tryThis)}`;
  const draw = () => {
    const rows = [1, 1.5, 2, 3, 4].concat([p.lev]).filter((v, i, a) => a.indexOf(v) === i).sort((a, b) => a - b)
      .map((lev) => ({ lev, ...ruinRun({ lev, crash: p.crash / 100, pc: p.pc / 100, seed }) }));
    el.querySelector("[data-out]").innerHTML = `<table class="small"><tr><th>${tx.table}</th><th>${tx.median}</th><th>${tx.mean}</th><th>${tx.p10}</th><th>${tx.ruin}</th></tr>${rows.map((r) => `<tr${r.lev === p.lev ? ' style="font-weight:700"' : ""}><td>${num(r.lev, lang)}×</td><td>${num(r.median, lang)}×</td><td>${num(r.mean, lang)}×</td><td>${num(r.p10, lang, 2)}×</td><td class="${r.ruin > 0.05 ? "warn" : ""}">${num(100 * r.ruin, lang, 0)} %</td></tr>`).join("")}</table>`;
  };
  el.querySelectorAll("[data-p]").forEach((x) => (x.oninput = () => { p[x.dataset.p] = Number(x.value); el.querySelector(`[data-o="${x.dataset.p}"]`).textContent = x.value + (x.dataset.p === "lev" ? "×" : " %"); draw(); }));
  el.querySelector("[data-draw]").onclick = () => { seed++; draw(); };
  draw();
}

// ---------- 4. Freedom: months of runway (chapters 7 and 10) ----------
// savings, monthly income and spending → months you could live without income, now and after n years of saving
// (savings earn `ret` real per year). Compares a 10 % raise with spending 10 % less.
export function runway({ savings = 10000, income = 2000, spend = 1700, ret = 0.02, years = 5 } = {}) {
  const months = (s, sp) => (sp > 0 ? s / sp : Infinity);
  const grow = (inc, sp) => { let s = savings; for (let m = 0; m < years * 12; m++) s = s * (1 + ret / 12) + (inc - sp); return s; };
  const base = grow(income, spend), raise = grow(income * 1.1, spend), frugal = grow(income, spend * 0.9);
  return { now: months(savings, spend), rate: (income - spend) / income, base: months(base, spend), raise: months(raise, spend), frugal: months(frugal, spend * 0.9), baseSav: base, raiseSav: raise, frugalSav: frugal };
}
const RUN_T = {
  en: { title: "Freedom: how many months could you live without income?", savings: "Savings (€)", income: "Monthly net income (€)", spend: "Monthly spending (€)", years: "Years of saving", calc: "Calculate", save: "Save today's numbers",
    out: (s, lang, y) => `Today you own <b>${num(s.now, lang)}</b> months of your time (savings rate <b>${num(100 * s.rate, lang, 0)} %</b>). After ${y} years at this rate: <b>${num(s.base, lang)}</b> months. With a <b>10 % raise</b> and the same spending: <b>${num(s.raise, lang)}</b> months. With <b>10 % less spending</b> and the same income: <b>${num(s.frugal, lang)}</b> months.`,
    note: "Housel's freedom is control over your time; savings are the stock that buys it. Spending less works twice: more goes in, and each month costs less. Nothing is sent anywhere; saved entries stay in this browser.", saved: "Your earlier entries",
    tryThis: ["Example: 10,000 € saved, 2,000 € income, 1,700 € spending, 5 years: 5.9 months today, 17.6 months after 5 years; a 10 % raise gives 25 months, spending 10 % less gives 26.6.", "Housel argues that savings need no goal: they buy options (changing jobs, waiting out a crisis, taking time) you can't name in advance.", "Save your numbers once a year: the history line shows whether your freedom is growing."] },
  sl: { title: "Svoboda: koliko mesecev bi lahko živel brez dohodka?", savings: "Prihranki (€)", income: "Mesečni neto dohodek (€)", spend: "Mesečna poraba (€)", years: "Leta varčevanja", calc: "Izračunaj", save: "Shrani današnje številke",
    out: (s, lang, y) => `Danes imaš v lasti <b>${num(s.now, lang)}</b> mesecev svojega časa (stopnja varčevanja <b>${num(100 * s.rate, lang, 0)} %</b>). Po ${y} letih s tem tempom: <b>${num(s.base, lang)}</b> mesecev. Z <b>10 % povišico</b> in enako porabo: <b>${num(s.raise, lang)}</b> mesecev. Z <b>10 % manjšo porabo</b> in enakim dohodkom: <b>${num(s.frugal, lang)}</b> mesecev.`,
    note: "Houslova svoboda je nadzor nad lastnim časom; prihranki so zaloga, ki ga kupi. Manjša poraba deluje dvakrat: več gre v zalogo in vsak mesec stane manj. Nič se ne pošilja nikamor; shranjeni vnosi ostanejo v tem brskalniku.", saved: "Tvoji prejšnji vnosi",
    tryThis: ["Primer: 10.000 € prihrankov, 2.000 € dohodka, 1.700 € porabe, 5 let: danes 5,9 meseca, po 5 letih 17,6 meseca; 10 % povišica da 25 mesecev, 10 % manjša poraba 26,6.", "Housel trdi, da prihranki ne potrebujejo cilja: kupijo možnosti (menjavo službe, čakanje, da kriza mine, čas zase), ki jih vnaprej ne znaš poimenovati.", "Številke shrani enkrat na leto: zgodovina pokaže, ali tvoja svoboda raste."] },
};
function mountRunway(el, lang) {
  const tx = RUN_T[lang] || RUN_T.en;
  el.classList.add("simw", "toolw", "pom-run");
  const st = { savings: "10000", income: "2000", spend: "1700", years: "5" }; let res = null;
  const draw = () => {
    const saved = store.get("runway", []);
    el.innerHTML = `<div class="sim-head"><b>${esc(tx.title)}</b></div><p class="small">${esc(tx.note)}</p>
      ${["savings", "income", "spend", "years"].map((k) => `<label class="small">${tx[k]}: <input data-k="${k}" inputmode="decimal" value="${esc(st[k])}" style="width:7em"></label>`).join(" ")}
      <div><button data-calc>${tx.calc}</button> ${res ? `<button data-save>${tx.save}</button>` : ""}</div>
      ${res ? `<p class="small">${tx.out(res, lang, parseNum(st.years))}</p>` : ""}
      ${saved.length ? `<p class="small muted">${tx.saved}: ${saved.slice(-8).map((x) => `${esc(x.date)} ${num(x.months, lang)}`).join(" · ")}</p>` : ""}${tryBox(lang, tx.tryThis)}`;
    el.querySelectorAll("[data-k]").forEach((x) => (x.oninput = () => (st[x.dataset.k] = x.value)));
    el.querySelector("[data-calc]").onclick = () => { res = runway({ savings: parseNum(st.savings), income: parseNum(st.income), spend: parseNum(st.spend), years: parseNum(st.years) }); draw(); };
    const sv = el.querySelector("[data-save]");
    if (sv) sv.onclick = () => { const a = store.get("runway", []); a.push({ date: today(), months: res.now }); store.set("runway", a.slice(-30)); draw(); };
  };
  draw();
}

// ---------- 5. My money rules (chapters 19–20) ----------
export const RULE_PROMPTS = [
  ["What game am I playing? My time horizon in years:", "Katero igro igram? Moje časovno obzorje v letih:"],
  ["What is ‘enough’ for me (a number or a lifestyle)?", "Kaj je zame »dovolj« (številka ali način življenja)?"],
  ["My room for error: how many months of spending I keep in cash:", "Moj prostor za napako: koliko mesecev porabe imam v gotovini:"],
  ["What I will never do with money (e.g. borrow to invest, risk what I need for what I don't):", "Česa z denarjem nikoli ne bom naredil (npr. zadolžil se za naložbe, tvegal, kar potrebujem, za nekaj, česar ne potrebujem):"],
  ["How I invest, in one sentence I could stick with in a 40 % crash:", "Kako vlagam, v enem stavku, ki bi se ga držal tudi ob 40 % padcu:"],
  ["Which of my beliefs about money come from my own history (when and where I grew up)?", "Katera moja prepričanja o denarju izhajajo iz moje zgodovine (kdaj in kje sem odraščal)?"],
  ["What does money buy me that I value most: time, independence, comfort, status?", "Kaj mi denar kupi, kar najbolj cenim: čas, neodvisnost, udobje, ugled?"],
];
const RULES_T = {
  en: { title: "My money rules (Housel's confessions, your version)", intro: "Housel ends the book by describing his own family's choices, not by giving advice. Write yours. They're for you; nothing is sent anywhere.", save: "Save", copy: "Copy as text", saved: "Saved versions", copied: "Copied.",
    tryThis: ["Write the answers before reading anyone else's rules. Then compare with Housel's: a high savings rate, no debt on the house, a large cash cushion, index funds bought every month.", "Revisit them after a big market fall: did you keep to the sentence in question 5?", "Housel: ‘reasonable’ rules you can keep beat ‘rational’ ones you'll abandon."] },
  sl: { title: "Moja pravila o denarju (Houslove izpovedi, tvoja različica)", intro: "Housel knjigo konča z opisom odločitev svoje družine, ne z nasveti. Napiši svoje. So zate; nič se ne pošilja nikamor.", save: "Shrani", copy: "Kopiraj kot besedilo", saved: "Shranjene različice", copied: "Kopirano.",
    tryThis: ["Odgovore napiši, preden prebereš pravila kogarkoli drugega. Potem jih primerjaj s Houslovimi: visoka stopnja varčevanja, hiša brez dolga, velika gotovinska blazina, indeksni skladi, kupljeni vsak mesec.", "Vrni se k njim po velikem padcu trga: si se držal stavka iz 5. vprašanja?", "Housel: »razumna« pravila, ki se jih lahko držiš, so boljša od »racionalnih«, ki jih boš opustil."] },
};
export function rulesText(answers, lang) {
  return RULE_PROMPTS.map((q, k) => `${k + 1}. ${lang === "sl" ? q[1] : q[0]}\n   ${(answers[k] || "").trim() || "—"}`).join("\n");
}
function mountRules(el, lang) {
  const tx = RULES_T[lang] || RULES_T.en;
  el.classList.add("simw", "toolw", "pom-rules");
  const saved0 = store.get("rules", []);
  let ans = saved0.length ? [...saved0[saved0.length - 1].answers] : RULE_PROMPTS.map(() => "");
  const draw = () => {
    const saved = store.get("rules", []);
    el.innerHTML = `<div class="sim-head"><b>${esc(tx.title)}</b></div><p class="small">${esc(tx.intro)}</p>
      <ol class="small">${RULE_PROMPTS.map((q, k) => `<li>${esc(lang === "sl" ? q[1] : q[0])}<br><textarea data-a="${k}" rows="2" style="width:100%">${esc(ans[k])}</textarea></li>`).join("")}</ol>
      <button data-save>${tx.save}</button> <button data-copy>${tx.copy}</button> <span data-msg class="small"></span>
      ${saved.length ? `<p class="small muted">${tx.saved}: ${saved.slice(-8).map((x) => esc(x.date)).join(" · ")}</p>` : ""}${tryBox(lang, tx.tryThis)}`;
    el.querySelectorAll("[data-a]").forEach((x) => (x.oninput = () => (ans[Number(x.dataset.a)] = x.value)));
    el.querySelector("[data-save]").onclick = () => { const a = store.get("rules", []); a.push({ date: today(), answers: [...ans] }); store.set("rules", a.slice(-20)); draw(); };
    el.querySelector("[data-copy]").onclick = async () => { try { await navigator.clipboard.writeText(rulesText(ans, lang)); el.querySelector("[data-msg]").textContent = tx.copied; } catch { /* clipboard blocked */ } };
  };
  draw();
}

export const POM_TOOLS = {
  luck: { title: { en: LUCK_T.en.title, sl: LUCK_T.sl.title }, mount: mountLuck },
  tails: { title: { en: TAILS_T.en.title, sl: TAILS_T.sl.title }, mount: mountTails },
  ruin: { title: { en: RUIN_T.en.title, sl: RUIN_T.sl.title }, mount: mountRuin },
  runway: { title: { en: RUN_T.en.title, sl: RUN_T.sl.title }, mount: mountRunway },
  rules: { title: { en: RULES_T.en.title, sl: RULES_T.sl.title }, mount: mountRules },
};
