// Tiny canvas line chart for behavior-over-time graphs and simulations (no dependencies).
// plot(canvas, { t, series: [{ label, values, color, axis }], tMax, xLabel, reveal })
//   axis 2 → right-hand scale (e.g. flows next to a stock). reveal = number of points drawn (animation).
export const COLORS = ["#2f6f8f", "#c0632d", "#3d7a4a", "#8a6d1f", "#7a4a8f"];

// Round tick step (1, 2, 2.5 or 5 × 10^k) giving about `n` intervals.
const niceStep = (max, n = 5) => {
  const raw = max / n, m = 10 ** Math.floor(Math.log10(raw || 1));
  return [1, 2, 2.5, 5, 10].map((k) => k * m).find((s) => s >= raw) || 10 * m;
};
// Axis maximum = smallest whole number of round steps that covers the data.
const niceMax = (v) => { if (!(v > 0)) return 1; const s = niceStep(v); return Math.ceil(v / s - 1e-9) * s; };
const ticks = (max) => { const s = niceStep(max); const out = []; for (let v = 0; v <= max + 1e-9; v += s) out.push(v); return out; };
const fmt = (v) => String(+v.toFixed(Math.abs(v) >= 100 ? 0 : 2));

export function plot(canvas, { t, series, tMax, xLabel = "", reveal = Infinity }) {
  const css = getComputedStyle(document.documentElement);
  const ink = css.getPropertyValue("--ink").trim() || "#222", muted = css.getPropertyValue("--muted").trim() || "#777";
  const line = css.getPropertyValue("--line").trim() || "#ddd";
  const dpr = window.devicePixelRatio || 1;
  const W = canvas.clientWidth || 600, H = canvas.clientHeight || 300;
  canvas.width = W * dpr; canvas.height = H * dpr;
  const g = canvas.getContext("2d");
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.clearRect(0, 0, W, H);
  const has2 = series.some((s) => s.axis === 2);
  const pad = { l: 46, r: has2 ? 46 : 14, t: 10, b: 36 };
  const w = W - pad.l - pad.r, h = H - pad.t - pad.b;
  const max1 = niceMax(Math.max(0, ...series.filter((s) => s.axis !== 2).flatMap((s) => s.values)));
  const max2 = niceMax(Math.max(0, ...series.filter((s) => s.axis === 2).flatMap((s) => s.values)));
  const X = (x) => pad.l + (x / tMax) * w;
  const Y = (y, ax) => pad.t + h - (Math.max(0, y) / (ax === 2 ? max2 : max1)) * h;

  g.font = "11px system-ui, sans-serif"; g.lineWidth = 1;
  // grid + left axis
  g.textAlign = "right"; g.textBaseline = "middle";
  for (const v of ticks(max1)) {
    g.strokeStyle = line; g.beginPath(); g.moveTo(pad.l, Y(v, 1)); g.lineTo(pad.l + w, Y(v, 1)); g.stroke();
    g.fillStyle = muted; g.fillText(fmt(v), pad.l - 6, Y(v, 1));
  }
  if (has2) { g.textAlign = "left"; for (const v of ticks(max2)) g.fillText(fmt(v), pad.l + w + 6, Y(v, 2)); }
  // x axis
  g.textAlign = "center"; g.textBaseline = "top";
  const step = niceStep(tMax, 8);
  for (let x = 0; x <= tMax + 1e-9; x += step) { g.fillStyle = muted; g.fillText(fmt(x), X(x), pad.t + h + 6); }
  g.fillText(xLabel, pad.l + w / 2, pad.t + h + 20);
  g.strokeStyle = muted; g.beginPath(); g.moveTo(pad.l, pad.t + h); g.lineTo(pad.l + w, pad.t + h); g.stroke();

  // lines
  const n = Math.min(reveal, t.length);
  series.forEach((s, i) => {
    g.strokeStyle = s.color || COLORS[i % COLORS.length]; g.lineWidth = s.axis === 2 ? 1.5 : 2.4;
    g.setLineDash(s.axis === 2 ? [5, 4] : []);
    g.beginPath();
    for (let k = 0; k < n; k++) { const px = X(t[k]), py = Y(s.values[k], s.axis); k ? g.lineTo(px, py) : g.moveTo(px, py); }
    g.stroke();
  });
  g.setLineDash([]);
  if (n > 0 && n < t.length) { // time cursor
    g.strokeStyle = ink; g.globalAlpha = 0.25; g.beginPath(); g.moveTo(X(t[n - 1]), pad.t); g.lineTo(X(t[n - 1]), pad.t + h); g.stroke(); g.globalAlpha = 1;
  }
}

export function legendHTML(series) {
  return series.map((s, i) => `<span class="lg"><i style="background:${s.color || COLORS[i % COLORS.length]}${s.axis === 2 ? ";height:2px" : ""}"></i>${s.label}${s.axis === 2 ? " ⟶" : ""}</span>`).join("");
}
