// Tools for Plato's "Republic" (Država). Same contract as tools.js:
// a tool is { title: {en, sl}, mount(el, lang) }, embedded in a page with  > [!sim] id.
// soul: the image of the soul (588b–e) and the five types of man (Books VIII–IX).
// line: the divided line (509d–511e) — whatever the ratio, the two middle segments come out equal.
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const tryBox = (lang, items) => `<div class="sim-try"><b>${lang === "sl" ? "Poskusi" : "Try this"}</b><ul>${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`;
const slider = (id, label, min, max, step, value) =>
  `<label>${esc(label)} <output data-o="${id}">${value}</output><input type="range" data-p="${id}" min="${min}" max="${max}" step="${step}" value="${value}"></label>`;

// ---------- soul ----------
// Which element rules the soul decides the type (Book VIII–IX). Rank = Plato's order of happiness (580b–c).
export const TYPES = [
  { k: "reason", rank: 1, en: ["aristocratic (kingly) man", "aristocracy", "loves wisdom and truth"], sl: ["aristokratski (kraljevski) človek", "aristokracija", "ljubi modrost in resnico"] },
  { k: "honour", rank: 2, en: ["timocratic man", "timocracy", "loves honour and victory"], sl: ["timokratski človek", "timokracija", "ljubi čast in zmago"] },
  { k: "money", rank: 3, en: ["oligarchic man", "oligarchy", "loves money; keeps his other desires in check only to save"], sl: ["oligarhični človek", "oligarhija", "ljubi denar; druge želje brzda le zato, da varčuje"] },
  { k: "free", rank: 4, en: ["democratic man", "democracy", "treats every desire as equal and follows whichever comes along"], sl: ["demokratični človek", "demokracija", "vse želje ima za enakovredne in sledi tisti, ki pride"] },
  { k: "lawless", rank: 5, en: ["tyrannical man", "tyranny", "is ruled by one master passion; the lawless desires of dreams come out by day"], sl: ["tiranski človek", "tiranija", "vlada mu ena sama gospodovalna strast; brezzakonske želje iz sanj pridejo na dan"] },
];
export function classify(v) {
  // v: { reason, honour, money, free, lawless } in 0..10. The ruling element is the strongest; ties go to the better type.
  let best = TYPES[0];
  for (const t of TYPES) if (v[t.k] > v[best.k]) best = t;
  return best;
}

const SOUL_T = {
  en: {
    title: "The image of the soul: man, lion and many-headed beast",
    sl: ["Reason (wisdom, truth)", "Spirit (honour, victory)", "Necessary desires (money, saving)", "Unnecessary desires (variety, \"freedom\")", "Lawless desires (the dreams of 571c–d)"],
    man: "man (reason)", lion: "lion (spirit)", beast: "many-headed beast (desires)",
    rules: "Ruling element", type: "Type of soul", city: "Matching constitution", rank: "Plato's rank of happiness",
    of5: "of 5", motto: "This soul",
    presets: "Types", p: ["philosopher", "timocrat", "oligarch", "democrat", "tyrant"],
    note: "Plato's third proof: the king lives 729 times more pleasantly than the tyrant (9³, 587e).",
    tryThis: ["Start from the philosopher, then raise spirit above reason: the man becomes a timocrat. Book VIII tells this as a son who sees his father slighted (549c–550b).", "Make all three kinds of desire roughly equal and higher than reason: that is the democratic man, who lets each desire rule in turn (561a–d).", "Watch the picture: in the just soul the man is largest and tames the lion as an ally against the beast (589a–b). In the tyrant the beast swallows both.", "Justice for Plato is not one slider but the order between them: each part doing its own work (443c–444a)."],
  },
  sl: {
    title: "Podoba duše: človek, lev in mnogoglava zver",
    sl: ["Razum (modrost, resnica)", "Srčnost (čast, zmaga)", "Nujne želje (denar, varčevanje)", "Nenujne želje (raznolikost, »svoboda«)", "Brezzakonske želje (sanje iz 571c–d)"],
    man: "človek (razum)", lion: "lev (srčnost)", beast: "mnogoglava zver (želje)",
    rules: "Vladajoči del", type: "Tip duše", city: "Ustrezna ureditev", rank: "Platonov red sreče",
    of5: "od 5", motto: "Ta duša",
    presets: "Tipi", p: ["filozof", "timokrat", "oligarh", "demokrat", "tiran"],
    note: "Platonov tretji dokaz: kralj živi 729-krat prijetneje kot tiran (9³, 587e).",
    tryThis: ["Začni pri filozofu, nato dvigni srčnost nad razum: človek postane timokrat. VIII. knjiga to pripoveduje kot sina, ki vidi, da očeta zapostavljajo (549c–550b).", "Vse tri vrste želja nastavi približno enako in više od razuma: to je demokratični človek, ki pusti vsaki želji, da vlada po vrsti (561a–d).", "Opazuj sliko: v pravični duši je človek največji in si leva pridobi za zaveznika proti zveri (589a–b). Pri tiranu zver pogoltne oba.", "Pravičnost pri Platonu ni en drsnik, temveč red med njimi: vsak del opravlja svoje delo (443c–444a)."],
  },
};
const PRESETS = [
  { reason: 9, honour: 6, money: 2, free: 1, lawless: 0 },
  { reason: 4, honour: 9, money: 5, free: 2, lawless: 0 },
  { reason: 3, honour: 3, money: 9, free: 2, lawless: 1 },
  { reason: 3, honour: 4, money: 6, free: 7, lawless: 4 },
  { reason: 1, honour: 3, money: 4, free: 5, lawless: 10 },
];

