// Interactive simulation widget and static behavior-over-time chart, both driven by models.js.
import { MODELS, run, defaults } from "./models.js";
import { plot, legendHTML, COLORS } from "./plot.js";
import { TOOLS } from "./tools.js";

const T = {
  en: { play: "▶ Play", pause: "❚❚ Pause", reset: "↺ Reset", tryThis: "Try this", dominant: "What's driving it now", missing: "This simulation is not built yet." },
  sl: { play: "▶ Predvajaj", pause: "❚❚ Premor", reset: "↺ Ponastavi", tryThis: "Poskusi", dominant: "Kaj trenutno poganja sistem", missing: "Ta simulacija še ni narejena." },
};
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const seriesOf = (m, res, lang, onlyWiki) => m.series.filter((s) => !onlyWiki || s.wiki)
  .map((s, i) => ({ label: s.label[lang], values: res.series[s.id], axis: onlyWiki ? 1 : s.axis || 1, color: COLORS[i % COLORS.length] }));

// Static chart for an auto:bot block (same numbers as the wiki's Mermaid chart, nicer rendering).
export function mountBot(el, modelId, scenario, lang) {
  const m = MODELS[modelId];
  if (!m) { el.textContent = `[${modelId}?]`; return; }
  const res = run(m, m.scenarios[scenario] || {});
  const series = seriesOf(m, res, lang, true);
  el.innerHTML = `<div class="chart-title">${esc(m.title[lang])}</div><canvas></canvas><div class="legend">${legendHTML(series)}</div>`;
  const draw = () => plot(el.querySelector("canvas"), { t: res.t, series, tMax: m.duration, xLabel: m.time[lang] });
  draw(); new ResizeObserver(draw).observe(el);
}

export function mountSim(el, modelId, lang) {
  const m = MODELS[modelId], tx = T[lang];
  if (!m && TOOLS[modelId]) return TOOLS[modelId].mount(el, lang); // calculators and games (tools.js)
  if (!m) { el.innerHTML = `<p class="muted">${tx.missing}</p>`; return; }
  let p = defaults(m), res = run(m, p), reveal = res.t.length, playing = false, raf = 0;
  el.classList.add("simw");
  el.innerHTML = `
    <div class="sim-head"><b>${esc(m.title[lang])}</b>
      <span class="sim-btns"><button class="primary" data-a="play">${tx.play}</button><button data-a="reset">${tx.reset}</button></span></div>
    <div class="sim-body">
      <div class="sim-controls">${m.params.map((q) => `
        <label>${esc(q.label[lang])} <output data-o="${q.id}">${q.value}</output>
          <input type="range" data-p="${q.id}" min="${q.min}" max="${q.max}" step="${q.step}" value="${q.value}"></label>`).join("")}
      </div>
      <div class="sim-chart"><canvas></canvas><div class="legend"></div></div>
    </div>
    <div class="sim-dom"><span class="muted">${tx.dominant}:</span> <span data-dom></span></div>
    ${m.tryThis ? `<div class="sim-try"><b>${tx.tryThis}</b><ul>${m.tryThis.map((x) => `<li>${esc(x[lang])}</li>`).join("")}</ul></div>` : ""}`;
  const canvas = el.querySelector("canvas"), playBtn = el.querySelector('[data-a="play"]');
  const draw = () => {
    const series = seriesOf(m, res, lang, false);
    el.querySelector(".legend").innerHTML = legendHTML(series);
    plot(canvas, { t: res.t, series, tMax: m.duration, xLabel: m.time[lang], reveal });
    const d = res.dom[Math.max(0, Math.min(reveal, res.t.length) - 1)];
    el.querySelector("[data-dom]").textContent = d ? d[lang] : "";
  };
  const frame = () => {
    reveal = Math.min(res.t.length, reveal + Math.max(1, Math.round(res.t.length / 360)));
    draw();
    if (reveal >= res.t.length) return stop();
    raf = requestAnimationFrame(frame);
  };
  const stop = () => { playing = false; cancelAnimationFrame(raf); playBtn.textContent = tx.play; };
  playBtn.onclick = () => {
    if (playing) return stop();
    if (reveal >= res.t.length) reveal = 1;
    playing = true; playBtn.textContent = tx.pause; raf = requestAnimationFrame(frame);
  };
  el.querySelector('[data-a="reset"]').onclick = () => {
    stop(); p = defaults(m);
    el.querySelectorAll("input[data-p]").forEach((i) => { i.value = p[i.dataset.p]; el.querySelector(`[data-o="${i.dataset.p}"]`).textContent = i.value; });
    res = run(m, p); reveal = 1; draw();
  };
  el.querySelectorAll("input[data-p]").forEach((i) => (i.oninput = () => {
    p[i.dataset.p] = Number(i.value);
    el.querySelector(`[data-o="${i.dataset.p}"]`).textContent = i.value;
    res = run(m, p); draw(); // the whole run is recomputed (Euler), the animation keeps its position
  }));
  draw(); new ResizeObserver(draw).observe(canvas);
}
