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
  escalation: {
    title: L("Escalation: two sides trying to stay ahead", "Stopnjevanje: dve strani, ki želita biti v prednosti"),
    time: L("years", "leta"), duration: 40, dt: 0.05,
    params: [
      { id: "marginA", label: L("A wants to be ahead of B by (%)", "A želi prehiteti B za (%)"), min: -30, max: 30, step: 5, value: 10 },
      { id: "marginB", label: L("B wants to be ahead of A by (%)", "B želi prehiteti A za (%)"), min: -30, max: 30, step: 5, value: 10 },
      { id: "adjust", label: L("Years to close the gap to one's target", "Leta za zaprtje vrzeli do cilja"), min: 0.5, max: 5, step: 0.5, value: 2 },
    ],
    // Each side's stock (weapons, ad budget, price cut…) adjusts toward the other side's stock × (1 + margin).
    init: () => ({ a: 100, b: 90 }),
    step(s, p, t, dt) {
      const targetA = s.b * (1 + p.marginA / 100), targetB = s.a * (1 + p.marginB / 100);
      const dA = (targetA - s.a) / p.adjust, dB = (targetB - s.b) / p.adjust;
      s.a = Math.max(0, s.a + dA * dt);
      s.b = Math.max(0, s.b + dB * dt);
      return { dA, dB };
    },
    series: [
      { id: "a", label: L("Side A", "Stran A"), get: (s) => s.a, wiki: true },
      { id: "b", label: L("Side B", "Stran B"), get: (s) => s.b, wiki: true },
    ],
    tryThis: [
      L("With both margins at 10 %, each side's balancing loop becomes one big reinforcing loop: exponential growth on both sides.", "Pri obeh 10 %: uravnoteževalni zanki obeh strani se združita v eno veliko krepilno zanko — eksponentna rast na obeh straneh."),
      L("Set B's margin to −20 % (unilateral restraint: B accepts being behind). The whole race winds down.", "Nastavi B na −20 % (enostranska zadržanost: B sprejme, da zaostaja). Celotna tekma se umiri."),
      L("Set both margins to 0 (an agreement to parity): the race stops where it is.", "Nastavi oba na 0 (dogovor o enakosti): tekma se ustavi, kjer je."),
      L("Shorten the adjustment time: the race goes faster, but its direction doesn't change. Speed isn't the problem, the goals are.", "Skrajšaj čas prilagajanja: tekma je hitrejša, smer pa ostane. Težava ni hitrost, ampak cilji."),
    ],
    scenarios: { baseline: {}, unilateral: { marginB: -20 }, parity: { marginA: 0, marginB: 0 } },
    dominance(s, f) {
      if (f.dA > 0.5 && f.dB > 0.5) return L("R: A builds because B built, B builds because A built: one reinforcing loop made of two balancing loops.", "R: A gradi, ker je B gradil, B gradi, ker je A gradil — ena krepilna zanka iz dveh uravnoteževalnih.");
      if (f.dA < -0.5 && f.dB < -0.5) return L("The race runs in reverse: each side reduces because the other did.", "Tekma teče nazaj: vsaka stran zmanjšuje, ker je zmanjšala druga.");
      return L("Roughly stable: neither side is trying to get further ahead.", "Približno stabilno: nobena stran se ne trudi priti še bolj naprej.");
    },
  },

  success: {
    title: L("Success to the successful: two competitors, one prize", "Uspeh uspešnim: dva tekmeca, ena nagrada"),
    time: L("years", "leta"), duration: 50, dt: 0.05,
    params: [
      { id: "headStart", label: L("A's share of resources at start (%)", "Delež virov A na začetku (%)"), min: 50, max: 70, step: 1, value: 55 },
      { id: "advantage", label: L("How strongly the bigger one wins (1 = proportional)", "Kako močno zmaguje večji (1 = sorazmerno)"), min: 0.5, max: 3, step: 0.25, value: 2 },
      { id: "level", label: L("Share of rewards split equally (%)", "Delež nagrad, razdeljen enako (%)"), min: 0, max: 100, step: 5, value: 0 },
    ],
    // Each year a fixed reward (10) is split by "advantage" (share^c); resources depreciate 10 %/yr.
    init: (p) => ({ a: p.headStart, b: 100 - p.headStart }),
    step(s, p, t, dt) {
      const R = 10, dep = 0.1, c = p.advantage, lv = p.level / 100;
      const wa = Math.pow(s.a, c), wb = Math.pow(s.b, c);
      const shareA = wa + wb > 0 ? wa / (wa + wb) : 0.5;
      const toA = R * ((1 - lv) * shareA + lv / 2), toB = R - toA;
      s.a = Math.max(0, s.a + (toA - dep * s.a) * dt);
      s.b = Math.max(0, s.b + (toB - dep * s.b) * dt);
      return { toA, toB, shareA };
    },
    series: [
      { id: "a", label: L("A's resources", "Viri A"), get: (s) => s.a, wiki: true },
      { id: "b", label: L("B's resources", "Viri B"), get: (s) => s.b, wiki: true },
    ],
    tryThis: [
      L("Default: a 55/45 head start and a game where the bigger one wins more. A takes almost everything; B is squeezed out.", "Privzeto: začetna prednost 55/45 in igra, v kateri večji dobi več. A pobere skoraj vse, B izpade."),
      L("Set the advantage to 1 (rewards proportional to size): the 55/45 split simply stays. Inequality persists, but doesn't grow.", "Nastavi prednost na 1 (nagrade sorazmerne velikosti): razmerje 55/45 ostane. Neenakost vztraja, a ne raste."),
      L("Keep advantage 2, split 60 % of rewards equally (a levelling mechanism): the two converge.", "Ohrani prednost 2 in 60 % nagrad razdeli enako (izravnalni mehanizem): tekmeca se zbližata."),
      L("Try a head start of only 51 %: the outcome is the same, it just takes longer. The structure, not the size of the advantage, decides.", "Poskusi le 51 % prednosti: izid je enak, le dlje traja. Odloči struktura, ne velikost prednosti."),
    ],
    scenarios: { baseline: {}, proportional: { advantage: 1 }, levelling: { level: 60 } },
    dominance(s, f) {
      const gap = Math.abs(s.a - s.b) / (s.a + s.b);
      if (f.shareA > 0.5 && f.toA > 0.1 * s.a * 1.02 && gap > 0.02) return L("R: A wins more → has more → wins even more. B's loop runs in reverse.", "R: A več zmaga → ima več → zmaga še več. Zanka B teče v obratni smeri.");
      if (f.shareA < 0.5 && f.toB > 0.1 * s.b * 1.02 && gap > 0.02) return L("R: B wins more → has more → wins even more.", "R: B več zmaga → ima več → zmaga še več.");
      return L("Shares are stable: no reinforcing advantage at the moment.", "Deleži so stabilni: trenutno ni krepilne prednosti.");
    },
  },

  burden: {
    title: L("Shifting the burden: a quick fix vs. the system's own capability", "Prelaganje bremena: hitri popravek proti lastni zmožnosti sistema"),
    time: L("years", "leta"), duration: 50, dt: 0.05,
    params: [
      { id: "fix", label: L("Strength of the quick fix (/yr)", "Moč hitrega popravka (/leto)"), min: 0, max: 2, step: 0.1, value: 1 },
      { id: "side", label: L("Effect of the fix on own capability (+ erodes, − builds)", "Učinek popravka na lastno zmožnost (+ jo razkraja, − jo gradi)"), min: -0.05, max: 0.05, step: 0.01, value: 0.03 },
      { id: "learn", label: L("How fast the system builds capability under pressure", "Kako hitro sistem pod pritiskom gradi zmožnost"), min: 0, max: 0.2, step: 0.01, value: 0.05 },
      { id: "stopAt", label: L("Stop the fix at year (0 = never)", "Ustavi popravek v letu (0 = nikoli)"), min: 0, max: 45, step: 1, value: 0 },
    ],
    // Demand D = 100 must be met by the system's own capability C plus the intervention I.
    // The symptom is the unmet part. Capability grows only under felt pressure (the symptom).
    init: () => ({ cap: 50, fix: 0 }),
    step(s, p, t, dt) {
      const D = 100, on = !(p.stopAt > 0 && t >= p.stopAt);
      const symptom = Math.max(0, D - s.cap - s.fix);
      const dFix = on ? p.fix * (D - s.cap - s.fix) : -2 * s.fix;
      const dCap = p.learn * symptom - p.side * s.fix;
      s.fix = Math.max(0, s.fix + dFix * dt);
      s.cap = Math.min(D, Math.max(0, s.cap + dCap * dt));
      return { symptom, dCap };
    },
    series: [
      { id: "symptom", label: L("Symptom (unmet demand)", "Simptom (nepokrito povpraševanje)"), get: (s, f) => Math.max(0, 100 - s.cap - s.fix), wiki: true },
      { id: "cap", label: L("System's own capability", "Lastna zmožnost sistema"), get: (s) => s.cap, wiki: true },
      { id: "fix", label: L("Intervention", "Poseg"), get: (s) => s.fix, wiki: true },
    ],
    tryThis: [
      L("Default: the fix removes the symptom within about three years. Meanwhile the system's own capability withers and the fix has to grow to replace it: dependence.", "Privzeto: popravek simptom odpravi v približno treh letih. Medtem lastna zmožnost sistema zakrni, popravek pa mora rasti, da jo nadomesti — odvisnost."),
      L("Set 'stop the fix' to year 25: the symptom returns at full strength, worse than it was at the start. That's withdrawal.", "Nastavi »ustavi popravek« na 25. leto: simptom se vrne v polni moči, hujši kot na začetku. To je odtegnitev."),
      L("Set the fix strength to 0: the symptom lingers for years, but the pressure builds the system's own capability.", "Nastavi moč popravka na 0: simptom ostaja leta, a pritisk gradi lastno zmožnost sistema."),
      L("Set the side effect to −0.03 (a fix that builds capability, like a coach rather than a crutch): the symptom vanishes, and the fix makes itself unnecessary.", "Nastavi stranski učinek na −0,03 (popravek, ki gradi zmožnost — trener namesto bergle): simptom izgine, popravek pa postane nepotreben."),
    ],
    scenarios: { baseline: {}, withdrawal: { stopAt: 25 }, nofix: { fix: 0 }, build: { side: -0.03 } },
    dominance(s, f, p) {
      if (f.symptom > 5) return L("The symptom is felt: pressure drives the system to build its own capability (fundamental solution).", "Simptom se čuti: pritisk sili sistem, da gradi lastno zmožnost (temeljna rešitev).");
      if (f.dCap < -0.1) return L("The fix hides the symptom, so nothing drives the fundamental solution. Capability erodes: the burden has shifted.", "Popravek skrije simptom, zato temeljne rešitve nič ne poganja. Zmožnost se krči — breme se je preložilo.");
      if (f.dCap > 0.1) return L("The intervention is building the system's own capability: the fix is weaning itself out.", "Poseg gradi lastno zmožnost sistema: popravek se sam odvaja.");
      return L("Stable: demand is met.", "Stabilno: povpraševanje je pokrito.");
    },
  },

  drift: {
    title: L("Drift to low performance: an eroding goal", "Drsenje k slabšim dosežkom: cilj, ki se razkraja"),
    time: L("years", "leta"), duration: 30, dt: 0.05,
    params: [
      { id: "bias", label: L("Pessimism: perceived performance below actual by", "Pesimizem: zaznani dosežek pod dejanskim za"), min: -10, max: 10, step: 1, value: 5 },
      { id: "erosion", label: L("How fast the goal follows perceived performance (/yr, 0 = absolute standard)", "Kako hitro cilj sledi zaznanemu dosežku (/leto, 0 = absolutni standard)"), min: 0, max: 0.5, step: 0.05, value: 0.2 },
      { id: "drag", label: L("Natural decline without effort (/yr)", "Naravni upad brez truda (/leto)"), min: 0, max: 3, step: 0.5, value: 1 },
    ],
    // Corrective action closes the gap between goal and actual performance within ~2 years.
    init: () => ({ perf: 80, goal: 80 }),
    step(s, p, t, dt) {
      const perceived = s.perf - p.bias;
      const dPerf = (s.goal - s.perf) / 2 - p.drag;
      const dGoal = p.erosion * (perceived - s.goal);
      s.perf = Math.min(100, Math.max(0, s.perf + dPerf * dt));
      s.goal = Math.min(100, Math.max(0, s.goal + dGoal * dt));
      return { perceived, dGoal };
    },
    series: [
      { id: "perf", label: L("Actual performance", "Dejanski dosežek"), get: (s) => s.perf, wiki: true },
      { id: "goal", label: L("Goal (standard)", "Cilj (standard)"), get: (s) => s.goal, wiki: true },
      { id: "perceived", label: L("Perceived performance", "Zaznani dosežek"), get: (s, f) => f.perceived },
    ],
    tryThis: [
      L("Default: the goal follows a pessimistic picture of performance, and performance follows the goal. Both slide down together, slowly enough that nobody notices.", "Privzeto: cilj sledi pesimistični sliki dosežkov, dosežki sledijo cilju. Oboje drsi navzdol skupaj, dovolj počasi, da nihče ne opazi."),
      L("Set the goal erosion to 0 (an absolute standard): performance settles just below the goal and stays there.", "Nastavi razkrajanje cilja na 0 (absolutni standard): dosežek se ustali tik pod ciljem in tam ostane."),
      L("Set pessimism to −5 (judge yourself by your best results): the same structure now drifts upward.", "Nastavi pesimizem na −5 (sodi se po najboljših rezultatih): ista struktura zdaj drsi navzgor."),
      L("Set pessimism to 0 but keep the erosion: the drift slows (by about a third) but doesn't stop: performance always sits a little below the goal, and the goal follows it.", "Nastavi pesimizem na 0, razkrajanje pa ohrani: drsenje se upočasni (za približno tretjino), a ne ustavi: dosežek je vedno malo pod ciljem, cilj pa mu sledi."),
    ],
    scenarios: { baseline: {}, absolute: { erosion: 0 }, best: { bias: -5 } },
    dominance(s, f) {
      if (f.dGoal < -0.05) return L("R (eroding goals): low perceived performance → lower goal → less corrective action → lower performance.", "R (razkrajanje ciljev): nizek zaznani dosežek → nižji cilj → manj popravljanja → nižji dosežek.");
      if (f.dGoal > 0.05) return L("R in the good direction: perceived performance above the goal → higher goal → more effort → better performance.", "R v dobro smer: zaznani dosežek nad ciljem → višji cilj → več truda → boljši dosežek.");
      return L("B: the goal holds steady and corrective action keeps performance close to it.", "B: cilj je stabilen, popravljanje drži dosežek blizu njega.");
    },
  },

  // ---------- "Hidden Potential" (Adam Grant). Illustrative learning curves, not data from the book. ----------

  headstart: {
    title: L("Head start or learning rate: who ends up ahead?", "Prednost na startu ali hitrost učenja: kdo bo na koncu spredaj?"),
    time: L("years", "leta"), duration: 30, dt: 0.05,
    params: [
      { id: "aStart", label: L("A: skill at the start (head start)", "A: znanje na začetku (prednost)"), min: 0, max: 90, step: 5, value: 60 },
      { id: "aRate", label: L("A: learning rate (share of the remaining gap closed per year)", "A: hitrost učenja (delež preostale vrzeli, zaprt v enem letu)"), min: 0.01, max: 0.3, step: 0.01, value: 0.05 },
      { id: "bStart", label: L("B: skill at the start", "B: znanje na začetku"), min: 0, max: 90, step: 5, value: 10 },
      { id: "bRate", label: L("B: learning rate", "B: hitrost učenja"), min: 0.01, max: 0.3, step: 0.01, value: 0.15 },
    ],
    // Skill approaches a ceiling of 100: d(skill)/dt = rate × (100 − skill). The rate stands for opportunity,
    // motivation and character skills; the start for prior knowledge and exposure.
    init: (p) => ({ a: p.aStart, b: p.bStart }),
    step(s, p, t, dt) {
      const ga = p.aRate * (100 - s.a), gb = p.bRate * (100 - s.b);
      s.a += ga * dt; s.b += gb * dt;
      return { ga, gb };
    },
    series: [
      { id: "a", label: L("A: early star", "A: zgodnja zvezda"), get: (s) => s.a, wiki: true },
      { id: "b", label: L("B: late bloomer", "B: pozni cvet"), get: (s) => s.b, wiki: true },
      { id: "ga", label: L("A: growth per year (slope)", "A: rast na leto (naklon)"), get: (s, f) => f.ga, axis: 2 },
      { id: "gb", label: L("B: growth per year (slope)", "B: rast na leto (naklon)"), get: (s, f) => f.gb, axis: 2 },
    ],
    tryThis: [
      L("Default: A starts 50 points ahead but learns at a third of B's rate. B overtakes A after about 8 years. On day one, A looks like the obvious pick.", "Privzeto: A začne 50 točk spredaj, a se uči s tretjino hitrosti B. B prehiti A po približno 8 letih. Prvi dan je A očitna izbira."),
      L("Give both the same rate (0.10): B never overtakes, but the gap shrinks year by year, as the kindergarten test advantage faded in Chetty's data.", "Obema daj enako hitrost (0,10): B ne prehiti, vrzel pa se iz leta v leto oži, tako kot je zbledela prednost pri testih iz vrtca v Chettyjevih podatkih."),
      L("Set B's start to 0 and its rate to 0.30: distance travelled beats starting point within a few years.", "B nastavi začetek na 0 in hitrost na 0,30: prepotovana razdalja v nekaj letih premaga izhodišče."),
      L("Watch the dashed slope lines: early on, B's growth per year is already far higher. Judging by slope instead of level would have spotted B at once (ch. 9).", "Opazuj črtkani črti naklona: B že na začetku raste veliko hitreje. Kdor bi sodil po naklonu namesto po ravni, bi B opazil takoj (9. pogl.)."),
    ],
    scenarios: { baseline: {}, sameRate: { aRate: 0.1, bRate: 0.1 } },
    dominance(s, f) {
      const lead = s.a >= s.b ? "A" : "B", fast = f.gb > f.ga ? "B" : "A";
      if (lead !== fast && Math.abs(s.a - s.b) > 0.5) return L(`${lead} is ahead on level, but ${fast} is growing faster: a snapshot picks ${lead}, the trajectory picks ${fast}.`, `${lead} je spredaj po ravni, ${fast} pa raste hitreje: posnetek trenutka izbere ${lead}, smer izbere ${fast}.`);
      return L(`${lead} is ahead and growing at least as fast.`, `${lead} je spredaj in raste vsaj enako hitro.`);
    },
  },

  dip: {
    title: L("A better method: worse before better", "Boljša metoda: najprej slabše, nato bolje"),
    time: L("weeks", "tedni"), duration: 52, dt: 0.05,
    params: [
      { id: "switchAt", label: L("Week you switch to the new method", "Teden, ko preklopiš na novo metodo"), min: 0, max: 40, step: 1, value: 10 },
      { id: "dip", label: L("Initial drop when you switch (%)", "Začetni padec ob preklopu (%)"), min: 0, max: 60, step: 5, value: 30 },
      { id: "ceiling", label: L("Ceiling of the new method (old one: 60)", "Strop nove metode (stara: 60)"), min: 50, max: 100, step: 5, value: 90 },
      { id: "rate", label: L("Learning rate with the new method (/week)", "Hitrost učenja z novo metodo (/teden)"), min: 0.02, max: 0.3, step: 0.01, value: 0.08 },
    ],
    // Both start at 40 with the old method (ceiling 60, rate 0.15/week). "Switch" drops by dip % at switchAt,
    // then approaches the new ceiling. Shape after Gray & Lindstedt's "plateau, dip, leap"; numbers illustrative.
    init: () => ({ keep: 40, sw: 40, switched: false }),
    step(s, p, t, dt) {
      s.keep += 0.15 * (60 - s.keep) * dt;
      if (!s.switched && t >= p.switchAt) { s.sw *= 1 - p.dip / 100; s.switched = true; }
      const g = s.switched ? p.rate * (p.ceiling - s.sw) : 0.15 * (60 - s.sw);
      s.sw += g * dt;
      return { g };
    },
    series: [
      { id: "keep", label: L("Stay with the old method", "Ostani pri stari metodi"), get: (s) => s.keep, wiki: true },
      { id: "sw", label: L("Switch to a better method", "Preklopi na boljšo metodo"), get: (s) => s.sw, wiki: true },
    ],
    tryThis: [
      L("Default: switching costs you about 16 points at first and you trail the old method for about 6 weeks (until week 16). Judged at week 15, the switch looks like a mistake.", "Privzeto: preklop te sprva stane okoli 16 točk in staro metodo zaostajaš približno 6 tednov (do 16. tedna). Če bi sodil v 15. tednu, bi preklop videti kot napaka."),
      L("Set the ceiling of the new method to 60: a change of method that isn't better only costs you. The dip pays off only if there is a higher peak behind it.", "Nastavi strop nove metode na 60: menjava metode, ki ni boljša, samo stane. Padec se izplača le, če je za njim višji vrh."),
      L("Switch at week 0 instead of 10: the dip is smaller in absolute terms, because there's less to lose. Early backtracking is cheap.", "Preklopi v tednu 0 namesto 10: padec je v absolutnem smislu manjši, ker je manj za izgubiti. Zgodnji korak nazaj je poceni."),
      L("Raise the drop to 60 %: the valley gets deep and long (you catch up only around week 20). This is where people quit and conclude they've peaked (ch. 5).", "Dvigni padec na 60 %: dolina postane globoka in dolga (ujameš se šele okoli 20. tedna). Tu ljudje odnehajo in sklenejo, da so dosegli vrh (5. pogl.)."),
    ],
    scenarios: { baseline: {}, noBetter: { ceiling: 60 } },
    dominance(s, f, p) {
      if (!s.switched) return L("Both still on the old method: the plateau.", "Oba še pri stari metodi: plato.");
      if (s.sw < s.keep) return L("In the dip: the new method is still worse. Progress is invisible at this snapshot.", "V dolini: nova metoda je še slabša. Na tem posnetku napredka ni videti.");
      return L("Past the crossover: the new method is ahead and still climbing.", "Za presečiščem: nova metoda je spredaj in še raste.");
    },
  },

  passion: {
    title: L("Obsessive or harmonious practice: hours, fatigue, skill", "Obsesivna ali harmonična vadba: ure, utrujenost, znanje"),
    time: L("days", "dnevi"), duration: 180, dt: 0.1,
    params: [
      { id: "hours", label: L("Practice hours per practice day", "Ure vadbe na dan vadbe"), min: 1, max: 12, step: 0.5, value: 10 },
      { id: "rest", label: L("Rest days per week", "Dnevi počitka na teden"), min: 0, max: 3, step: 1, value: 0 },
      { id: "play", label: L("Deliberate play (0 = grind, 1 = fully playful)", "Namerna igra (0 = garanje, 1 = povsem igrivo)"), min: 0, max: 1, step: 0.1, value: 0 },
    ],
    // Fatigue F (0–1) drifts toward a level that grows with the square of average daily hours and falls with
    // rest and play; learning = effective hours × (1 − F) × remaining room. Illustrative only.
    init: () => ({ skill: 10, fatigue: 0 }),
    step(s, p, t, dt) {
      const hAvg = p.hours * (7 - p.rest) / 7;
      const target = Math.min(1, (0.012 * hAvg * hAvg) / ((1 + 0.5 * p.rest) * (1 + p.play)));
      s.fatigue += 0.05 * (target - s.fatigue) * dt;
      const eff = hAvg * (1 - s.fatigue);
      s.skill += 0.004 * eff * (100 - s.skill) * dt;
      return { eff };
    },
    series: [
      { id: "skill", label: L("Skill", "Znanje"), get: (s) => s.skill, wiki: true },
      { id: "fat", label: L("Fatigue / burnout (%)", "Utrujenost / izgorelost (%)"), get: (s) => 100 * s.fatigue, wiki: true },
      { id: "eff", label: L("Effective practice (h/day)", "Učinkovita vadba (h/dan)"), get: (s, f) => f.eff, axis: 2 },
    ],
    tryThis: [
      L("Default (obsessive: 10 hours a day, no rest): fast gains for a few weeks, then fatigue climbs and effective practice collapses towards zero.", "Privzeto (obsesivno: 10 ur na dan, brez počitka): nekaj tednov hiter napredek, nato utrujenost naraste in učinkovita vadba se sesede proti nič."),
      L("Try 4 hours and 1 rest day (roughly Yo-Yo Ma's 3–6 hours): a slower start, but skill keeps climbing and overtakes the obsessive run.", "Poskusi 4 ure in 1 dan počitka (približno 3–6 ur Yo-Yo Maja): počasnejši začetek, a znanje raste naprej in prehiti obsesivni tek."),
      L("Keep 10 hours but set deliberate play to 1: the same hours tire you much less (fatigue levels off around 60 % instead of 100 %). Play doesn't replace practice, it makes it sustainable.", "Ohrani 10 ur, namerno igro pa nastavi na 1: iste ure te utrudijo veliko manj (utrujenost se ustali pri okoli 60 % namesto 100 %). Igra ne nadomesti vadbe, naredi jo vzdržno."),
      L("Notice the delay: fatigue builds slowly, so the obsessive plan looks best for almost two months (the harmonious one overtakes it around day 59). Short-term evidence rewards the wrong strategy.", "Opazi zamik: utrujenost narašča počasi, zato je obsesivni načrt skoraj dva meseca videti najboljši (harmonični ga prehiti okoli 59. dne). Kratkoročni dokazi nagradijo napačno strategijo."),
    ],
    scenarios: { baseline: {}, harmonious: { hours: 4, rest: 1 } },
    dominance(s, f, p) {
      if (s.fatigue > 0.6) return L("Burnout dominates: extra hours add fatigue faster than skill.", "Prevladuje izgorelost: dodatne ure dodajajo več utrujenosti kot znanja.");
      if (s.fatigue > 0.3) return L("Fatigue is eating into practice: each hour counts for less.", "Utrujenost jé vadbo: vsaka ura šteje manj.");
      return L("Sustainable: fatigue is low, and practice turns into skill.", "Vzdržno: utrujenost je nizka, vadba se spreminja v znanje.");
    },
  },

  // ---------- Think Again (Adam Grant): illustrative models ----------
  cycles: {
    title: L("Overconfidence cycle or rethinking cycle: does your view keep up with the world?", "Krog pretirane samozavesti ali krog ponovnega premisleka: ali tvoj pogled sledi svetu?"),
    time: L("months", "meseci"), duration: 60, dt: 0.05,
    params: [
      { id: "doubt", label: L("Habit of doubt (scientist mode)", "Navada dvoma (način znanstvenika)"), min: 0, max: 1, step: 0.05, value: 0.1 },
      { id: "validation", label: L("Validation from your echo chamber", "Potrjevanje iz odmevne komore"), min: 0, max: 1, step: 0.05, value: 0.8 },
      { id: "changeAt", label: L("Month the world changes", "Mesec, ko se svet spremeni"), min: 0, max: 50, step: 1, value: 24 },
    ],
    // Conviction C (0–1) is raised by validation and worn down by doubt; it settles at v/(v+d).
    // The view moves toward reality at a rate 0.3·(1 − C) per month. Reality jumps from 20 to 80 at changeAt
    // (think BlackBerry when the iPhone arrived). Numbers are illustrative.
    init: () => ({ view: 20, conviction: 0.5 }),
    step(s, p, t, dt) {
      const truth = t >= p.changeAt ? 80 : 20;
      s.conviction += (0.1 * p.validation * (1 - s.conviction) - 0.1 * p.doubt * s.conviction) * dt;
      const u = 0.3 * (1 - s.conviction);
      s.view += u * (truth - s.view) * dt;
      return { truth, u };
    },
    series: [
      { id: "truth", label: L("Reality", "Resničnost"), get: (s, f) => f.truth, wiki: true },
      { id: "view", label: L("Your view", "Tvoj pogled"), get: (s) => s.view, wiki: true },
      { id: "conv", label: L("Conviction (%)", "Prepričanost (%)"), get: (s) => 100 * s.conviction, axis: 2 },
    ],
    tryThis: [
      L("Default (preacher: little doubt, strong validation): by month 24 conviction is at 84 %. When reality jumps, the view crawls: halfway (50) only at month 41, and still at 64 after five years.", "Privzeto (pridigar: malo dvoma, močno potrjevanje): do 24. meseca je prepričanost 84 %. Ko se resničnost spremeni, se pogled plazi: do polovice (50) šele v 41. mesecu, po petih letih pa je še pri 64."),
      L("Scientist mode (doubt 0.8, validation 0.3): conviction stays near 29 %. The view reaches 50 three months after the change and 70 about eight months after it.", "Način znanstvenika (dvom 0,8, potrjevanje 0,3): prepričanost ostane okoli 29 %. Pogled doseže 50 tri mesece po spremembi in 70 približno osem mesecev po njej."),
      L("Keep doubt at 0.1 and set validation to 0: leaving the echo chamber alone helps almost as much as doubting more. Who you listen to is a lever.", "Dvom pusti pri 0,1, potrjevanje nastavi na 0: že izhod iz odmevne komore pomaga skoraj toliko kot več dvoma. Koga poslušaš, je vzvod."),
      L("Before the change, both modes look equally right: being right in a stable world is what builds the conviction that later blinds you.", "Pred spremembo sta oba načina videti enako pravilna: prav v stabilnem svetu se gradi prepričanost, ki te pozneje zaslepi."),
    ],
    scenarios: { baseline: {}, scientist: { doubt: 0.8, validation: 0.3 } },
    dominance(s, f) {
      const gap = Math.abs(f.truth - s.view);
      if (gap < 5) return L("Your view matches reality.", "Tvoj pogled se ujema z resničnostjo.");
      if (s.conviction > 0.6) return L("Overconfidence cycle: conviction slows updating, so the view lags reality.", "Krog pretirane samozavesti: prepričanost upočasni posodabljanje, zato pogled zaostaja za resničnostjo.");
      return L("Rethinking cycle: doubt keeps the view moving toward the evidence.", "Krog ponovnega premisleka: dvom ohranja pogled v gibanju proti dokazom.");
    },
  },

  polarize: {
    title: L("Binary or complex: how two camps drift apart or together", "Črno-belo ali kompleksno: kako se dva tabora razhajata ali zbližujeta"),
    time: L("weeks", "tedni"), duration: 52, dt: 0.1,
    params: [
      { id: "binary", label: L("Binary framing (0 = many sides, 1 = two sides)", "Črno-belo okvirjanje (0 = več plati, 1 = dve plati)"), min: 0, max: 1, step: 0.05, value: 0.8 },
      { id: "listen", label: L("Listening and perspective-seeking", "Poslušanje in spraševanje za poglede"), min: 0, max: 1, step: 0.05, value: 0 },
    ],
    // Gap G between two camps on a 0–100 opinion scale (positions 50 − G/2 and 50 + G/2).
    // dG/dt = G·(0.06·b·(1 − G/100) − 0.04·(1 − b) − 0.04·listen). Binary framing pushes apart (up to the extremes);
    // complexity and listening pull together. Illustrative only.
    init: () => ({ gap: 10 }),
    step(s, p, t, dt) {
      const push = 0.06 * p.binary * (1 - s.gap / 100), pull = 0.04 * (1 - p.binary) + 0.04 * p.listen;
      s.gap += s.gap * (push - pull) * dt;
      return { push, pull };
    },
    series: [
      { id: "a", label: L("Camp A", "Tabor A"), get: (s) => 50 - s.gap / 2, wiki: true },
      { id: "b", label: L("Camp B", "Tabor B"), get: (s) => 50 + s.gap / 2, wiki: true },
      { id: "gap", label: L("Distance between camps", "Razdalja med taboroma"), get: (s) => s.gap, axis: 2 },
    ],
    tryThis: [
      L("Default (strongly binary, no listening): the gap grows from 10 to 23 in half a year and 44 in a year, with the camps at 28 and 72. Nobody has to change their mind about facts; the two-sided frame does the work.", "Privzeto (močno črno-belo, brez poslušanja): razdalja zraste z 10 na 23 v pol leta in na 44 v letu, tabora sta pri 28 in 72. Nihče ne spremeni mnenja o dejstvih; delo opravi dvostranski okvir."),
      L("Complexify (binary 0.3) and add listening 0.5: the gap shrinks to 2 within the year.", "Zapleti (črno-belo 0,3) in dodaj poslušanje 0,5: razdalja se v letu skrči na 2."),
      L("Keep the binary frame at 0.8 but add listening 0.5: the gap still grows, only more slowly (20 after a year instead of 44). Listening helps, but the frame matters as much.", "Črno-belo pusti pri 0,8, dodaj poslušanje 0,5: razdalja še vedno raste, le počasneje (20 po letu namesto 44). Poslušanje pomaga, a okvir je enako pomemben."),
      L("Find the tipping point: around binary 0.4 (with no listening) the push and the pull balance. Below it, camps converge.", "Poišči prelomno točko: okoli 0,4 črno-belega (brez poslušanja) se potisk in privlak izravnata. Pod njo se tabora zbližujeta."),
    ],
    scenarios: { baseline: {}, complex: { binary: 0.3, listen: 0.5 } },
    dominance(s, f) {
      if (f.push > f.pull) return L("Polarizing: the two-sided frame pushes the camps apart faster than listening pulls them together.", "Polarizacija: dvostranski okvir tabora razmika hitreje, kot ju poslušanje zbližuje.");
      return L("Depolarizing: complexity and listening pull the camps together.", "Depolarizacija: kompleksnost in poslušanje tabora zbližujeta.");
    },
  },

  // ---------- Give and Take (Adam Grant): illustrative models ----------
  reciprocity: {
    title: L("Who ends up on top: takers, matchers, selfless and otherish givers", "Kdo pristane na vrhu: jemalci, izravnalci, nesebični in preudarni dajalci"),
    time: L("months", "meseci"), duration: 36, dt: 0.05,
    params: [
      { id: "transparency", label: L("Network transparency (how fast reputations spread)", "Preglednost mreže (kako hitro se širi sloves)"), min: 0, max: 1, step: 0.05, value: 0.3 },
      { id: "takers", label: L("Share of takers among the people you help", "Delež jemalcev med ljudmi, ki jim pomagaš"), min: 0, max: 0.5, step: 0.05, value: 0.25 },
      { id: "screening", label: L("Otherish giver's screening of takers", "Preudarni dajalec: prepoznavanje jemalcev"), min: 0, max: 1, step: 0.05, value: 0.7 },
    ],
    // Monthly results as an index (matcher = 100). Taker: 60 + 90·trust, where others' trust decays toward 0.2
    // at 0.25·transparency per month. Givers pay 35 for the time they give, plus 80·h for helping takers
    // (h = share of takers they help: all of them for the selfless giver, (1 − screening) of them for the otherish
    // one), and earn 90·goodwill·(1 − 2h). Goodwill grows toward 1 at 0.1·(0.3 + transparency). Illustrative only.
    init: () => ({ trust: 1, goodwill: 0 }),
    step(s, p, t, dt) {
      s.trust += -0.25 * p.transparency * (s.trust - 0.2) * dt;
      s.goodwill += 0.1 * (0.3 + p.transparency) * (1 - s.goodwill) * dt;
      const hS = p.takers, hO = p.takers * (1 - p.screening);
      const giver = (h) => Math.max(0, 65 - 80 * h + 90 * s.goodwill * Math.max(0, 1 - 2 * h));
      return { taker: 60 + 90 * s.trust, selfless: giver(hS), otherish: giver(hO) };
    },
    series: [
      { id: "taker", label: L("Taker", "Jemalec"), get: (s, f) => f.taker, wiki: true },
      { id: "matcher", label: L("Matcher", "Izravnalec"), get: () => 100, wiki: true },
      { id: "selfless", label: L("Selfless giver", "Nesebični dajalec"), get: (s, f) => f.selfless, wiki: true },
      { id: "otherish", label: L("Otherish giver", "Preudarni dajalec"), get: (s, f) => f.otherish, wiki: true },
    ],
    tryThis: [
      L("Default: the taker starts on top (150) but slides below the matcher in month 16 (83 after three years). The otherish giver starts near the bottom (59), passes the matcher in month 13 and the taker in month 14, and ends at 127. The selfless giver stays at the bottom (85 after three years): givers at both ends of the ladder.", "Privzeto: jemalec začne na vrhu (150), a v 16. mesecu zdrsne pod izravnalca (83 po treh letih). Preudarni dajalec začne blizu dna (59), v 13. mesecu prehiti izravnalca, v 14. jemalca in konča pri 127. Nesebični dajalec ostane na dnu (85 po treh letih): dajalci na obeh koncih lestvice."),
      L("Set transparency to 0.9: everything happens faster. The taker falls below the matcher in about five months, and the otherish giver overtakes everyone in about six.", "Preglednost nastavi na 0,9: vse se zgodi hitreje. Jemalec pade pod izravnalca v približno petih mesecih, preudarni dajalec prehiti vse v približno šestih."),
      L("Set transparency to 0: reputations never travel. The taker stays at 150, and the otherish giver needs more than two years (month 26) just to reach the matcher. Takers thrive in anonymous, one-off exchanges.", "Preglednost nastavi na 0: sloves ne potuje. Jemalec ostane pri 150, preudarni dajalec pa potrebuje več kot dve leti (26. mesec), da sploh doseže izravnalca. Jemalci uspevajo v anonimnih, enkratnih izmenjavah."),
      L("Set screening to 0: the otherish giver turns into a selfless one and never reaches the matcher. With half the people being takers (0.5), the selfless giver is stuck at 25; with no takers at all, even selfless giving passes the matcher in month 8.", "Prepoznavanje nastavi na 0: preudarni dajalec postane nesebičen in nikoli ne doseže izravnalca. Če je polovica ljudi jemalcev (0,5), nesebični dajalec obtiči pri 25; brez jemalcev pa celo nesebično dajanje prehiti izravnalca v 8. mesecu."),
    ],
    scenarios: { baseline: {}, transparent: { transparency: 0.9 } },
    dominance(s, f) {
      const top = Math.max(f.taker, 100, f.otherish);
      if (top === f.taker) return L("Takers lead: others still trust them, and the givers' goodwill hasn't paid off yet.", "Vodijo jemalci: drugi jim še zaupajo, dobra volja dajalcev se še ni obrestovala.");
      if (top === 100) return L("Matchers lead: the takers' reputation has caught up with them, but givers are still investing.", "Vodijo izravnalci: jemalce je dohitel sloves, dajalci pa še vlagajo.");
      return L("Otherish givers lead: their accumulated goodwill now returns more than their giving costs.", "Vodijo preudarni dajalci: nabrana dobra volja zdaj vrne več, kot jih stane dajanje.");
    },
  },

  burnout: {
    title: L("Selfless or otherish giving: energy and the help you actually give", "Nesebično ali preudarno dajanje: energija in pomoč, ki jo res daš"),
    time: L("weeks", "tedni"), duration: 52, dt: 0.1,
    params: [
      { id: "hours", label: L("Hours of giving per week", "Ure dajanja na teden"), min: 0, max: 20, step: 1, value: 10 },
      { id: "impact", label: L("Seeing the impact of your help", "Vidiš učinek svoje pomoči"), min: 0, max: 1, step: 0.05, value: 0.1 },
      { id: "self", label: L("Self-interest kept alongside (0 = selfless, 1 = otherish)", "Skrb zase ob dajanju (0 = nesebično, 1 = preudarno)"), min: 0, max: 1, step: 0.05, value: 0.2 },
    ],
    // Energy E (0–100). Recharge 0.1·(0.3 + 0.7·self)·(100 − E); "helper's high" 0.6·impact·min(hours, 6);
    // drain 0.8·hours·(1 − 0.5·impact)·E/100. Help actually given = hours × E/100. Illustrative only.
    init: () => ({ energy: 80 }),
    step(s, p, t, dt) {
      const recharge = 0.1 * (0.3 + 0.7 * p.self) * (100 - s.energy);
      const high = 0.6 * p.impact * Math.min(p.hours, 6);
      const drain = 0.8 * p.hours * (1 - 0.5 * p.impact) * s.energy / 100;
      s.energy = Math.max(0, Math.min(100, s.energy + (recharge + high - drain) * dt));
      return { help: p.hours * s.energy / 100 };
    },
    series: [
      { id: "energy", label: L("Energy", "Energija"), get: (s) => s.energy, wiki: true },
      { id: "help", label: L("Help actually given (h/week)", "Pomoč, ki jo res daš (h/teden)"), get: (s, f, p) => p.hours * s.energy / 100, axis: 2 },
    ],
    tryThis: [
      L("Default (10 hours a week, little visible impact, mostly selfless): energy falls below 50 by week 11 and settles near 40. Of your 10 hours, only about 4 count.", "Privzeto (10 ur na teden, malo vidnega učinka, pretežno nesebično): energija pade pod 50 do 11. tedna in se ustali okoli 40. Od 10 ur jih šteje le okoli 4."),
      L("Set impact to 0.8 and keep the 10 hours: energy stays at 79, and you effectively give 8 hours. Seeing the impact protects you more than cutting hours does: burnout comes from giving without impact, not from giving too much.", "Učinek nastavi na 0,8 in ohrani 10 ur: energija ostane pri 79, dejansko daš 8 ur. Viden učinek te varuje bolj kot manj ur: izgorelost pride iz dajanja brez učinka, ne iz preveč dajanja."),
      L("Double the hours to 20 with the default settings: energy collapses to 24, and the help you actually give (4.9 hours) is barely more than with 10. Cut to 4 hours: energy 63, help 2.5.", "Podvoji ure na 20 pri privzetih nastavitvah: energija se sesede na 24, pomoč, ki jo res daš (4,9 ure), pa je komaj večja kot pri 10. Skrajšaj na 4 ure: energija 63, pomoč 2,5."),
      L("Otherish giving (self 0.6, impact 0.8): energy rises to 84 and help to 8.4 hours: giving energizes. Self-care alone (self 0.8, impact 0.1) helps less: energy 55, help 5.5.", "Preudarno dajanje (skrb zase 0,6, učinek 0,8): energija zraste na 84, pomoč na 8,4 ure: dajanje daje energijo. Le skrb zase (0,8, učinek 0,1) pomaga manj: energija 55, pomoč 5,5."),
    ],
    scenarios: { baseline: {}, otherish: { impact: 0.8, self: 0.6 } },
    dominance(s, f, p) {
      if (s.energy < 45) return L("Burning out: giving drains energy faster than it comes back.", "Izgorevanje: dajanje črpa energijo hitreje, kot se vrača.");
      if (s.energy < 70) return L("Strained: you still give, but each hour counts for less.", "Napeto: še daješ, a vsaka ura šteje manj.");
      return L("Sustainable: seeing your impact and caring for yourself keep your energy up.", "Vzdržno: viden učinek in skrb zase ohranjata energijo.");
    },
  },

  peakend: {
    title: L("Two selves: what you experience and what you remember", "Dva jaza: kaj doživiš in kaj si zapomniš"),
    time: L("minutes", "minute"), duration: 30, dt: 0.05,
    params: [
      { id: "length", label: L("Length of the main procedure (min)", "Dolžina glavnega posega (min)"), min: 2, max: 20, step: 1, value: 8 },
      { id: "peak", label: L("Worst pain (0–10)", "Najhujša bolečina (0–10)"), min: 1, max: 10, step: 0.5, value: 8 },
      { id: "endPain", label: L("Pain at the end of the main procedure", "Bolečina ob koncu glavnega posega"), min: 0, max: 10, step: 0.5, value: 7 },
      { id: "tail", label: L("Added minutes of milder pain at the end", "Dodane minute blažje bolečine na koncu"), min: 0, max: 10, step: 1, value: 0 },
    ],
    // Pain profile: linear rise to the peak at 60 % of the main procedure, linear to endPain at its end, then (if tail > 0)
    // linear from endPain down to 1 over the tail; 0 afterwards. Experienced (total) = integral of pain.
    // Remembered = peak-end average (max pain so far + pain at the moment the episode ends) / 2, frozen when it ends;
    // duration is ignored (duration neglect). Illustrative only (after Redelmeier & Kahneman 1996).
    init: (p) => ({ t: 0, pain: 0, peak: 0, total: 0, rem: 0, done: false }),
    step(s, p, t, dt) {
      const pk = Math.max(p.peak, p.endPain), up = 0.6 * p.length, nt = t + dt, end = p.length + p.tail;
      let pain = 0;
      if (nt <= up) pain = pk * nt / up;
      else if (nt <= p.length) pain = pk + (p.endPain - pk) * (nt - up) / (p.length - up);
      else if (nt <= end) pain = p.endPain + (Math.min(1, p.endPain) - p.endPain) * (nt - p.length) / p.tail;
      if (!s.done) {
        s.total += (s.pain + pain) / 2 * dt;
        s.peak = Math.max(s.peak, pain);
        s.rem = (s.peak + pain) / 2;
        if (nt >= end) { s.done = true; s.rem = (s.peak + s.pain) / 2; }
      }
      s.pain = pain; s.t = nt;
      return {};
    },
    series: [
      { id: "pain", label: L("Pain right now (experiencing self)", "Bolečina v tem trenutku (doživljajoči jaz)"), get: (s) => s.pain, wiki: true },
      { id: "remembered", label: L("Remembered pain (peak-end)", "Zapomnjena bolečina (vrh in konec)"), get: (s) => s.rem, wiki: true },
      { id: "total", label: L("Total pain experienced (pain × minutes)", "Skupna doživeta bolečina (bolečina × minute)"), get: (s) => s.total, axis: 2 },
    ],
    tryThis: [
      L("Default (patient A: 8 minutes, ends near the worst moment): total pain 43.2, remembered pain 7.5.", "Privzeto (bolnik A: 8 minut, konča se blizu najhujšega trenutka): skupna bolečina 43,2, zapomnjena 7,5."),
      L("Set the tail to 10 minutes (patient B): the same 8 minutes plus 10 minutes of fading pain. Total pain rises to 83.2, almost double, yet remembered pain falls to 4.5. The remembering self prefers the longer, worse episode.", "Rep nastavi na 10 minut (bolnik B): istih 8 minut in še 10 minut pojemajoče bolečine. Skupna bolečina zraste na 83,2, skoraj dvakrat, zapomnjena pa pade na 4,5. Zapomnjeni jaz izbere daljšo in hujšo epizodo."),
      L("Keep the tail at 0 and double the length to 16 minutes: total pain doubles to 86.4, but remembered pain stays at 7.5. Duration doesn't enter memory (duration neglect).", "Rep pusti na 0 in podvoji dolžino na 16 minut: skupna bolečina se podvoji na 86,4, zapomnjena ostane 7,5. Trajanje ne vstopi v spomin (zanemarjanje trajanja)."),
      L("Lower the pain at the end to 2 without a tail: total pain falls only to 35.2, but remembered pain drops to 5. How it ends counts as much as the worst moment.", "Bolečino ob koncu znižaj na 2 brez repa: skupna bolečina pade le na 35,2, zapomnjena pa na 5. Konec šteje toliko kot najhujši trenutek."),
    ],
    scenarios: { baseline: {}, tail: { tail: 10 } },
    dominance(s, f, p) {
      if (!s.done) return L("Episode in progress: the experiencing self feels each moment.", "Epizoda poteka: doživljajoči jaz čuti vsak trenutek.");
      return L("Episode over: memory keeps the peak and the end and drops the duration.", "Epizoda je končana: spomin ohrani vrh in konec, trajanje pa izpusti.");
    },
  },

  intuition: {
    title: L("Expert intuition: skill and confidence", "Intuicija strokovnjakov: znanje in samozavest"),
    time: L("years of practice", "leta prakse"), duration: 20, dt: 0.05,
    params: [
      { id: "validity", label: L("Validity of the environment (how predictable outcomes are)", "Veljavnost okolja (kako predvidljivi so izidi)"), min: 0, max: 1, step: 0.05, value: 0.9 },
      { id: "feedback", label: L("Quality of feedback (fast and clear)", "Kakovost povratne informacije (hitra in jasna)"), min: 0, max: 1, step: 0.05, value: 0.8 },
    ],
    // Skill S (0–100, accuracy above chance) grows toward the ceiling 100·validity at rate 0.4·feedback.
    // Confidence C grows with experience toward 90 at rate 0.15, and feedback pulls it toward S at rate 0.5·feedback.
    // Overconfidence = max(0, C − S). Illustrative only (after Kahneman & Klein 2009).
    init: () => ({ skill: 0, conf: 5 }),
    step(s, p, t, dt) {
      const learn = 0.4 * p.feedback * (100 * p.validity - s.skill);
      const grow = 0.15 * (90 - s.conf), check = 0.5 * p.feedback * (s.skill - s.conf);
      s.skill = Math.max(0, s.skill + learn * dt);
      s.conf = Math.max(0, Math.min(100, s.conf + (grow + check) * dt));
      return {};
    },
    series: [
      { id: "skill", label: L("Skill (accuracy above chance)", "Znanje (natančnost nad naključjem)"), get: (s) => s.skill, wiki: true },
      { id: "confidence", label: L("Subjective confidence", "Subjektivna samozavest"), get: (s) => s.conf, wiki: true },
      { id: "gap", label: L("Overconfidence (confidence − skill)", "Pretirana samozavest (samozavest − znanje)"), get: (s) => Math.max(0, s.conf - s.skill) },
    ],
    tryThis: [
      L("Default (firefighter or chess player: validity 0.9, feedback 0.8): skill and confidence rise together; after 5 years skill is 72 and confidence 63, and after 20 years both are at 90. Here intuition can be trusted.", "Privzeto (gasilec ali šahist: veljavnost 0,9, povratna informacija 0,8): znanje in samozavest rasteta skupaj; po 5 letih je znanje 72, samozavest 63, po 20 letih sta obe pri 90. Tu intuiciji lahko zaupamo."),
      L("Stock picker (validity 0.1, feedback 0.2): skill never rises above 8, but confidence climbs to 57. After 20 years the gap is 49 points and still growing: the illusion of validity.", "Borzni analitik (veljavnost 0,1, povratna informacija 0,2): znanje nikoli ne preseže 8, samozavest pa zraste na 57. Po 20 letih je razlika 49 točk in še raste: iluzija veljavnosti."),
      L("Predictable world, poor feedback (validity 0.9, feedback 0.15): skill can be learned, but slowly (23 after 5 years, 63 after 20), and in between confidence runs up to 23 points ahead. Better feedback is the lever.", "Predvidljiv svet, slaba povratna informacija (veljavnost 0,9, povratna informacija 0,15): znanje se da naučiti, a počasi (23 po 5 letih, 63 po 20), vmes pa samozavest prehiti znanje za do 23 točk. Vzvod je boljša povratna informacija."),
      L("Unpredictable world, good feedback (validity 0.3, feedback 0.8): skill quickly hits its ceiling of 30, and confidence settles at 46. Feedback reveals the limits but doesn't remove them.", "Nepredvidljiv svet, dobra povratna informacija (veljavnost 0,3, povratna informacija 0,8): znanje hitro doseže strop 30, samozavest se ustali pri 46. Povratna informacija pokaže meje, ne odpravi pa jih."),
    ],
    scenarios: { baseline: {}, stockpicker: { validity: 0.1, feedback: 0.2 } },
    dominance(s, f, p) {
      const gap = s.conf - s.skill;
      if (gap > 25) return L("Illusion of validity: confidence far exceeds skill.", "Iluzija veljavnosti: samozavest daleč presega znanje.");
      if (gap > 8) return L("Overconfident: experience feels like expertise faster than it becomes expertise.", "Pretirano samozavestno: izkušnje se zdijo strokovnost hitreje, kot to postanejo.");
      return L("Calibrated: confidence tracks real skill.", "Umerjeno: samozavest sledi pravemu znanju.");
    },
  },

  // ---------- The Psychology of Money (Morgan Housel) ----------
  compound: {
    title: L("Compounding: when you start and how long you stay", "Obrestno obrestovanje: kdaj začneš in kako dolgo vztrajaš"),
    time: L("years after age 20", "leta po 20. letu starosti"), duration: 60, dt: 0.05,
    params: [
      { id: "delay", label: L("Years before you start saving", "Leta, preden začneš varčevati"), min: 0, max: 30, step: 1, value: 0 },
      { id: "save", label: L("Saved per year (thousand €)", "Prihranek na leto (tisoč €)"), min: 1, max: 20, step: 1, value: 5 },
      { id: "ret", label: L("Real return per year (%)", "Realni donos na leto (%)"), min: 0, max: 10, step: 0.5, value: 6 },
      { id: "stop", label: L("Stop saving at age", "Nehaš varčevati pri starosti"), min: 40, max: 80, step: 1, value: 65 },
    ],
    // Wealth W (thousand €): dW/dt = ret·W + saving, saving = save while 20+delay ≤ age < stop. Continuous compounding,
    // no withdrawals: the investments keep compounding to age 80. Illustrative only (Claude's model, not Housel's numbers).
    init: () => ({ w: 0, paid: 0 }),
    step(s, p, t, dt) {
      const age = 20 + t, saving = age >= 20 + p.delay && age < p.stop ? p.save : 0;
      const growth = (p.ret / 100) * s.w;
      s.w += (growth + saving) * dt; s.paid += saving * dt;
      return { growth, saving };
    },
    series: [
      { id: "wealth", label: L("Wealth (thousand €)", "Premoženje (tisoč €)"), get: (s) => s.w, wiki: true },
      { id: "paid", label: L("Money you put in (thousand €)", "Denar, ki si ga vložil (tisoč €)"), get: (s) => s.paid, wiki: true },
      { id: "growth", label: L("Growth this year (thousand €/year)", "Rast v tem letu (tisoč €/leto)"), get: (s, f) => f.growth, axis: 2 },
    ],
    tryThis: [
      L("Default (5,000 € a year from age 20 to 65, 6 % real): you put in 225 thousand and have 1,152 thousand at 65. Keep the money invested to 80, without adding a cent, and it grows to 2,829 thousand: 59 % of the final sum appears after 65.", "Privzeto (5.000 € na leto od 20. do 65. leta, 6 % realno): vložiš 225 tisoč, pri 65 letih imaš 1.152 tisoč. Pusti denar naložen do 80. leta, ne da bi dodal en cent, in zraste na 2.829 tisoč: 59 % končne vsote nastane po 65. letu."),
      L("Start 10 years later (delay 10): you put in 175 thousand, only 22 % less, but at 65 you have 595 thousand, barely half. The first ten years are worth more than the last twenty.", "Začni 10 let pozneje (zamik 10): vložiš 175 tisoč, le 22 % manj, pri 65 letih pa imaš 595 tisoč, komaj polovico. Prvih deset let je vrednih več kot zadnjih dvajset."),
      L("Stop saving at 40 (stop 40, start at 20): 100 thousand put in, and at 65 you still have 862 thousand. Compare stopping at 65 but starting at 30 (delay 10): 175 thousand put in, 595 thousand at 65. Time beats amount.", "Nehaj varčevati pri 40 (konec 40, začetek pri 20): vložiš 100 tisoč, pri 65 letih pa imaš še vedno 862 tisoč. Primerjaj z začetkom pri 30 in koncem pri 65 (zamik 10): vložiš 175 tisoč, pri 65 imaš 595 tisoč. Čas premaga znesek."),
      L("Set the return to 3 %: the same savings give only 476 thousand at 65. Compounding needs both a return and time; Housel's point is that most people underrate the time.", "Donos nastavi na 3 %: isti prihranki dajo pri 65 letih le 476 tisoč. Obrestno obrestovanje potrebuje donos in čas; Housel poudarja, da večina ljudi podceni čas."),
    ],
    scenarios: { baseline: {}, late: { delay: 10 } },
    dominance(s, f, p) {
      if (f.saving > 0 && f.growth < f.saving) return L("Saving drives it: what you put in still exceeds what the money earns.", "Poganja ga varčevanje: vložek je še večji od tega, kar zasluži denar.");
      if (f.growth > 0) return L("Compounding drives it: the money now earns more each year than you put in.", "Poganja ga obrestovanje: denar zdaj vsako leto zasluži več, kot vložiš.");
      return L("Waiting: nothing invested yet.", "Čakanje: še nič ni naloženo.");
    },
  },

  goalposts: {
    title: L("Never enough: income, expectations and satisfaction", "Nikoli dovolj: dohodek, pričakovanja in zadovoljstvo"),
    time: L("years", "leta"), duration: 30, dt: 0.05,
    params: [
      { id: "growth", label: L("Income growth per year (%)", "Rast dohodka na leto (%)"), min: 0, max: 10, step: 0.5, value: 5 },
      { id: "adapt", label: L("How fast expectations adapt (per year)", "Kako hitro se pričakovanja prilagodijo (na leto)"), min: 0.1, max: 1, step: 0.05, value: 0.5 },
      { id: "peers", label: L("Who you compare yourself to (their income ÷ yours)", "S kom se primerjaš (njihov dohodek ÷ tvoj)"), min: 0.8, max: 1.5, step: 0.05, value: 1 },
    ],
    // Income I (index, starts at 100) grows at `growth`. Expectations E (= the lifestyle you feel you need, and spend) move
    // toward the reference peers·I at rate `adapt`. Satisfaction = 100·(I − E)/I ("happiness is results minus expectations").
    // Savings stock: dS/dt = I − E (negative = debt). Illustrative only (Claude's model of Housel's ch. 3 and 9).
    init: () => ({ inc: 100, exp: 100, sav: 0 }),
    step(s, p, t, dt) {
      const raise = (p.growth / 100) * s.inc, adjust = p.adapt * (p.peers * s.inc - s.exp), saving = s.inc - s.exp;
      s.inc += raise * dt; s.exp += adjust * dt; s.sav += saving * dt;
      return { raise, adjust, saving };
    },
    series: [
      { id: "income", label: L("Income (start = 100)", "Dohodek (začetek = 100)"), get: (s) => s.inc, wiki: true },
      { id: "expect", label: L("Expectations and spending", "Pričakovanja in poraba"), get: (s) => s.exp, wiki: true },
      { id: "satisfaction", label: L("Satisfaction (% of income left over)", "Zadovoljstvo (% dohodka, ki ostane)"), get: (s) => 100 * (s.inc - s.exp) / s.inc, axis: 2 },
      { id: "savings", label: L("Savings (years of starting income)", "Prihranki (v letih začetnega dohodka)"), get: (s) => s.sav / 100, axis: 2 },
    ],
    tryThis: [
      L("Default (income +5 % a year, expectations adapt at 0.5, you compare yourself to people like you): income more than quadruples in 30 years (447), but satisfaction settles at only about 9 %: expectations run just behind income.", "Privzeto (dohodek +5 % na leto, pričakovanja se prilagajajo s hitrostjo 0,5, primerjaš se z ljudmi, kot si ti): dohodek se v 30 letih več kot početveri (447), zadovoljstvo pa se ustali pri le okoli 9 %: pričakovanja tečejo tik za dohodkom."),
      L("Compare yourself to people who earn 20 % more (peers 1.2): the same income growth now leaves you at −9 %, always short, and after 30 years you are 6.1 years of starting income in debt. Housel's ladder of comparison: there is always someone above.", "Primerjaj se z ljudmi, ki zaslužijo 20 % več (primerjava 1,2): ista rast dohodka te zdaj pusti pri −9 %, vedno ti nekaj manjka, po 30 letih pa imaš za 6,1 leta začetnega dohodka dolga. Houslova lestev primerjanja: vedno je nekdo višje."),
      L("Stop the comparison (peers 0.8, a lifestyle below your means): satisfaction 27 % and savings of 18 years of starting income. The saving comes from expectations, not from income.", "Ustavi primerjanje (primerjava 0,8, življenje pod svojimi zmožnostmi): zadovoljstvo 27 % in prihranki za 18 let začetnega dohodka. Prihranek pride iz pričakovanj, ne iz dohodka."),
      L("Set income growth to 0 with the default settings: satisfaction falls to 0 and stays there. A raise feels good only while expectations haven't caught up.", "Rast dohodka nastavi na 0 pri privzetih nastavitvah: zadovoljstvo pade na 0 in tam ostane. Povišica prija le, dokler je pričakovanja ne dohitijo."),
    ],
    scenarios: { baseline: {}, ladder: { peers: 1.2 } },
    dominance(s, f, p) {
      const sat = (s.inc - s.exp) / s.inc;
      if (sat < -0.02) return L("Never enough: expectations are ahead of income; the gap is paid with debt.", "Nikoli dovolj: pričakovanja so pred dohodkom; razliko plačuješ z dolgom.");
      if (sat < 0.05) return L("Treadmill: expectations have caught up with income.", "Tekoči trak: pričakovanja so dohitela dohodek.");
      return L("Enough: income stays ahead of expectations, and the difference becomes savings.", "Dovolj: dohodek ostaja pred pričakovanji, razlika postane prihranek.");
    },
  },


  epigenome: {
    title: L("The information theory of aging: losing the epigenetic signal", "Informacijska teorija staranja: izguba epigenetskega signala"),
    time: L("age (years)", "starost (leta)"), duration: 100, dt: 0.05,
    params: [
      { id: "breaks", label: L("DNA breaks (× normal rate; ICE mice ≈ 1.5)", "Prelomi DNK (× običajna pogostost; miši ICE ≈ 1,5)"), min: 0.5, max: 2.5, step: 0.1, value: 1 },
      { id: "repair", label: L("Better restoration after repair (%)", "Boljša obnova po popravilu (%)"), min: 0, max: 50, step: 5, value: 0 },
      { id: "rpAge", label: L("Start of reprogramming at age (0 = never)", "Začetek reprogramiranja pri starosti (0 = nikoli)"), min: 0, max: 90, step: 5, value: 0 },
      { id: "rp", label: L("Reprogramming strength (per year)", "Moč reprogramiranja (na leto)"), min: 0.01, max: 0.2, step: 0.01, value: 0.05 },
    ],
    // Epigenetic information I (% of youthful signal). Each DNA break pulls chromatin factors (sirtuins) away to help repair;
    // not all return to their posts, so the signal decays: dI/dt = −c·breaks·(1 − repair)·(1 + age/40)·I. The (1 + age/40) term stands
    // for falling NAD⁺ with age. Reprogramming (OSK) pulls I back toward the youthful "backup copy": + rp·(100 − I).
    // c = ln2/160 so that at normal settings I halves by age 80. "Epigenetic age" maps I onto the age at which an untreated
    // person has the same I. Illustrative only (Claude's model of Sinclair's ch. 1–2 and 6), not fitted to data.
    init: () => ({ inf: 100, age: 0 }),
    step(s, p, t, dt) {
      const c = Math.LN2 / 160;
      const loss = c * p.breaks * (1 - p.repair / 100) * (1 + t / 40) * s.inf;
      const reset = p.rpAge > 0 && t >= p.rpAge ? p.rp * (100 - s.inf) : 0;
      s.inf += (reset - loss) * dt; s.age += dt;
      return { loss, reset };
    },
    series: [
      { id: "info", label: L("Epigenetic information (% of youth)", "Epigenetska informacija (% mladosti)"), get: (s) => s.inf, wiki: true },
      { id: "epiage", label: L("Epigenetic age (years)", "Epigenetska starost (leta)"), get: (s) => { const X = -Math.log(s.inf / 100) / (Math.LN2 / 160); return 40 * (Math.sqrt(1 + X / 20) - 1); }, axis: 2, wiki: true },
      { id: "age", label: L("Calendar age (years)", "Koledarska starost (leta)"), get: (s) => s.age, axis: 2 },
    ],
    tryThis: [
      L("Default: the epigenetic signal falls to 70 % at 50 and halves by 80; epigenetic age equals calendar age by construction.", "Privzeto: epigenetski signal pade na 70 % pri 50 letih in se do 80. leta razpolovi; epigenetska starost je po definiciji enaka koledarski."),
      L("ICE mice (breaks 1.5): more DNA breaks, the same genes. At 50 the epigenetic age is already 66.5 and at 80 it is 104: aging speeds up without any mutation.", "Miši ICE (prelomi 1,5): več prelomov DNK, isti geni. Pri 50 letih je epigenetska starost že 66,5, pri 80 pa 104: staranje se pospeši brez ene same mutacije."),
      L("Reprogramming from 50 (strength 0.05): the epigenetic age drops from 50 to 41.6 by 60 and settles near 37–38. Double the strength (0.1) and it settles near 22–24.", "Reprogramiranje od 50. leta (moč 0,05): epigenetska starost pade s 50 na 41,6 do 60. leta in se ustali pri okoli 37–38. Podvoji moč (0,1) in se ustali pri okoli 22–24."),
      L("Better restoration after repair (30 %) instead of reprogramming: at 80 the epigenetic age is 62.8. Slowing the loss helps, but only resetting turns the clock back.", "Boljša obnova po popravilu (30 %) namesto reprogramiranja: pri 80 letih je epigenetska starost 62,8. Upočasnjena izguba pomaga, nazaj pa uro zavrti le ponastavitev."),
    ],
    scenarios: { baseline: {}, ice: { breaks: 1.5 }, reprogram: { rpAge: 50 } },
    dominance(s, f) {
      if (f.reset > f.loss) return L("Reprogramming dominates: the signal is being restored faster than it is lost.", "Prevladuje reprogramiranje: signal se obnavlja hitreje, kot se izgublja.");
      if (f.reset > 0) return L("Balance: reprogramming nearly offsets the loss.", "Ravnovesje: reprogramiranje skoraj nadomesti izgubo.");
      return L("Noise dominates: every repair leaves a little less of the original signal.", "Prevladuje šum: vsako popravilo pusti malo manj izvirnega signala.");
    },
  },

  gompertz: {
    title: L("Why curing one disease adds little: the Gompertz law", "Zakaj ozdravitev ene bolezni doda malo: Gompertzov zakon"),
    time: L("age (years)", "starost (leta)"), duration: 120, dt: 0.05,
    params: [
      { id: "cure", label: L("Age-related deaths removed (%; cancer ≈ 25)", "Odpravljene smrti, povezane s starostjo (%; rak ≈ 25)"), min: 0, max: 90, step: 5, value: 0 },
      { id: "slow", label: L("Aging slowed by (%)", "Staranje upočasnjeno za (%)"), min: 0, max: 50, step: 5, value: 0 },
      { id: "from", label: L("Slowing starts at age", "Upočasnitev začne pri starosti"), min: 0, max: 80, step: 5, value: 0 },
      { id: "D", label: L("Mortality doubling time (years)", "Čas podvojitve umrljivosti (leta)"), min: 6, max: 12, step: 0.5, value: 8 },
    ],
    // Gompertz–Makeham hazard h = A + B·(1 − cure)·e^(g·b), g = ln2/D, with A = 0.0005/year (background deaths) and B = 0.00004.
    // b = biological age, which advances at (1 − slow) per year from age `from`. Survivors S (%): dS/dt = −h·S.
    // Expected years lived = ∫S/100 dt (to 120). Defaults give a life expectancy of about 80. Illustrative only (Claude's model).
    init: () => ({ sv: 100, bio: 0, yrs: 0 }),
    step(s, p, t, dt) {
      const g = Math.LN2 / p.D, h = 0.0005 + 0.00004 * (1 - p.cure / 100) * Math.exp(g * s.bio);
      const deaths = h * s.sv;
      s.yrs += (s.sv / 100) * dt; s.sv -= deaths * dt; s.bio += (t >= p.from ? 1 - p.slow / 100 : 1) * dt;
      return { deaths, hazard: h };
    },
    series: [
      { id: "survivors", label: L("Still alive (%)", "Še živih (%)"), get: (s) => s.sv, wiki: true },
      { id: "years", label: L("Expected years lived so far", "Pričakovana doživeta leta doslej"), get: (s) => s.yrs, axis: 2, wiki: true },
      { id: "hazard", label: L("Chance of dying this year (%)", "Verjetnost smrti v tem letu (%)"), get: (s, f) => 100 * f.hazard, axis: 2 },
    ],
    tryThis: [
      L("Default (doubling every 8 years): life expectancy about 80.4 years, median age at death 83.8; 31 % reach 90.", "Privzeto (podvojitev vsakih 8 let): pričakovana življenjska doba okoli 80,4 leta, mediana starosti ob smrti 83,8; 90 let doživi 31 %."),
      L("Remove a quarter of age-related deaths (cure 25, roughly cancer): only +3.1 years (83.5). Remove half (cancer and heart disease): 88.0. The other diseases of aging are waiting.", "Odpravi četrtino smrti, povezanih s starostjo (25, približno rak): le +3,1 leta (83,5). Odpravi polovico (rak in srčne bolezni): 88,0. Druge bolezni staranja čakajo."),
      L("Slow aging by 20 % from birth instead: 96.5 years, 71 % reach 90. Slowing aging beats curing even half of all diseases of aging.", "Raje upočasni staranje za 20 % od rojstva: 96,5 leta, 90 let doživi 71 %. Upočasnitev staranja premaga celo odpravo polovice bolezni staranja."),
      L("Start late: slowing by 20 % from 40 gives 87.5, from 60 only 83.5. The same gain is worth less the later it starts.", "Začni pozno: upočasnitev za 20 % od 40. leta da 87,5, od 60. leta le 83,5. Enak učinek je vreden manj, čim pozneje začne."),
    ],
    scenarios: { baseline: {}, cure: { cure: 25 }, slow: { slow: 20 } },
    dominance(s, f) {
      if (f.hazard < 0.002) return L("Background deaths dominate: accidents and infections, not aging.", "Prevladujejo smrti iz ozadja: nesreče in okužbe, ne staranje.");
      return L("Aging dominates: the death rate doubles every few years.", "Prevladuje staranje: umrljivost se podvoji vsakih nekaj let.");
    },
  },
  regimes: {
    title: L("The decline of constitutions (Republic VIII–IX)", "Propad državnih ureditev (Država VIII–IX)"),
    time: L("generations", "rodovi"), duration: 16, dt: 0.02,
    params: [
      { id: "drift", label: L("Corruption: sons who turn against their fathers' type (%/generation)", "Kvarjenje: sinovi, ki se obrnejo proti očetovemu tipu (%/rod)"), min: 1, max: 30, step: 1, value: 10 },
      { id: "edu", label: L("Strength of philosophical education (pull back to the best type)", "Moč filozofske vzgoje (vleče nazaj k najboljšemu tipu)"), min: 0, max: 2, step: 0.1, value: 0 },
      { id: "cycle", label: L("Tyranny overthrown, rule of the best restored (Polybius' cycle, %/generation)", "Tiranija strmoglavljena, vlada najboljših obnovljena (Polibijev krog, %/rod)"), min: 0, max: 100, step: 5, value: 0 },
    ],
    // Five stocks (% of citizens whose soul is ruled by each element): aristocratic (reason), timocratic (honour),
    // oligarchic (necessary desires, money), democratic (all desires equal), tyrannical (lawless desire).
    // Plato's story of father and son (545c–576b): each type's sons move to the next type at rate drift + 2·(share of the
    // next type), i.e. by spontaneous corruption plus imitation of the rising type, so each regime takes over in turn.
    // Education (Claude's addition) converts others back in proportion to the share of aristocrats: edu·a·x.
    // Cycle (Polybius, Histories VI, not Plato): tyrants are overthrown and the best take over again.
    // The regime of the city is the type with the largest share. Illustrative only (Claude's model).
    init: () => ({ a: 100, t: 0, o: 0, d: 0, y: 0 }),
    step(s, p, t, dt) {
      const m = p.drift / 100, c = p.cycle / 100, e = p.edu, f = (x, next) => x * (m + 2 * next / 100);
      const fa = f(s.a, s.t), ft = f(s.t, s.o), fo = f(s.o, s.d), fd = f(s.d, s.y), fy = c * s.y;
      const ga = s.a / 100, bt = e * ga * s.t, bo = e * ga * s.o, bd = e * ga * s.d, by = e * ga * s.y;
      s.a += (fy + bt + bo + bd + by - fa) * dt;
      s.t += (fa - ft - bt) * dt; s.o += (ft - fo - bo) * dt; s.d += (fo - fd - bd) * dt; s.y += (fd - fy - by) * dt;
      return {};
    },
    series: [
      { id: "a", label: L("Aristocratic (reason)", "Aristokratski (razum)"), get: (s) => s.a, wiki: true },
      { id: "t", label: L("Timocratic (honour)", "Timokratski (čast)"), get: (s) => s.t, wiki: true },
      { id: "o", label: L("Oligarchic (money)", "Oligarhični (denar)"), get: (s) => s.o, wiki: true },
      { id: "d", label: L("Democratic (freedom)", "Demokratični (svoboda)"), get: (s) => s.d, wiki: true },
      { id: "y", label: L("Tyrannical (lawless desire)", "Tiranski (brezzakonska strast)"), get: (s) => s.y, wiki: true },
    ],
    tryThis: [
      L("Default (10 % of sons turn each generation, and more follow the rising type): timocracy takes over after about 1.7 generations, oligarchy at 3.4, democracy at 5, tyranny at 6.5; by the end 95 % of souls are tyrannical, and nothing undoes it.", "Privzeto (v vsakem rodu se obrne 10 % sinov, več jih sledi tipu v vzponu): timokracija prevlada po približno 1,7 roda, oligarhija pri 3,4, demokracija pri 5, tiranija pri 6,5; na koncu je 95 % duš tiranskih in nič tega ne odpravi."),
      L("Set education to 1: the city slides into timocracy and oligarchy, but the remaining philosophers pull it back to aristocracy (around generation 7); it never reaches democracy or tyranny. Plato thinks even this cannot last, because rulers will one day miscalculate the nuptial number (546a–d).", "Vzgojo nastavi na 1: mesto zdrsne v timokracijo in oligarhijo, a preostali filozofi ga potegnejo nazaj v aristokracijo (okoli 7. roda); do demokracije in tiranije nikoli ne pride. Platon meni, da niti to ne more trajati, ker se bodo vladarji nekoč zmotili pri poročnem številu (546a–d)."),
      L("Set the cycle to 30 instead: after tyranny the best take over again and the sequence restarts (timocracy and oligarchy return around generation 11), as in Polybius' cycle of constitutions. Plato's own story has no way back.", "Raje nastavi krog na 30: po tiraniji znova prevzamejo oblast najboljši in zaporedje se začne od začetka (timokracija in oligarhija se vrneta okoli 11. roda), kot v Polibijevem krogu ureditev. Platonova zgodba nima poti nazaj."),
      L("Change the corruption rate (3 % or 25 %): tyranny arrives at generation 8.9 or 4.8, but the order never changes. In this model speed decides when, never which regime comes next; that is Plato's claim too.", "Spremeni stopnjo kvarjenja (3 % ali 25 %): tiranija pride v 8,9. ali 4,8. rodu, vrstni red pa se nikoli ne spremeni. V tem modelu hitrost odloča, kdaj, nikoli pa, katera ureditev pride naslednja; to trdi tudi Platon."),
    ],
    scenarios: { baseline: {}, education: { edu: 1 }, cycle: { cycle: 30 } },
    dominance(s) {
      const names = { a: L("an aristocracy", "aristokracija"), t: L("a timocracy", "timokracija"), o: L("an oligarchy", "oligarhija"), d: L("a democracy", "demokracija"), y: L("a tyranny", "tiranija") };
      const k = Object.keys(names).reduce((b, x) => (s[x] > s[b] ? x : b), "a");
      return L("The city is now " + names[k].en + ".", "Mesto je zdaj " + names[k].sl + ".");
    },
  },
  saas: {
    title: L("Audience first: from followers to paying customers", "Najprej občinstvo: od sledilcev do plačljivih strank"),
    time: L("months", "meseci"), duration: 24, dt: 0.02,
    params: [
      { id: "start", label: L("Month you start building an audience (the product launches in month 6)", "Mesec, ko začneš graditi občinstvo (izdelek izide v 6. mesecu)"), min: 0, max: 12, step: 1, value: 6 },
      { id: "content", label: L("New followers from content and marketing (people/month)", "Novi sledilci iz vsebin in trženja (ljudi/mesec)"), min: 0, max: 400, step: 10, value: 100 },
      { id: "conv", label: L("Followers who start paying each month after launch (%)", "Sledilci, ki po izidu vsak mesec začnejo plačevati (%)"), min: 0, max: 10, step: 0.5, value: 3 },
      { id: "churn", label: L("Customers who cancel each month (churn, %)", "Stranke, ki vsak mesec odpovedo (osip, %)"), min: 0, max: 20, step: 1, value: 5 },
      { id: "wom", label: L("Referrals: new followers per paying customer per month", "Priporočila: novi sledilci na plačljivo stranko na mesec"), min: 0, max: 1, step: 0.05, value: 0.2 },
    ],
    // Two stocks: audience A (followers, waitlist, newsletter) and paying customers P.
    // Inflow to A: content (from the start month on) + wom·P; outflow: 3 %/month lose interest, conv·A become customers (only after launch, month 6).
    // P loses churn·P. MRR = P · price ($27/month, the BizeeBee price from the author's 2014 article). Illustrative only (Claude's model).
    init: () => ({ A: 0, P: 0 }),
    step(s, p, t, dt) {
      const gain = (t >= p.start ? p.content : 0) + p.wom * s.P;
      const leave = 0.03 * s.A, buy = t >= 6 ? (p.conv / 100) * s.A : 0, lost = (p.churn / 100) * s.P;
      s.A += (gain - leave - buy) * dt; s.P += (buy - lost) * dt;
      return { gain, buy, lost };
    },
    series: [
      { id: "A", label: L("Audience (followers)", "Občinstvo (sledilci)"), get: (s) => s.A, wiki: true },
      { id: "P", label: L("Paying customers", "Plačljive stranke"), get: (s) => s.P, wiki: true },
    ],
    tryThis: [
      L("Default: you start building an audience only when the product launches (month 6). After a year you have about 44 paying customers, after two years about 300 (around $8,000 a month at $27).", "Privzeto: občinstvo začneš graditi šele ob izidu izdelka (6. mesec). Po enem letu imaš približno 44 plačljivih strank, po dveh letih okoli 300 (pri 27 $ približno 8.000 $ na mesec)."),
      L("Set the start month to 0 (audience first, the author\u2019s advice): launch day comes with about 550 followers, three months later there are 54 customers instead of 12, and the lead never closes (about 450 against 300 after two years).", "Začetni mesec nastavi na 0 (najprej občinstvo, avtoričin nasvet): na dan izida čaka okoli 550 sledilcev, tri mesece pozneje je strank 54 namesto 12, prednost pa se ne izgubi (po dveh letih okoli 450 proti 300)."),
      L("Keep start at 0 and raise churn to 15 %: you end with about 250 customers, fewer than the late start with normal churn. A leaky bucket wastes the audience you built; the balancing loop (B) of cancellations caps growth at conversions ÷ churn.", "Začetek pusti na 0 in osip dvigni na 15 %: na koncu imaš okoli 250 strank, manj kot pri poznem začetku z običajnim osipom. Luknjasto vedro zapravi zgrajeno občinstvo; uravnoteževalna zanka (B) odpovedi omeji rast na konverzije ÷ osip."),
      L("Raise referrals to 0.5: customers bring followers, who become customers (a reinforcing loop, R), and the audience grows faster every month (about 2,900 instead of 1,800 by month 24).", "Priporočila dvigni na 0,5: stranke pripeljejo sledilce, ti postanejo stranke (krepilna zanka, R), občinstvo pa raste vsak mesec hitreje (do 24. meseca okoli 2.900 namesto 1.800)."),
    ],
    scenarios: { late: {}, early: { start: 0 }, leaky: { start: 0, churn: 15 } },
    dominance(s, f) {
      const n = Math.round(s.P * 27), en = n.toLocaleString("en-US"), sl = n.toLocaleString("sl-SI");
      if (!f || s.P < 1) return L("No paying customers yet.", "Plačljivih strank še ni.");
      return f.buy > f.lost ? L(`Growing: about $${en} a month (at $27 per customer).`, `Rast: približno ${sl} $ na mesec (pri 27 $ na stranko).`) : L(`Leaking: cancellations outpace new customers; about $${en} a month.`, `Puščanje: odpovedi prehitevajo nove stranke; približno ${sl} $ na mesec.`);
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