function mountSoul(el, lang) {
  const tx = SOUL_T[lang] || SOUL_T.en;
  const keys = ["reason", "honour", "money", "free", "lawless"];
  const v = { ...PRESETS[0] };
  el.classList.add("simw", "toolw", "rep-soul");
  el.innerHTML = `
    <div class="sim-head"><b>${esc(tx.title)}</b><span class="sim-btns">${esc(tx.presets)}: ${tx.p.map((n, i) => `<button class="small ghost" data-pre="${i}">${esc(n)}</button>`).join(" ")}</span></div>
    <div class="sim-body">
      <div class="sim-controls">${keys.map((k, i) => slider(k, tx.sl[i], 0, 10, 1, v[k])).join("")}</div>
      <div>
        <svg viewBox="0 0 300 150" style="width:100%;max-width:420px" data-pic></svg>
        <table class="small"><tbody>
          <tr><td>${esc(tx.rules)}</td><td><b data-o2="rules"></b></td></tr>
          <tr><td>${esc(tx.type)}</td><td><b data-o2="type"></b></td></tr>
          <tr><td>${esc(tx.city)}</td><td><b data-o2="city"></b></td></tr>
          <tr><td>${esc(tx.rank)}</td><td><b data-o2="rank"></b></td></tr>
          <tr><td>${esc(tx.motto)}</td><td data-o2="motto"></td></tr>
        </tbody></table>
        <p class="small muted">${esc(tx.note)}</p>
      </div>
    </div>${tryBox(lang, tx.tryThis)}`;
  const set = (k, x) => (el.querySelector(`[data-o2="${k}"]`).textContent = x);
  const draw = () => {
    const t = classify(v), L = t[lang] || t.en;
    set("rules", tx.sl[keys.indexOf(t.k)]); set("type", L[0]); set("city", L[1]); set("rank", `${t.rank} ${tx.of5}`); set("motto", L[2]);
    const man = 10 + v.reason * 3, lion = 10 + v.honour * 3, beast = 10 + (v.money + v.free + v.lawless) * 1.6;
    const heads = Math.max(1, Math.round((v.money + v.free + v.lawless) / 3));
    const circ = (x, r, fill, label) => `<circle cx="${x}" cy="75" r="${r.toFixed(1)}" fill="${fill}" opacity=".85"/><text x="${x}" y="${(75 + r + 12).toFixed(0)}" font-size="9" text-anchor="middle">${esc(label)}</text>`;
    const headsSvg = Array.from({ length: heads }, (_, i) => { const a = Math.PI * (0.15 + (0.7 * i) / Math.max(1, heads - 1)); return `<circle cx="${(240 - Math.cos(a) * (beast + 6)).toFixed(1)}" cy="${(75 - Math.sin(a) * (beast + 6)).toFixed(1)}" r="4" fill="#b03a48"/>`; }).join("");
    el.querySelector("[data-pic]").innerHTML = circ(55, man, "#2f6f8f", tx.man) + circ(140, lion, "#c0632d", tx.lion) + circ(240, beast, "#b03a48", tx.beast) + headsSvg;
  };
  el.querySelectorAll("[data-p]").forEach((inp) => (inp.oninput = () => { v[inp.dataset.p] = +inp.value; el.querySelector(`[data-o="${inp.dataset.p}"]`).textContent = inp.value; draw(); }));
  el.querySelectorAll("[data-pre]").forEach((b) => (b.onclick = () => {
    Object.assign(v, PRESETS[+b.dataset.pre]);
    for (const k of keys) { el.querySelector(`[data-p="${k}"]`).value = v[k]; el.querySelector(`[data-o="${k}"]`).textContent = v[k]; }
    draw();
  }));
  draw();
}

