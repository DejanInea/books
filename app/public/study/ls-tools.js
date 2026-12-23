// Practice tool for "Lifespan" (David A. Sinclair, Matthew D. LaPlante). Same contract as tools.js:
// a tool is { title: {en, sl}, mount(el, lang) }, embedded in a page with  > [!sim] id.
// The evidence grades are Claude's assessment of the published literature (as of 2026), not Sinclair's.
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const tryBox = (lang, items) => `<div class="sim-try"><b>${lang === "sl" ? "Poskusi" : "Try this"}</b><ul>${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`;

// Evidence levels: 0 = none or negative, 1 = weak or mixed, 2 = moderate, 3 = strong.
// Columns: model organisms (yeast, worms, flies), mouse lifespan, human observational, human trials on biomarkers, human trials on disease or death.
export const LEVELS = ["model", "mice", "obs", "rctBio", "rctHard"];
export const INTERVENTIONS = [
  { id: "cr", kind: "life", en: "Calorie restriction", sl: "Kalorična restrikcija", g: [3, 3, 1, 2, 0], page: "interventions/eating-less" },
  { id: "if", kind: "life", en: "Intermittent fasting / time-restricted eating", sl: "Občasni post / časovno omejeno prehranjevanje", g: [2, 2, 1, 1, 0], page: "interventions/eating-less" },
  { id: "protein", kind: "life", en: "Less (animal) protein, methionine restriction", sl: "Manj (živalskih) beljakovin, omejitev metionina", g: [2, 2, 1, 1, 0], page: "interventions/protein-and-mtor" },
  { id: "exercise", kind: "life", en: "Exercise (incl. high intensity)", sl: "Gibanje (tudi visoke intenzivnosti)", g: [2, 2, 3, 3, 1], page: "interventions/exercise-cold-heat" },
  { id: "cold", kind: "life", en: "Cold exposure", sl: "Izpostavljenost mrazu", g: [1, 1, 1, 1, 0], page: "interventions/exercise-cold-heat" },
  { id: "sauna", kind: "life", en: "Sauna / heat", sl: "Savna / vročina", g: [1, 0, 2, 1, 0], page: "interventions/exercise-cold-heat" },
  { id: "rapa", kind: "drug", en: "Rapamycin", sl: "Rapamicin", g: [3, 3, 0, 1, 0], page: "interventions/rapamycin" },
  { id: "met", kind: "drug", en: "Metformin", sl: "Metformin", g: [2, 1, 2, 1, 0], page: "interventions/metformin" },
  { id: "nad", kind: "drug", en: "NAD⁺ boosters (NR, NMN)", sl: "Spodbujevalci NAD⁺ (NR, NMN)", g: [2, 1, 0, 1, 0], page: "interventions/nad-boosters" },
  { id: "resv", kind: "drug", en: "Resveratrol", sl: "Resveratrol", g: [2, 1, 0, 1, 0], page: "interventions/resveratrol" },
  { id: "seno", kind: "drug", en: "Senolytics (dasatinib + quercetin, fisetin)", sl: "Senolitiki (dasatinib + kvercetin, fisetin)", g: [2, 2, 0, 1, 0], page: "interventions/senolytics" },
  { id: "osk", kind: "future", en: "Partial reprogramming (OSK)", sl: "Delno reprogramiranje (OSK)", g: [2, 2, 0, 0, 0], page: "concepts/partial-reprogramming" },
];
// Weighted score: human evidence counts more (weights 1, 1, 2, 3, 4; maximum 3·11 = 33).
const W = [1, 1, 2, 3, 4];
export const score = (g) => g.reduce((s, x, i) => s + x * W[i], 0);
export function ranked(filter = "all") {
  return INTERVENTIONS.filter((x) => filter === "all" || x.kind === filter).map((x) => ({ ...x, score: score(x.g) })).sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
}

