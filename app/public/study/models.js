// Stock-and-flow models for the study section ("Thinking in Systems").
// Shared by the browser (interactive simulations) and Node (tools/study/build.mjs, which writes the
// behavior-over-time charts into the wiki). No DOM or Node APIs here.
//
// A model:  params[] (sliders), init(p) → state, step(s, p, t, dt) → flows (and mutates stocks),
//           series[] (what to plot), scenarios{} (named parameter sets used by the wiki charts),
//           dominance(s, flows, p) → which loop dominates right now (shown next to the simulation).
// Integration: Euler, fixed dt.  Numbers are illustrative, chosen to show the characteristic behavior —
// they are not data from the book unless a page says so.

const L = (en, sl) => ({ en, sl });

export const MODELS = {
  bathtub: {
    title: L("Bathtub: one stock, two flows", "Kad: ena zaloga, dva tokova"),
    time: L("minutes", "minute"), duration: 20, dt: 0.05,
    params: [
      { id: "water0", label: L("Water at start (L)", "Voda na začetku (L)"), min: 0, max: 100, step: 5, value: 50 },
      { id: "inflow", label: L("Faucet inflow (L/min)", "Dotok iz pipe (L/min)"), min: 0, max: 10, step: 0.5, value: 5 },
      { id: "outflow", label: L("Drain outflow (L/min)", "Odtok (L/min)"), min: 0, max: 10, step: 0.5, value: 5 },
      { id: "tOn", label: L("Faucet turned on at minute", "Pipa odprta v minuti"), min: 0, max: 15, step: 1, value: 5 },
    ],
    init: (p) => ({ water: p.water0 }),
    step(s, p, t, dt) {
      const inflow = t >= p.tOn ? p.inflow : 0;
      const outflow = Math.min(p.outflow, s.water / dt + inflow); // the drain can't empty more than is there
      s.water = Math.max(0, s.water + (inflow - outflow) * dt);
      return { inflow, outflow };
    },
    series: [
      { id: "water", label: L("Water in tub (L)", "Voda v kadi (L)"), get: (s) => s.water, wiki: true },
      { id: "inflow", label: L("Inflow (L/min)", "Dotok (L/min)"), get: (s, f) => f.inflow, axis: 2 },
      { id: "outflow", label: L("Outflow (L/min)", "Odtok (L/min)"), get: (s, f) => f.outflow, axis: 2 },
    ],
    tryThis: [
      L("Set inflow = outflow: the level freezes wherever it is — dynamic equilibrium.", "Nastavi dotok = odtok: gladina obstane, kjer je — dinamično ravnovesje."),
      L("Set inflow 1 L/min above outflow: the stock rises in a straight line at exactly 1 L/min.", "Nastavi dotok 1 L/min nad odtok: zaloga raste premočrtno, natanko 1 L/min."),
      L("Turn the faucet on later: the tub sinks lower first — the stock remembers what the flows did.", "Pipo odpri kasneje: kad se prej bolj izprazni — zaloga si zapomni, kaj so počeli tokovi."),
    ],
    scenarios: {
      baseline: {},                      // drains 5 min, then inflow = outflow → dynamic equilibrium
      fill: { inflow: 7 },               // inflow > outflow → stock rises
      drain: { inflow: 0 },              // faucet never matters → tub empties
    },
    dominance(s, f) {
      const d = f.inflow - f.outflow;
      if (Math.abs(d) < 1e-9) return L("Inflow = outflow: dynamic equilibrium — the level holds although water keeps moving.",
        "Dotok = odtok: dinamično ravnovesje — gladina stoji, čeprav voda ves čas teče.");
      return d > 0 ? L("Inflow > outflow: the stock rises.", "Dotok > odtok: zaloga raste.")
        : L("Outflow > inflow: the stock falls.", "Odtok > dotok: zaloga pada.");
    },
  },

  commons: {
    title: L("Tragedy of the commons: a shared pasture", "Tragedija skupnega: skupni pašnik"),
    time: L("years", "leta"), duration: 60, dt: 0.05,
    params: [
      { id: "herders", label: L("Number of herders sharing the pasture", "Število pastirjev na pašniku"), min: 1, max: 20, step: 1, value: 10 },
      { id: "regrowth", label: L("Grass regrowth rate (/yr)", "Hitrost obnove trave (/leto)"), min: 0.2, max: 1, step: 0.05, value: 0.5 },
      { id: "quota", label: L("Herd quota (0 = no rule)", "Kvota črede (0 = brez pravila)"), min: 0, max: 100, step: 5, value: 0 },
      { id: "cattle0", label: L("Cattle at start", "Govedo na začetku"), min: 5, max: 60, step: 5, value: 10 },
    ],
    // K: pasture capacity (t of grass); A: below this cover the land erodes and grass can't regrow (model assumption).
    init: (p) => ({ grass: 1000, cattle: p.cattle0 }),
    step(s, p, t, dt) {
      const K = 1000, A = 100, h = 100, intake = 2, upkeep = 0.3, awareness = 2, adjust = 0.4;
      const G = s.grass, C = s.cattle;
      const regrow = p.regrowth * G * (1 - G / K) * Math.min(1, Math.max(-1, (G - A) / A));
      const forage = G / (G + h);                      // share of a full ration each cow gets
      const eaten = Math.min(intake * C * forage, G / dt + regrow);
      // Each herder gets the whole gain of an extra cow but feels only 1/N of the damage to the grass.
      const profit = forage - upkeep - (awareness / p.herders) * (1 - G / K);
      let dC = adjust * C * profit;
      if (p.quota > 0 && C + dC * dt > p.quota) dC = Math.min(dC, (p.quota - C) / dt);
      s.grass = Math.max(0, G + (regrow - eaten) * dt);
      s.cattle = Math.max(0, C + dC * dt);
      return { regrow, eaten, profit };
    },
    series: [
      { id: "grass", label: L("Grass (% of capacity)", "Trava (% zmogljivosti)"), get: (s) => s.grass / 10, wiki: true },
      { id: "cattle", label: L("Cattle (head)", "Govedo (glav)"), get: (s) => s.cattle, wiki: true },
    ],
    tryThis: [
      L("Set herders to 1 (privatised pasture): the owner feels the whole loss, and the herd settles below capacity.", "Nastavi 1 pastirja (zasebni pašnik): lastnik čuti vso izgubo, čreda se ustali pod zmogljivostjo."),
      L("Raise herders to 20: the shared signal gets weaker, the overshoot gets bigger and the collapse comes sooner.", "Povečaj na 20 pastirjev: skupni signal oslabi, preseganje je večje, propad pride prej."),
      L("Keep 10 herders and set a quota of 45: 'mutual coercion, mutually agreed upon' keeps the pasture healthy.", "Ostani pri 10 pastirjih in nastavi kvoto 45: dogovorjena omejitev ohrani pašnik zdrav."),
      L("Try a quota of 90: a rule that is too loose is no rule — the pasture still collapses.", "Poskusi kvoto 90: preohlapno pravilo ni pravilo — pašnik vseeno propade."),
    ],
    scenarios: {
      baseline: {},                 // 10 herders: weak shared feedback → overshoot and collapse
      private: { herders: 1 },      // one owner feels the whole loss → settles below capacity
      regulated: { quota: 45 },     // "mutual coercion, mutually agreed upon" → sustainable
    },
    dominance(s, f, p) {
      if (f.profit > 0.05) return L("R: more cattle → more income → more cattle. The grass limit (B) is felt only weakly — each herder carries 1/" + p.herders + " of the damage.",
        "R: več goveda → več dohodka → več goveda. Mejo trave (B) vsak pastir čuti le šibko — nosi 1/" + p.herders + " škode.");
      if (f.profit < -0.05) return L("B: the grass is gone, forage per cow collapses, herds shrink — the balancing loop wins, too late.",
        "B: trave ni več, krme na kravo zmanjka, črede se krčijo — uravnoteževalna zanka zmaga, a prepozno.");
      return L("Loops roughly balanced: the herd holds steady.", "Zanki sta približno v ravnovesju: čreda je stabilna.");
    },
  },
};

export function defaults(model) {
  return Object.fromEntries(model.params.map((x) => [x.id, x.value]));
}

// Run a model to the end. Returns { t: [...], series: { id: [...] }, notes: [dominance text per sample] }.
export function run(model, params = {}, { samples = 400 } = {}) {
  const p = { ...defaults(model), ...params };
  const s = model.init(p);
  const steps = Math.round(model.duration / model.dt);
  const every = Math.max(1, Math.floor(steps / samples));
  const out = { t: [], series: Object.fromEntries(model.series.map((x) => [x.id, []])), dom: [] };
  let flows = model.step({ ...s }, p, 0, model.dt); // flows at t=0, computed on a copy (the real state is not advanced)
  for (let i = 0; i <= steps; i++) {
    const t = i * model.dt;
    if (i % every === 0 || i === steps) {
      out.t.push(+t.toFixed(4));
      for (const x of model.series) out.series[x.id].push(x.get(s, flows, p));
      if (model.dominance) out.dom.push(model.dominance(s, flows, p));
    }
    if (i < steps) flows = model.step(s, p, t, model.dt);
  }
  return out;
}