// ---------- line ----------
// Divide a line in the ratio k (intelligible : visible), then divide each part in the same ratio (509d–e).
// With total 1: A (images) = 1/(1+k)², B (things) = k/(1+k)², C (thought) = k/(1+k)², D (understanding) = k²/(1+k)².
export function segments(k) {
  const q = (1 + k) ** 2;
  return { A: 1 / q, B: k / q, C: k / q, D: (k * k) / q };
}
const LINE_T = {
  en: {
    title: "The divided line: four kinds of object, four states of mind",
    ratio: "Ratio of each upper part to the lower one (k)", show: "Show",
    objects: "objects", states: "states of mind", cave: "the cave",
    seg: {
      A: ["Images: shadows, reflections", "Imagination (eikasia)", "Shadows on the wall"],
      B: ["Visible things: animals, plants, artefacts", "Belief (pistis)", "The statues carried behind the prisoners"],
      C: ["Mathematical objects (reasoned from hypotheses, with diagrams)", "Thought (dianoia)", "Reflections of things outside"],
      D: ["Forms, up to the Good (no hypotheses, no images)", "Understanding (noesis)", "The things themselves and the sun"],
    },
    visible: "VISIBLE (opinion, doxa)", intel: "INTELLIGIBLE (knowledge)",
    eq: (b, c) => `Middle segments: B = ${b}, C = ${c}. They are always equal.`,
    tryThis: ["Move the ratio: the line changes, but B and C stay equal. Plato never mentions this; it follows from his instructions, and commentators have argued about it ever since.", "Set k to 1: all four segments are equal and the line no longer ranks anything. The inequality carries the meaning: more clarity and truth higher up (511e).", "Switch to \"the cave\": Book VII retells the line as a story. Each stage of the prisoner's ascent matches one segment (517a–b)."],
  },
  sl: {
    title: "Razdeljena črta: štiri vrste predmetov, štiri stanja duha",
    ratio: "Razmerje vsakega zgornjega dela proti spodnjemu (k)", show: "Prikaži",
    objects: "predmeti", states: "stanja duha", cave: "votlina",
    seg: {
      A: ["Podobe: sence, odsevi", "Domišljija (eikasia)", "Sence na steni"],
      B: ["Vidne stvari: živali, rastline, izdelki", "Verjetje (pistis)", "Kipi, ki jih nosijo za jetniki"],
      C: ["Matematični predmeti (sklepanje iz predpostavk, z risbami)", "Razumsko mišljenje (dianoia)", "Odsevi stvari zunaj"],
      D: ["Ideje, vse do dobrega (brez predpostavk, brez podob)", "Umevanje (noesis)", "Stvari same in sonce"],
    },
    visible: "VIDNO (mnenje, doxa)", intel: "UMLJIVO (spoznanje)",
    eq: (b, c) => `Srednja dela: B = ${b}, C = ${c}. Vedno sta enaka.`,
    tryThis: ["Premikaj razmerje: črta se spreminja, B in C pa ostaneta enaka. Platon tega ne omeni; sledi iz njegovih navodil in o tem se razlagalci prepirajo še danes.", "Nastavi k na 1: vsi štirje deli so enaki in črta ničesar več ne razvršča. Pomen nosi neenakost: višje je več jasnosti in resnice (511e).", "Preklopi na »votlina«: VII. knjiga črto ponovi kot zgodbo. Vsaka stopnja jetnikovega vzpona ustreza enemu delu (517a–b)."],
  },
};
const SEG_COL = { A: "#e3ddd2", B: "#e8b89a", C: "#a9c8d8", D: "#2f6f8f" };