const EV_T = {
  en: {
    title: "The evidence ladder: how far up does each intervention get?",
    intro: "Each row is an intervention from Lifespan, each column a rung of evidence. The higher the rung, the closer to you. Grades are Claude's assessment of the literature, not Sinclair's; they are not medical advice.",
    cols: ["Yeast, worms, flies", "Mouse lifespan", "Human observational", "Human trials: biomarkers", "Human trials: disease or death"],
    lv: ["none / negative", "weak or mixed", "moderate", "strong"], score: "Score", filter: "Show", all: "all", life: "lifestyle", drug: "molecules", future: "future",
    summary: (top, hard) => `Highest on the ladder: <b>${top}</b>. With any trial evidence on disease or death in humans: <b>${hard || "none"}</b>.`,
    tryThis: ["Sort the molecules only: rapamycin scores highest in animals, yet no molecule has human trial evidence on disease or death.", "Compare exercise with calorie restriction: the strongest animal evidence (calorie restriction) is not the strongest human evidence (exercise).", "For any claim in the book, ask which column it belongs in before you ask whether it's true."],
  },
  sl: {
    title: "Lestvica dokazov: kako visoko pride vsak ukrep?",
    intro: "Vsaka vrstica je ukrep iz knjige Lifespan, vsak stolpec stopnica dokazov. Višja kot je stopnica, bližje je tebi. Ocene so Claudova ocena literature, ne Sinclairjeva; niso zdravniški nasvet.",
    cols: ["Kvasovke, črvi, muhe", "Življenjska doba miši", "Opazovalne študije pri ljudeh", "Poskusi pri ljudeh: biooznačevalci", "Poskusi pri ljudeh: bolezen ali smrt"],
    lv: ["ni / negativno", "šibko ali mešano", "zmerno", "močno"], score: "Ocena", filter: "Prikaži", all: "vse", life: "življenjski slog", drug: "molekule", future: "prihodnost",
    summary: (top, hard) => `Najvišje na lestvici: <b>${top}</b>. S kakršnimi koli dokazi iz poskusov pri ljudeh o bolezni ali smrti: <b>${hard || "nobeden"}</b>.`,
    tryThis: ["Prikaži le molekule: rapamicin ima najmočnejše dokaze pri živalih, a nobena molekula nima dokazov iz poskusov pri ljudeh o bolezni ali smrti.", "Primerjaj gibanje s kalorično restrikcijo: najmočnejši dokazi pri živalih (kalorična restrikcija) niso najmočnejši pri ljudeh (gibanje).", "Pri vsaki trditvi v knjigi najprej vprašaj, v kateri stolpec spada, šele nato, ali drži."],
  },
};
const COLORS = ["#e8e8e8", "#f3d9a4", "#a9d3b5", "#3d7a4a"];

function mountEvidence(el, lang) {
  const tx = EV_T[lang] || EV_T.en;
  el.classList.add("simw", "toolw", "ls-evidence");
  let filter = "all";
  const draw = () => {
    const rows = ranked(filter);
    const top = rows.length ? (lang === "sl" ? rows[0].sl : rows[0].en) : "—";
    const hard = rows.filter((x) => x.g[4] > 0).map((x) => (lang === "sl" ? x.sl : x.en)).join(", ");
    el.innerHTML = `<div class="sim-head"><b>${esc(tx.title)}</b><span class="sim-btns">${tx.filter}: ${["all", "life", "drug", "future"].map((f) => `<button data-f="${f}" class="${f === filter ? "on" : ""}">${esc(tx[f])}</button>`).join(" ")}</span></div>
      <p class="small">${esc(tx.intro)}</p>
      <div style="overflow-x:auto"><table class="small"><thead><tr><th></th>${tx.cols.map((c) => `<th>${esc(c)}</th>`).join("")}<th>${tx.score}</th></tr></thead><tbody>
      ${rows.map((x) => `<tr><td>${esc(lang === "sl" ? x.sl : x.en)}</td>${x.g.map((v) => `<td title="${esc(tx.lv[v])}" style="background:${COLORS[v]};color:${v === 3 ? "#fff" : "#222"};text-align:center">${v}</td>`).join("")}<td style="text-align:center"><b>${x.score}</b></td></tr>`).join("")}
      </tbody></table></div>
      <p class="small">${tx.lv.map((l, i) => `<span style="display:inline-block;width:.9em;height:.9em;background:${COLORS[i]};border:1px solid #ccc;vertical-align:middle"></span> ${i} = ${esc(l)}`).join(" · ")}</p>
      <p class="small" data-sum>${tx.summary(esc(top), esc(hard))}</p>${tryBox(lang, tx.tryThis)}`;
    el.querySelectorAll("[data-f]").forEach((b) => (b.onclick = () => { filter = b.dataset.f; draw(); }));
  };
  draw();
}

export const LS_TOOLS = {
  evidence: { title: { en: EV_T.en.title, sl: EV_T.sl.title }, mount: mountEvidence },
};
