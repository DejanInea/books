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

  thermostat: {
    title: L("Thermostat: two competing balancing loops", "Termostat: dve tekmujoči uravnoteževalni zanki"),
    time: L("hours", "ure"), duration: 24, dt: 0.02,
    params: [
      { id: "setpoint", label: L("Thermostat setting (°C)", "Nastavitev termostata (°C)"), min: 10, max: 25, step: 1, value: 18 },
      { id: "outside", label: L("Outside temperature (°C)", "Zunanja temperatura (°C)"), min: -15, max: 20, step: 1, value: 10 },
      { id: "leak", label: L("Heat loss (insulation), share of gap per hour", "Toplotne izgube (izolacija), delež razlike na uro"), min: 0.01, max: 0.3, step: 0.01, value: 0.1 },
      { id: "gain", label: L("Furnace response (°C/h per °C of gap)", "Odziv peči (°C/h na °C razlike)"), min: 0.1, max: 2, step: 0.1, value: 0.6 },
      { id: "temp0", label: L("Room temperature at start (°C)", "Temperatura sobe na začetku (°C)"), min: -5, max: 25, step: 1, value: 10 },
    ],
    init: (p) => ({ temp: p.temp0 }),
    step(s, p, t, dt) {
      const maxHeat = 5; // furnace capacity, °C per hour
      const heat = Math.min(maxHeat, Math.max(0, p.gain * (p.setpoint - s.temp)));   // B1: furnace closes the gap to the setting
      const loss = p.leak * (s.temp - p.outside);                                      // B2: room drifts toward outside
      s.temp += (heat - loss) * dt;
      return { heat, loss };
    },
    series: [
      { id: "temp", label: L("Room temperature (°C)", "Temperatura sobe (°C)"), get: (s) => s.temp, wiki: true },
      { id: "set", label: L("Thermostat setting (°C)", "Nastavitev termostata (°C)"), get: (s, f, p) => p.setpoint, wiki: true },
      { id: "heat", label: L("Furnace heat in (°C/h)", "Dovod toplote (°C/h)"), get: (s, f) => f.heat, axis: 2 },
      { id: "loss", label: L("Heat loss (°C/h)", "Izgube toplote (°C/h)"), get: (s, f) => f.loss, axis: 2 },
    ],
    tryThis: [
      L("Look closely: the room settles below the setting. While the furnace corrects, heat keeps leaking out — the two balancing loops meet in between.", "Poglej natančno: soba se ustali pod nastavitvijo. Medtem ko peč popravlja, toplota uhaja — zanki se srečata nekje vmes."),
      L("Drop the outside temperature to −10 °C: the gap below the setting grows. The leak loop got stronger.", "Znižaj zunanjo temperaturo na −10 °C: zaostanek za nastavitvijo se poveča. Zanka izgub se je okrepila."),
      L("Improve insulation (heat loss 0.02): the room gets almost exactly to the setting.", "Izboljšaj izolacijo (izgube 0,02): soba doseže skoraj natanko nastavitev."),
      L("Set the outside to −15 °C and heat loss to 0.3: the furnace hits its maximum and can't win.", "Nastavi zunaj −15 °C in izgube 0,3: peč doseže svoj maksimum in ne zmore."),
    ],
    scenarios: { baseline: {}, cold: { outside: -5 }, insulated: { leak: 0.03 } },
    dominance(s, f, p) {
      if (f.heat >= 4.999) return L("B1 at its limit: the furnace runs flat out and still loses to the leak.", "B1 na meji: peč dela s polno močjo in še vedno izgublja proti izgubam.");
      if (Math.abs(f.heat - f.loss) < 0.02) return L("B1 and B2 balanced: heat in = heat out, settled " + (p.setpoint - s.temp).toFixed(1) + " °C below the setting.",
        "B1 in B2 v ravnovesju: dovod = izgube, ustaljeno " + (p.setpoint - s.temp).toFixed(1) + " °C pod nastavitvijo.");
      return f.heat > f.loss ? L("B1 (furnace) dominates: the room warms toward the setting.", "Prevladuje B1 (peč): soba se segreva proti nastavitvi.")
        : L("B2 (heat loss) dominates: the room cools toward the outside temperature.", "Prevladuje B2 (izgube): soba se ohlaja proti zunanji temperaturi.");
    },
  },

  population: {
    title: L("Population: a reinforcing and a balancing loop", "Prebivalstvo: krepilna in uravnoteževalna zanka"),
    time: L("years", "leta"), duration: 100, dt: 0.1,
    params: [
      { id: "birth", label: L("Birth rate (per person per year, %)", "Rodnost (na osebo na leto, %)"), min: 0, max: 4, step: 0.1, value: 2.1 },
      { id: "death", label: L("Death rate (per person per year, %)", "Smrtnost (na osebo na leto, %)"), min: 0, max: 4, step: 0.1, value: 0.9 },
      { id: "transition", label: L("Birth rate falls as population grows (strength)", "Rodnost pada z rastjo prebivalstva (moč)"), min: 0, max: 3, step: 0.1, value: 0 },
      { id: "pop0", label: L("Population at start (billions)", "Prebivalstvo na začetku (milijarde)"), min: 1, max: 10, step: 0.5, value: 7 },
    ],
    init: (p) => ({ pop: p.pop0 }),
    step(s, p, t, dt) {
      // Fertility falls in proportion to growth since the start (a stand-in for the demographic transition).
      const b = Math.max(0, p.birth / 100 - (p.transition / 100) * (s.pop - p.pop0) / p.pop0);
      const births = b * s.pop, deaths = (p.death / 100) * s.pop;
      s.pop = Math.max(0, s.pop + (births - deaths) * dt);
      return { births, deaths, b };
    },
    series: [
      { id: "pop", label: L("Population (billions)", "Prebivalstvo (milijarde)"), get: (s) => s.pop, wiki: true },
      { id: "births", label: L("Births (billions/yr)", "Rojstva (milijarde/leto)"), get: (s, f) => f.births, axis: 2 },
      { id: "deaths", label: L("Deaths (billions/yr)", "Smrti (milijarde/leto)"), get: (s, f) => f.deaths, axis: 2 },
    ],
    tryThis: [
      L("Births 2.1 %, deaths 0.9 %: growth of 1.2 % a year doubles the population in about 58 years (rule of 70: 70 ÷ 1.2).", "Rodnost 2,1 %, smrtnost 0,9 %: rast 1,2 % letno podvoji prebivalstvo v ~58 letih (pravilo 70: 70 ÷ 1,2)."),
      L("Set births = deaths: dynamic equilibrium — people are born and die, the stock holds.", "Nastavi rodnost = smrtnost: dinamično ravnovesje — ljudje se rojevajo in umirajo, zaloga stoji."),
      L("Set transition strength to 2: births fall as the population grows, dominance shifts from R to B and growth bends into an S-curve.", "Nastavi moč prehoda na 2: rodnost pada z rastjo, prevlada se premakne z R na B, rast se upogne v krivuljo S."),
      L("Set deaths above births: the same reinforcing structure now drives exponential decline.", "Nastavi smrtnost nad rodnost: ista krepilna struktura zdaj poganja eksponentno upadanje."),
    ],
    scenarios: { growth: {}, equilibrium: { birth: 0.9 }, transition: { transition: 2 }, decline: { birth: 0.6 } },
    dominance(s, f) {
      const d = f.births - f.deaths;
      if (Math.abs(d) < 0.0005 * s.pop) return L("Births ≈ deaths: the loops are balanced — dynamic equilibrium.", "Rojstva ≈ smrti: zanki sta uravnoteženi — dinamično ravnovesje.");
      if (d > 0 && d < 0.004 * s.pop) return L("Dominance is shifting: births are falling toward deaths, so growth slows — the S-curve bends over.",
        "Prevlada se premika: rojstva padajo proti smrtim, rast se upočasnjuje — krivulja S se upogne.");
      return d > 0 ? L("R (births) dominates: the more people, the more births — growth feeds itself.", "Prevladuje R (rojstva): več ljudi, več rojstev — rast se hrani sama.")
        : L("B (deaths) dominates: the population shrinks.", "Prevladuje B (smrti): prebivalstvo se krči.");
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