function mountLine(el, lang) {
  const tx = LINE_T[lang] || LINE_T.en;
  const pc = (x) => (x * 100).toFixed(1).replace(".", lang === "sl" ? "," : ".") + " %";
  let k = 2, mode = 0;
  el.classList.add("simw", "toolw", "rep-line");
  el.innerHTML = `
    <div class="sim-head"><b>${esc(tx.title)}</b><span class="sim-btns">${esc(tx.show)}: ${[tx.objects, tx.states, tx.cave].map((n, i) => `<button class="small ghost" data-m="${i}">${esc(n)}</button>`).join(" ")}</span></div>
    <div class="sim-body">
      <div class="sim-controls">${slider("k", tx.ratio, 1, 4, 0.1, k)}<p class="small" data-eq></p></div>
      <svg viewBox="0 0 420 330" style="width:100%;max-width:520px" data-svg></svg>
    </div>${tryBox(lang, tx.tryThis)}`;
  const draw = () => {
    const s = segments(k), H = 300, x = 40;
    let y = 315, out = "";
    for (const key of ["A", "B", "C", "D"]) {
      const h = s[key] * H; y -= h;
      out += `<rect x="${x}" y="${y.toFixed(1)}" width="26" height="${h.toFixed(1)}" fill="${SEG_COL[key]}" stroke="#555"/>`;
      out += `<text x="${x + 13}" y="${(y + h / 2 + 4).toFixed(1)}" font-size="11" text-anchor="middle" fill="${key === "D" ? "#fff" : "#222"}">${key}</text>`;
      out += `<text x="${x + 36}" y="${(y + h / 2 + 4).toFixed(1)}" font-size="10.5">${esc(tx.seg[key][mode])} · ${pc(s[key])}</text>`;
    }
    const vis = (s.A + s.B) * H;
    out += `<text x="12" y="${(315 - vis / 2).toFixed(0)}" font-size="9" transform="rotate(-90 12 ${(315 - vis / 2).toFixed(0)})" text-anchor="middle">${esc(tx.visible)}</text>`;
    out += `<text x="12" y="${(15 + (H - vis) / 2).toFixed(0)}" font-size="9" transform="rotate(-90 12 ${(15 + (H - vis) / 2).toFixed(0)})" text-anchor="middle">${esc(tx.intel)}</text>`;
    el.querySelector("[data-svg]").innerHTML = out;
    el.querySelector("[data-eq]").textContent = tx.eq(pc(s.B), pc(s.C));
    el.querySelectorAll("[data-m]").forEach((b) => b.classList.toggle("on", +b.dataset.m === mode));
  };
  el.querySelector('[data-p="k"]').oninput = (e) => { k = +e.target.value; el.querySelector('[data-o="k"]').textContent = lang === "sl" ? String(k).replace(".", ",") : k; draw(); };
  el.querySelectorAll("[data-m]").forEach((b) => (b.onclick = () => { mode = +b.dataset.m; draw(); }));
  draw();
}

export const REP_TOOLS = {
  soul: { title: { en: SOUL_T.en.title, sl: SOUL_T.sl.title }, mount: mountSoul },
  line: { title: { en: LINE_T.en.title, sl: LINE_T.sl.title }, mount: mountLine },
};
