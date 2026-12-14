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

  inventory: {
    title: L("Inventory with delays: a car dealership", "Zaloga z zamiki: prodajalec avtomobilov"),
    time: L("days", "dnevi"), duration: 100, dt: 0.05,
    params: [
      { id: "perception", label: L("Perception delay: days of sales averaged", "Zamik zaznave: koliko dni prodaje povpreči"), min: 0.5, max: 10, step: 0.5, value: 5 },
      { id: "response", label: L("Response delay: days to close the inventory gap", "Zamik odziva: v koliko dneh zapre vrzel v zalogi"), min: 0.5, max: 10, step: 0.5, value: 3 },
      { id: "delivery", label: L("Delivery delay: days from order to lot", "Zamik dobave: dni od naročila do dvorišča"), min: 0.5, max: 10, step: 0.5, value: 5 },
      { id: "jump", label: L("Permanent rise in demand at day 25 (%)", "Trajno povečanje povpraševanja 25. dan (%)"), min: 0, max: 30, step: 5, value: 10 },
    ],
    // Target inventory = 10 days of perceived sales. Delivery is a third-order material delay (three pipeline stages).
    init: (p) => { const d = p.delivery / 3 * 20; return { inv: 200, perceived: 20, p1: d, p2: d, p3: d }; },
    step(s, p, t, dt) {
      const sales = Math.min(20 * (t >= 25 ? 1 + p.jump / 100 : 1), s.inv / dt);
      const desired = 10 * s.perceived;
      const orders = Math.max(0, s.perceived + (desired - s.inv) / p.response);
      const k = 3 / p.delivery, o1 = s.p1 * k, o2 = s.p2 * k, deliveries = s.p3 * k;
      s.perceived += ((sales - s.perceived) / p.perception) * dt;
      s.p1 += (orders - o1) * dt; s.p2 += (o1 - o2) * dt; s.p3 += (o2 - deliveries) * dt;
      s.inv = Math.max(0, s.inv + (deliveries - sales) * dt);
      return { sales, orders, deliveries, desired };
    },
    series: [
      { id: "inv", label: L("Cars on the lot", "Avtomobili na dvorišču"), get: (s) => s.inv, wiki: true },
      { id: "desired", label: L("Desired inventory (10 days of sales)", "Želena zaloga (10 dni prodaje)"), get: (s, f) => f.desired, wiki: true },
      { id: "sales", label: L("Sales (cars/day)", "Prodaja (avtov/dan)"), get: (s, f) => f.sales, axis: 2 },
      { id: "orders", label: L("Orders (cars/day)", "Naročila (avtov/dan)"), get: (s, f) => f.orders, axis: 2 },
      { id: "deliveries", label: L("Deliveries (cars/day)", "Dobave (avtov/dan)"), get: (s, f) => f.deliveries, axis: 2 },
    ],
    tryThis: [
      L("Watch the baseline: a single 10 % step in demand sets off swings far bigger than 10 % — the delays turn a sensible policy into oscillation.", "Opazuj osnovni primer: en sam 10-% skok povpraševanja sproži nihanja, mnogo večja od 10 % — zamiki razumno politiko spremenijo v nihanje."),
      L("Make the dealer react faster (response delay 1.5): the swings get worse, not better.", "Naj se prodajalec odzove hitreje (zamik odziva 1,5): nihanja se poslabšajo, ne izboljšajo."),
      L("Make the dealer react more slowly (response delay 7): the oscillation almost disappears.", "Naj se odziva počasneje (zamik odziva 7): nihanje skoraj izgine."),
      L("Shorten the perception delay to 1 day: surprisingly little changes — that delay wasn't the main problem.", "Skrajšaj zamik zaznave na 1 dan: presenetljivo malo se spremeni — ta zamik ni bil glavni problem."),
    ],
    scenarios: { baseline: {}, faster: { response: 1.5 }, slower: { response: 7 } },
    dominance(s, f) {
      const gap = f.desired - s.inv;
      if (Math.abs(gap) < 2 && Math.abs(f.orders - f.sales) < 0.3) return L("Settled: deliveries match sales and the lot holds 10 days of cars.", "Ustaljeno: dobave ustrezajo prodaji, na dvorišču je za 10 dni avtomobilov.");
      if (gap > 0) return f.orders > f.deliveries ? L("Short of cars: the dealer orders more than arrives — the orders are still in the pipeline (delay).", "Premalo avtov: prodajalec naroča več, kot pride — naročila so še na poti (zamik).")
        : L("Short of cars, but the pipeline is already full — the coming deliveries will overshoot.", "Premalo avtov, a cev je že polna — prihajajoče dobave bodo prenihale.");
      return L("Too many cars: the dealer cuts orders, but earlier orders keep arriving.", "Preveč avtov: prodajalec zmanjša naročila, a prejšnja še prihajajo.");
    },
  },

  nonrenewable: {
    title: L("Non-renewable resource: oil company capital + oil", "Neobnovljiv vir: kapital naftnega podjetja + nafta"),
    time: L("years", "leta"), duration: 100, dt: 0.05,
    params: [
      { id: "resource", label: L("Oil in the ground at start (units)", "Nafta v zemlji na začetku (enot)"), min: 500, max: 8000, step: 500, value: 1000 },
      { id: "reinvest", label: L("Share of profit reinvested in rigs", "Delež dobička, vložen v vrtine"), min: 0.05, max: 0.5, step: 0.05, value: 0.2 },
      { id: "capital0", label: L("Capital at start (rigs)", "Kapital na začetku (vrtine)"), min: 1, max: 20, step: 1, value: 5 },
    ],
    // Yield per rig falls as the remaining oil gets harder to reach: 1.5 · f / (f + 0.5), f = share of the oil left. Rigs last 20 years.
    init: (p) => ({ oil: p.resource, capital: p.capital0, cum: 0 }),
    step(s, p, t, dt) {
      const f = s.oil / p.resource, yieldPerRig = 1.5 * f / (f + 0.5);
      const extraction = Math.min(s.capital * yieldPerRig, s.oil / dt);
      const profit = extraction - 0.25 * s.capital;     // revenue minus operating cost of the rigs
      const investment = p.reinvest * Math.max(0, profit), depreciation = s.capital / 20;
      s.oil = Math.max(0, s.oil - extraction * dt);
      s.capital = Math.max(0, s.capital + (investment - depreciation) * dt);
      return { extraction, investment, depreciation, yieldPerRig };
    },
    series: [
      { id: "extraction", label: L("Extraction (units/yr)", "Črpanje (enot/leto)"), get: (s, f) => f.extraction, wiki: true },
      { id: "capital", label: L("Capital (rigs)", "Kapital (vrtine)"), get: (s) => s.capital, wiki: true },
      { id: "oil", label: L("Oil remaining (units)", "Preostala nafta (enot)"), get: (s) => s.oil, axis: 2 },
    ],
    tryThis: [
      L("Baseline: extraction grows exponentially, peaks and declines while plenty of oil is still in the ground — it just costs too much to get out.", "Osnovni primer: črpanje raste eksponentno, doseže vrh in upade, ko je v zemlji še veliko nafte — le predrago jo je načrpati."),
      L("Double the resource (2000): the peak comes only about 5 years later — and much higher, with a steeper fall. Then try 4000 and 8000: each doubling buys only a few more years.", "Podvoji vir (2000): vrh pride le kakih 5 let pozneje — in mnogo višje, s strmejšim padcem. Nato poskusi 4000 in 8000: vsaka podvojitev kupi le nekaj let."),
      L("Lower reinvestment to 0.1: slower growth, a lower peak, a longer tail.", "Znižaj vlaganje na 0,1: počasnejša rast, nižji vrh, daljši rep."),
    ],
    scenarios: { baseline: {}, double: { resource: 2000 }, quadruple: { resource: 4000 } },
    dominance(s, f) {
      const net = f.investment - f.depreciation;
      if (s.oil < 1) return L("The resource is exhausted.", "Vir je izčrpan.");
      if (net > 0.02 * s.capital) return L("R dominates: profit → new rigs → more extraction → more profit.", "Prevladuje R: dobiček → nove vrtine → več črpanja → več dobička.");
      if (net < -0.005 * s.capital) return L("B (depletion) dominates: each rig yields less, profit no longer covers depreciation — capital shrinks while oil remains.",
        "Prevladuje B (izčrpavanje): vsaka vrtina da manj, dobiček ne pokrije več amortizacije — kapital se krči, čeprav nafta ostaja.");
      return L("Dominance is shifting: the falling yield per rig is catching up with growth — the peak.", "Prevlada se premika: padajoči izkoristek vrtine dohiteva rast — vrh.");
    },
  },

  fishery: {
    title: L("Renewable resource: fishing fleet + fish", "Obnovljiv vir: ribiška flota + ribe"),
    time: L("years", "leta"), duration: 100, dt: 0.05,
    params: [
      { id: "tech", label: L("Fishing technology: how well boats find scarce fish", "Ribiška tehnologija: kako dobro ladje najdejo redke ribe"), min: 0.5, max: 5, step: 0.25, value: 1 },
      { id: "reinvest", label: L("Fleet growth: share of profit reinvested", "Rast flote: delež dobička, vložen v ladje"), min: 0.02, max: 0.4, step: 0.02, value: 0.1 },
      { id: "regen", label: L("Fish regeneration rate (/yr)", "Hitrost obnove rib (/leto)"), min: 0.2, max: 1, step: 0.05, value: 0.6 },
      { id: "ships0", label: L("Ships at start", "Ladje na začetku"), min: 1, max: 40, step: 1, value: 10 },
    ],
    // Fish: logistic regrowth (capacity 1000), with an extinction threshold at 50 (model assumption).
    // Catch per ship = 5 · F / (F + 500/tech): better technology keeps catches high even when fish are scarce.
    init: (p) => ({ fish: 1000, ships: p.ships0 }),
    step(s, p, t, dt) {
      const K = 1000, A = 50, h = 500 / p.tech;
      const F = s.fish;
      const regrowth = p.regen * F * (1 - F / K) * Math.min(1, Math.max(-1, (F - A) / A));
      const perShip = 5 * F / (F + h);
      const catchTotal = Math.min(s.ships * perShip, F / dt + Math.max(0, regrowth));
      const profit = perShip - 2;                    // revenue per ship minus running cost
      const dShips = p.reinvest * s.ships * profit - s.ships / 20;
      s.fish = Math.max(0, F + (regrowth - catchTotal) * dt);
      s.ships = Math.max(0, s.ships + dShips * dt);
      return { regrowth, catchTotal, perShip, dShips };
    },
    series: [
      { id: "fish", label: L("Fish (% of capacity)", "Ribe (% zmogljivosti)"), get: (s) => s.fish / 10, wiki: true },
      { id: "ships", label: L("Ships", "Ladje"), get: (s) => s.ships, wiki: true },
      { id: "catch", label: L("Catch (t/yr)", "Ulov (t/leto)"), get: (s, f) => f.catchTotal, axis: 2 },
    ],
    tryThis: [
      L("Baseline: the fleet grows until the catch per ship falls to what keeps it just profitable — fish and fleet settle into equilibrium.", "Osnovni primer: flota raste, dokler ulov na ladjo ne pade na raven, ki jo ohranja ravno še donosno — ribe in flota se ustalijo v ravnovesju."),
      L("Raise technology to 1.5: boats stay profitable at lower fish densities, and the system swings — fish and fleet oscillate for decades.", "Dvigni tehnologijo na 1,5: ladje ostanejo donosne pri manj ribah in sistem zaniha — ribe in flota nihajo desetletja."),
      L("Raise technology to 2.5: boats keep catching even when fish are scarce, so the signal to stop arrives too late — the fish collapse, then the fleet.", "Dvigni tehnologijo na 2,5: ladje lovijo tudi, ko je rib malo, zato signal za ustavitev pride prepozno — propadejo ribe, nato flota."),
      L("Keep technology at 1 but double fleet growth (0.2): faster investment alone pushes the system into wild swings.", "Obdrži tehnologijo 1, a podvoji rast flote (0,2): že samo hitrejše vlaganje sistem potisne v divja nihanja."),
    ],
    scenarios: { baseline: {}, oscillation: { tech: 1.5 }, collapse: { tech: 2.5 } },
    dominance(s, f) {
      if (s.fish < 1) return L("The fish are gone. The fleet has nothing left to catch.", "Rib ni več. Flota nima več česa loviti.");
      if (f.dShips > 0.01 * s.ships) return L("R dominates: catch → profit → more ships → more catch.", "Prevladuje R: ulov → dobiček → več ladij → več ulova.");
      if (f.dShips < -0.01 * s.ships) return L("B dominates: fish are scarce, catch per ship falls, the fleet shrinks.", "Prevladuje B: rib je malo, ulov na ladjo pade, flota se krči.");
      return L("Loops roughly balanced: the catch matches the fish's regrowth.", "Zanki sta približno v ravnovesju: ulov ustreza obnovi rib.");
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

