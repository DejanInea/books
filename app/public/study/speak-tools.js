// Practice tools for "Think Faster, Talk Smarter" (spontaneous speaking). Same contract as tools.js:
// a tool is { title: {en, sl}, mount(el, lang) }, embedded in a page with  > [!sim] id.
// Everything personal (plan, drafts, drill history) stays in this browser's localStorage.
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const store = {
  get: (k, d) => { try { return JSON.parse(localStorage.getItem("tfts:" + k)) ?? d; } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem("tfts:" + k, JSON.stringify(v)); } catch { /* private mode */ } },
};
const L = (o, lang) => (o && typeof o === "object" ? o[lang] ?? o.en : o);
const tryBox = (lang, items) => `<div class="sim-try"><b>${lang === "sl" ? "Poskusi" : "Try this"}</b><ul>${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`;
const words = (s) => (s.trim().match(/[\p{L}\p{N}'’-]+/gu) || []).length;
export const WPM = 140; // a calm conversational pace, words per minute
export const secondsFor = (n) => Math.round((n / WPM) * 60);

// ---------- 1. Anxiety Management Plan (chapter 1) ----------
// The techniques of the book's "Techniques for Minding Your Anxiety Symptom ABCs" table, plus two from the sample plans.
export const AMP_TECHNIQUES = [
  { id: "mindful", cat: "A", name: { en: "Practise mindfulness", sl: "Čuječnost" }, how: { en: "Notice and name the feeling: “Right now I'm nervous, because this matters. That's normal.” You are not the feeling.", sl: "Opazi in poimenuj občutek: »Zdaj sem nervozen, ker mi je pomembno. To je normalno.« Ti nisi občutek." } },
  { id: "excited", cat: "A", name: { en: "Reframe as excitement", sl: "Preokviri v vznemirjenje" }, how: { en: "Say “I am excited” (out loud if you can). Anxiety and excitement feel the same in the body; the label is yours.", sl: "Reci »Vznemirjen sem« (na glas, če lahko). Tesnoba in vznemirjenje se v telesu čutita enako; oznaka je tvoja." } },
  { id: "acknowledge", cat: "A", name: { en: "Acknowledge it's normal", sl: "Priznaj, da je normalno" }, how: { en: "Remind yourself that almost everyone in your place would feel the same. You are not the only one.", sl: "Spomni se, da bi skoraj vsak na tvojem mestu čutil enako. Nisi edini." } },
  { id: "breathe", cat: "B", name: { en: "Breathe: exhale twice as long", sl: "Dihaj: izdih dvakrat daljši" }, how: { en: "Belly breaths, in for 3, out for 6. Two or three rounds start to slow the heart and the speech.", sl: "Trebušni vdihi, vdih 3, izdih 6. Dva ali trije krogi začnejo upočasnjevati srce in govor." } },
  { id: "slow", cat: "B", name: { en: "Slow your movements", sl: "Upočasni gibe" }, how: { en: "Speech keeps pace with gestures. Slower hands, slower words.", sl: "Govor sledi kretnjam. Počasnejše roke, počasnejše besede." } },
  { id: "move", cat: "B", name: { en: "Move with purpose", sl: "Premikaj se z namenom" }, how: { en: "A few slow steps or a turn of the body as you change points uses up the adrenaline that makes you shake.", sl: "Nekaj počasnih korakov ali obrat telesa ob prehodu na novo misel porabi adrenalin, zaradi katerega se treseš." } },
  { id: "cool", cat: "B", name: { en: "Cool your body", sl: "Ohladi telo" }, how: { en: "Hold a cold bottle or glass: hands regulate body temperature, so you blush and sweat less.", sl: "V roki drži hladno steklenico ali kozarec: roke uravnavajo telesno temperaturo, zato manj zardevaš in se potiš." } },
  { id: "saliva", cat: "B", name: { en: "Salivate (beforehand)", sl: "Spodbudi slino (vnaprej)" }, how: { en: "Gum, a lozenge or warm water before you go in, not while you speak. Fixes the dry mouth.", sl: "Žvečilni gumi, pastila ali topla voda, preden vstopiš, ne med govorom. Proti suhim ustom." } },
  { id: "mantra", cat: "C", name: { en: "Positive mantra", sl: "Pozitivna mantra" }, how: { en: "“I have value to add.” “I've improvised out of tough spots before.” “It's not about me.”", sl: "»Imam kaj dodati.« »Iz težkih situacij sem se že izimproviziral.« »Ne gre zame.«" } },
  { id: "rewind", cat: "C", name: { en: "Rewind and question", sl: "Previj nazaj in vprašaj" }, how: { en: "Blanked out? Repeat what you just said, or ask the room a generic question you prepared (“How might this apply to your team?”).", sl: "Si izgubil nit? Ponovi, kar si pravkar rekel, ali sobi zastavi splošno vprašanje, ki si ga pripravil (»Kako bi to uporabili v svoji ekipi?«)." } },
  { id: "rational", cat: "C", name: { en: "Get rational", sl: "Bodi razumen" }, how: { en: "What are the real odds it goes badly? What's the worst that happens? People mostly watch themselves (spotlight effect).", sl: "Kakšne so v resnici možnosti, da gre narobe? Kaj je najhujše, kar se lahko zgodi? Ljudje večinoma opazujejo sebe (učinek žarometa)." } },
  { id: "present", cat: "C", name: { en: "Be present-oriented", sl: "Bodi v sedanjosti" }, how: { en: "Pull your mind out of future consequences: count back from 100 by 17, walk, listen to a song, talk to someone.", sl: "Um potegni iz prihodnjih posledic: štej nazaj od 100 po 17, sprehodi se, poslušaj pesem, pogovori se s kom." } },
  { id: "land", cat: "C", name: { en: "Land phrases to cut fillers", sl: "Pristani stavke proti mašilom" }, how: { en: "Finish each sentence out of breath, so the next thing you do is inhale, not “um”.", sl: "Vsak stavek končaj brez zraka, tako da je naslednje, kar narediš, vdih in ne »eee«." } },
];
const AMP_T = {
  en: { title: "Build your Anxiety Management Plan", pick: "Pick 3–5 techniques that fit you and the symptoms that bother you most.", cats: { A: "A · affective (feelings)", B: "B · behavioural (body)", C: "C · cognitive (thoughts)" },
    plan: "Your plan", name: "Name it (an acronym helps you remember it in the moment)", namePh: "e.g. BOOM, ARC …", suggest: "Initials of your picks", empty: "Nothing picked yet.",
    tooFew: "Pick at least three.", tooMany: "More than five is hard to recall under stress; keep the ones that matter most.", cover: "Covers", missing: "Nothing yet for", breath: "Breathing pacer (in 3 · out 6)", start: "Start", stop: "Stop", inhale: "in", exhale: "out", rounds: "rounds", print: "Card view", clear: "Clear",
    examples: "Sample plans from the book", tryThis: ["Pick the techniques for the symptom you feel first (shaky voice? blank mind? racing heart?).", "Name the plan with an acronym and write it on a card or in your phone.", "Run three rounds of the breathing pacer and notice your heart rate.", "Use the plan before your next meeting, then swap out what didn't help."] },
  sl: { title: "Sestavi svoj načrt za obvladovanje tesnobe", pick: "Izberi 3–5 tehnik, ki ti ustrezajo in naslovijo simptome, ki te najbolj motijo.", cats: { A: "A · afektivni (občutki)", B: "B · vedenjski (telo)", C: "C · kognitivni (misli)" },
    plan: "Tvoj načrt", name: "Poimenuj ga (kratica ti pomaga, da se ga spomniš v trenutku)", namePh: "npr. BOOM, ARC …", suggest: "Začetnice izbranih", empty: "Nič še ni izbrano.",
    tooFew: "Izberi vsaj tri.", tooMany: "Več kot pet si je pod stresom težko zapomniti; obdrži najpomembnejše.", cover: "Pokriva", missing: "Še nič za", breath: "Ritem dihanja (vdih 3 · izdih 6)", start: "Začni", stop: "Ustavi", inhale: "vdih", exhale: "izdih", rounds: "krogov", print: "Pogled kartice", clear: "Počisti",
    examples: "Vzorčna načrta iz knjige", tryThis: ["Najprej izberi tehnike za simptom, ki ga čutiš prvi (tresoč glas? prazna glava? razbijanje srca?).", "Načrt poimenuj s kratico in ga zapiši na kartico ali v telefon.", "Naredi tri kroge z ritmom dihanja in opazuj srčni utrip.", "Načrt uporabi pred naslednjim sestankom, nato zamenjaj, kar ni pomagalo."] },
};
const AMP_EXAMPLES = {
  en: [["BOOM", "Be present-oriented · Observe your movements · Oxygenate (exhale twice as long) · Mantra"], ["ARC", "Acknowledge anxiety is normal · Rationalize · Cool yourself down"]],
  sl: [["BOOM", "Bodi v sedanjosti (Be present) · Opazuj gibe (Observe) · Oksigeniraj, izdih dvakrat daljši · Mantra"], ["ARC", "Priznaj, da je tesnoba normalna (Acknowledge) · Razumsko presodi (Rationalize) · Ohladi se (Cool)"]],
};

function mountAmp(el, lang) {
  const tx = AMP_T[lang] || AMP_T.en;
  const st = store.get("amp", { picked: [], name: "" });
  el.classList.add("simw", "toolw", "amp");
  el.innerHTML = `
    <div class="sim-head"><b>${esc(tx.title)}</b><span class="sim-btns"><button class="small ghost" data-card>${tx.print}</button><button class="small ghost" data-clear>${tx.clear}</button></span></div>
    <p class="muted small">${esc(tx.pick)}</p>
    <div class="amp-cols">${["A", "B", "C"].map((c) => `<div><h4>${esc(tx.cats[c])}</h4>${AMP_TECHNIQUES.filter((t) => t.cat === c).map((t) => `
      <label class="amp-t"><input type="checkbox" data-t="${t.id}"><span><b>${esc(L(t.name, lang))}</b><br><small class="muted">${esc(L(t.how, lang))}</small></span></label>`).join("")}</div>`).join("")}</div>
    <div class="amp-plan">
      <h4>${tx.plan}</h4>
      <label class="small">${esc(tx.name)} <input data-name placeholder="${esc(tx.namePh)}" maxlength="24"></label>
      <div data-out></div>
    </div>
    <div class="breath"><h4>${tx.breath}</h4><div class="breath-row"><div class="breath-ball" data-ball><span data-phase></span></div>
      <div><button data-go>${tx.start}</button> <span class="muted small"><b data-rounds>0</b> ${tx.rounds}</span></div></div></div>
    <details class="small"><summary>${tx.examples}</summary><ul>${AMP_EXAMPLES[lang === "sl" ? "sl" : "en"].map(([a, b]) => `<li><b>${a}</b>: ${esc(b)}</li>`).join("")}</ul></details>
    ${tryBox(lang, tx.tryThis)}`;
  const nameI = el.querySelector("[data-name]");
  nameI.value = st.name || "";
  const draw = () => {
    const picked = AMP_TECHNIQUES.filter((t) => st.picked.includes(t.id));
    const cats = new Set(picked.map((t) => t.cat));
    const initials = picked.map((t) => L(t.name, lang).replace(/^[^\p{L}]*/u, "")[0]?.toUpperCase()).join("");
    const warn = picked.length && picked.length < 3 ? tx.tooFew : picked.length > 5 ? tx.tooMany : "";
    el.querySelector("[data-out]").innerHTML = picked.length ? `
      <div class="amp-card"><div class="amp-name">${esc(st.name || initials)}</div><ol>${picked.map((t) => `<li><b>${esc(L(t.name, lang))}</b>: ${esc(L(t.how, lang))}</li>`).join("")}</ol></div>
      <p class="small">${tx.suggest}: <b>${initials}</b> · ${tx.cover}: ${[...cats].sort().join(", ")}${cats.size < 3 ? ` · <span class="muted">${tx.missing}: ${["A", "B", "C"].filter((c) => !cats.has(c)).join(", ")}</span>` : ""}</p>
      ${warn ? `<p class="warn small">${esc(warn)}</p>` : ""}` : `<p class="muted small">${tx.empty}</p>`;
    el.querySelectorAll("[data-t]").forEach((i) => (i.checked = st.picked.includes(i.dataset.t)));
  };
  el.querySelectorAll("[data-t]").forEach((i) => (i.onchange = () => {
    st.picked = i.checked ? [...st.picked, i.dataset.t] : st.picked.filter((x) => x !== i.dataset.t);
    store.set("amp", st); draw();
  }));
  nameI.oninput = () => { st.name = nameI.value.trim(); store.set("amp", st); draw(); };
  el.querySelector("[data-clear]").onclick = () => { st.picked = []; st.name = ""; nameI.value = ""; store.set("amp", st); draw(); };
  el.querySelector("[data-card]").onclick = () => el.classList.toggle("card-only");
  // breathing pacer: 3 s in, 6 s out
  const ball = el.querySelector("[data-ball]"), phase = el.querySelector("[data-phase]"), go = el.querySelector("[data-go]");
  let timer = null, rounds = 0;
  const cycle = () => {
    ball.className = "breath-ball in"; phase.textContent = tx.inhale;
    timer = setTimeout(() => {
      ball.className = "breath-ball out"; phase.textContent = tx.exhale;
      timer = setTimeout(() => { el.querySelector("[data-rounds]").textContent = ++rounds; if (el.isConnected) cycle(); }, 6000);
    }, 3000);
  };
  go.onclick = () => {
    if (timer) { clearTimeout(timer); timer = null; ball.className = "breath-ball"; phase.textContent = ""; go.textContent = tx.start; return; }
    go.textContent = tx.stop; cycle();
  };
  draw();
}

// ---------- 2. Filler-word counter (chapters 1 and 7) ----------
export const FILLERS = {
  en: ["um", "umm", "uh", "uhh", "er", "erm", "like", "you know", "i mean", "so", "basically", "actually", "literally", "kind of", "sort of", "okay", "right", "just", "anyway"],
  sl: ["eee", "ee", "eem", "mmm", "hm", "no", "pač", "a ne", "a veš", "kao", "torej", "v bistvu", "recimo", "tako", "ful", "glih", "skratka", "dejansko", "nekako"],
};
// Count filler words/phrases in a transcript. Longer phrases first so "you know" isn't also counted as two words.
export function countFillers(text, lang = "en") {
  const list = [...(FILLERS[lang] || FILLERS.en)].sort((a, b) => b.length - a.length);
  let t = " " + text.toLowerCase().replace(/[^\p{L}\p{N}'’ ]+/gu, " ").replace(/\s+/g, " ") + " ";
  const hits = {};
  for (const f of list) {
    const re = new RegExp(` ${f.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?= )`, "g");
    const n = (t.match(re) || []).length;
    if (n) { hits[f] = n; t = t.replace(re, " ·"); }
  }
  const total = Object.values(hits).reduce((a, b) => a + b, 0);
  return { total, hits, words: words(text) };
}
const FIL_T = {
  en: { title: "Filler-word counter", lang: "Speech language", start: "● Start listening", stop: "■ Stop", noApi: "Your browser has no speech recognition (it works in Chrome and Edge). Paste or type a transcript below instead and enter how long you spoke.",
    paste: "…or paste a transcript", secs: "Seconds spoken", analyse: "Analyse", wpm: "words per minute", fpm: "fillers per minute", total: "fillers", words: "words", note: "Speech recognition often drops “um” and “uh”, so the count is a lower bound. Ask a friend to clap at each filler for a second opinion.",
    prompt: "Practice script: explain how to make a sandwich, one step per sentence, and land each sentence out of breath.", listening: "Listening …", ok: "Under about 3 fillers a minute nobody notices. Aim for pauses, not zero.", many: "Lots of fillers: try landing each sentence on the out-breath and pausing instead.",
    tryThis: ["Talk for 60 seconds about your morning routine, then look at fillers per minute.", "Repeat it, landing each sentence out of breath: does the count drop?", "Check your pace: around 120–160 words a minute is easy to follow; above 180 is rushed."] },
  sl: { title: "Števec mašil", lang: "Jezik govora", start: "● Začni poslušati", stop: "■ Ustavi", noApi: "Tvoj brskalnik nima prepoznavanja govora (deluje v Chromu in Edgeu). Spodaj prilepi ali vpiši prepis in vnesi, koliko časa si govoril.",
    paste: "… ali prilepi prepis", secs: "Sekund govora", analyse: "Analiziraj", wpm: "besed na minuto", fpm: "mašil na minuto", total: "mašil", words: "besed", note: "Prepoznavanje govora pogosto izpusti »eee« in »mmm«, zato je število spodnja meja. Prosi prijatelja, naj ob vsakem mašilu ploskne, za drugo mnenje.",
    prompt: "Vaja: razloži, kako narediš sendvič, en korak na stavek, in vsak stavek pristani brez zraka.", listening: "Poslušam …", ok: "Pod približno 3 mašili na minuto jih nihče ne opazi. Cilj so premori, ne nič mašil.", many: "Veliko mašil: vsak stavek pristani na izdihu in raje naredi premor.",
    tryThis: ["60 sekund govori o svoji jutranji rutini, nato poglej mašila na minuto.", "Ponovi in vsak stavek pristani brez zraka: ali število pade?", "Preveri tempo: okoli 120–160 besed na minuto je lahko slediti; nad 180 je prehitro."] },
};
function mountFillers(el, lang) {
  const tx = FIL_T[lang] || FIL_T.en;
  const SR = typeof window !== "undefined" && (window.SpeechRecognition || window.webkitSpeechRecognition);
  el.classList.add("simw", "toolw");
  el.innerHTML = `
    <div class="sim-head"><b>${esc(tx.title)}</b><span class="sim-btns">${tx.lang}: <select data-lang><option value="sl">slovenščina</option><option value="en">English</option></select>
      ${SR ? `<button data-rec>${tx.start}</button>` : ""}</span></div>
    <p class="small">${esc(tx.prompt)}</p>
    ${SR ? "" : `<p class="warn small">${esc(tx.noApi)}</p>`}
    <div class="fil-stats" data-stats></div>
    <div class="fil-live" data-live></div>
    <details ${SR ? "" : "open"}><summary class="small">${tx.paste}</summary>
      <textarea data-txt rows="5" style="width:100%"></textarea>
      <label class="small">${tx.secs} <input type="number" data-secs value="60" min="5" style="width:5rem"></label> <button class="small" data-an>${tx.analyse}</button></details>
    <p class="muted small">${esc(tx.note)}</p>
    ${tryBox(lang, tx.tryThis)}`;
  const sel = el.querySelector("[data-lang]"); sel.value = lang === "sl" ? "sl" : "en";
  const show = (text, secs) => {
    const r = countFillers(text, sel.value), min = Math.max(secs, 1) / 60;
    const fpm = r.total / min;
    el.querySelector("[data-stats]").innerHTML = `<span><b>${r.words}</b> ${tx.words}</span><span><b>${Math.round(r.words / min)}</b> ${tx.wpm}</span><span><b>${r.total}</b> ${tx.total}</span><span><b>${fpm.toFixed(1)}</b> ${tx.fpm}</span>
      ${r.total ? `<div class="small">${Object.entries(r.hits).sort((a, b) => b[1] - a[1]).map(([w, n]) => `<code>${esc(w)}</code> ×${n}`).join(" · ")}</div>` : ""}
      ${r.words > 20 ? `<div class="small ${fpm > 5 ? "warn" : "muted"}">${esc(fpm > 5 ? tx.many : tx.ok)}</div>` : ""}`;
    const list = [...(FILLERS[sel.value] || [])].sort((a, b) => b.length - a.length).map((f) => f.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    el.querySelector("[data-live]").innerHTML = esc(text).replace(new RegExp(`(^|[^\\p{L}])(${list.join("|")})(?=$|[^\\p{L}])`, "giu"), "$1<mark>$2</mark>");
  };
  el.querySelector("[data-an]").onclick = () => show(el.querySelector("[data-txt]").value, Number(el.querySelector("[data-secs]").value) || 60);
  if (!SR) return;
  let rec = null, t0 = 0, finalText = "", tick = null;
  const btn = el.querySelector("[data-rec]");
  btn.onclick = () => {
    if (rec) { rec.stop(); return; }
    rec = new SR(); rec.lang = sel.value === "sl" ? "sl-SI" : "en-US"; rec.continuous = true; rec.interimResults = true;
    finalText = ""; t0 = Date.now(); btn.textContent = tx.stop; el.querySelector("[data-live]").textContent = tx.listening;
    rec.onresult = (e) => {
      let interim = "";
      for (let i = e.resultIndex; i < e.results.length; i++) (e.results[i].isFinal ? (finalText += e.results[i][0].transcript + " ") : (interim += e.results[i][0].transcript));
      show(finalText + interim, (Date.now() - t0) / 1000);
    };
    rec.onend = () => { rec = null; clearInterval(tick); btn.textContent = tx.start; el.querySelector("[data-txt]").value = finalText.trim(); el.querySelector("[data-secs]").value = Math.round((Date.now() - t0) / 1000); };
    rec.onerror = () => rec && rec.stop();
    rec.start();
  };
}

// ---------- 3. Structures (chapter 5, Part II, Appendix 1) ----------
// Slot labels follow the book where confirmed; see the structure pages for confidence.
export const STRUCTURES = {
  wswnw: { name: { en: "What? So what? Now what?", sl: "Kaj? In kaj potem? Kaj zdaj?" }, use: { en: "Any answer, update, opinion, small talk, feedback", sl: "Vsak odgovor, poročilo, mnenje, kramljanje, povratna informacija" }, page: "structures/what-so-what-now-what",
    slots: [[{ en: "What?", sl: "Kaj?" }, { en: "The idea, fact or answer, in one sentence.", sl: "Ideja, dejstvo ali odgovor v enem stavku." }], [{ en: "So what?", sl: "In kaj potem?" }, { en: "Why it matters to this listener.", sl: "Zakaj je to pomembno temu poslušalcu." }], [{ en: "Now what?", sl: "Kaj zdaj?" }, { en: "The next step, question or action.", sl: "Naslednji korak, vprašanje ali dejanje." }]] },
  psb: { name: { en: "Problem, solution, benefit", sl: "Problem, rešitev, korist" }, use: { en: "Persuading, proposals, pitches", sl: "Prepričevanje, predlogi, predstavitve idej" }, page: "structures/problem-solution-benefit",
    slots: [[{ en: "Problem (or opportunity)", sl: "Problem (ali priložnost)" }, { en: "The pain or gap, in the listener's terms.", sl: "Bolečina ali vrzel, z besedami poslušalca." }], [{ en: "Solution", sl: "Rešitev" }, { en: "What you propose, concretely.", sl: "Kaj predlagaš, konkretno." }], [{ en: "Benefit", sl: "Korist" }, { en: "What changes for them if they say yes.", sl: "Kaj se zanje spremeni, če rečejo da." }]] },
  pitch: { name: { en: "Four pitch starters", sl: "Štirje začetki za predstavitev" }, use: { en: "Elevator pitch, selling an idea", sl: "Predstavitev v dvigalu, »prodaja« ideje" }, page: "structures/pitch-starters",
    slots: [[{ en: "What if you could …", sl: "Kaj, če bi lahko …" }, { en: "The possibility, framed for them.", sl: "Možnost, oblikovana zanje." }], [{ en: "… so that …", sl: "… tako da …" }, { en: "The benefit it unlocks.", sl: "Korist, ki jo odpre." }], [{ en: "For example, …", sl: "Na primer …" }, { en: "One concrete case or proof.", sl: "En konkreten primer ali dokaz." }], [{ en: "And that's not all: …", sl: "In to še ni vse: …" }, { en: "One extra benefit, then stop.", sl: "Še ena dodatna korist, nato nehaj." }]] },
  toast: { name: { en: "WHAT (toast, tribute, introduction)", sl: "WHAT (napitnica, poklonitev, predstavitev)" }, use: { en: "Toasts, tributes, introducing a speaker", sl: "Napitnice, poklonitve, predstavitev govornika" }, page: "structures/toast-what",
    slots: [[{ en: "W · Why are we here?", sl: "W · Zakaj smo tu?" }, { en: "Name the occasion.", sl: "Poimenuj priložnost." }], [{ en: "H · How am I connected?", sl: "H · Kako sem povezan?" }, { en: "Your link to the person or event.", sl: "Tvoja vez z osebo ali dogodkom." }], [{ en: "A · Anecdote", sl: "A · Anekdota" }, { en: "One short, kind, true story.", sl: "Ena kratka, prijazna, resnična zgodba." }], [{ en: "T · Thank / toast", sl: "T · Zahvala / napitnica" }, { en: "Raise the glass, thank, hand over.", sl: "Dvigni kozarec, zahvali se, predaj besedo." }]] },
  add: { name: { en: "ADD (answering a question)", sl: "ADD (odgovor na vprašanje)" }, use: { en: "Q&A, interviews, being asked “what do you think?”", sl: "Vprašanja in odgovori, razgovori, »kaj misliš?«" }, page: "structures/qa-add",
    slots: [[{ en: "A · Answer", sl: "A · Odgovor" }, { en: "Answer in one sentence first.", sl: "Najprej odgovori v enem stavku." }], [{ en: "D · Detail", sl: "D · Podrobnost" }, { en: "One example or piece of evidence.", sl: "En primer ali dokaz." }], [{ en: "D · Describe the value", sl: "D · Opiši vrednost" }, { en: "Why this answer matters to the asker.", sl: "Zakaj je odgovor pomemben spraševalcu." }]] },
  fb4i: { name: { en: "4 I's (feedback)", sl: "4 I (povratna informacija)" }, use: { en: "Giving feedback on the spot", sl: "Povratna informacija na mestu" }, page: "structures/feedback-4i",
    slots: [[{ en: "Information", sl: "Informacija" }, { en: "What you observed, specifically.", sl: "Kaj si opazil, konkretno." }], [{ en: "Impact", sl: "Učinek" }, { en: "Its effect on you, the team, the goal.", sl: "Njen učinek nate, ekipo, cilj." }], [{ en: "Invite input", sl: "Povabi k odzivu" }, { en: "Ask for their view before concluding.", sl: "Vprašaj za njihov pogled, preden skleneš." }], [{ en: "Indicate next steps", sl: "Nakaži naslednje korake" }, { en: "Agree what happens next.", sl: "Dogovorita se, kaj sledi." }]] },
  aaa: { name: { en: "AAA (apology)", sl: "AAA (opravičilo)" }, use: { en: "Saying sorry for a mistake", sl: "Opravičilo za napako" }, page: "structures/apology-aaa",
    slots: [[{ en: "Acknowledge", sl: "Priznaj" }, { en: "Name what you did, without “if” or “but”.", sl: "Poimenuj, kaj si naredil, brez »če« in »ampak«." }], [{ en: "Appreciate the impact", sl: "Priznaj posledice" }, { en: "Show you understand how it affected them.", sl: "Pokaži, da razumeš, kako je vplivalo nanje." }], [{ en: "Amend", sl: "Popravi" }, { en: "What you'll do to fix it and prevent it.", sl: "Kaj boš naredil, da popraviš in preprečiš." }]] },
};

function mountBuilder(el, lang) {
  const T = lang === "sl"
    ? { title: "Sestavljalnik strukture", pick: "Struktura", use: "Za", out: "Tvoj oris", words: "besed", time: "pribl. {s} s govora pri mirnem tempu", long: "Za spontan odgovor je to dolgo: skrajšaj na eno misel na korak.", copy: "Kopiraj", copied: "Kopirano", clear: "Počisti",
        tryThis: ["Izberi »Kaj? In kaj potem? Kaj zdaj?« in odgovori na »Kako je šel tvoj teden?«.", "Isti dogodek zapiši še v »Problem, rešitev, korist«: kako se spremeni poudarek?", "Vsako polje omeji na en stavek; spontan odgovor naj bo krajši od 60 sekund."] }
    : { title: "Structure builder", pick: "Structure", use: "For", out: "Your outline", words: "words", time: "about {s} s of speech at a calm pace", long: "That's long for a spontaneous answer: cut to one idea per step.", copy: "Copy", copied: "Copied", clear: "Clear",
        tryThis: ["Pick “What? So what? Now what?” and answer “How was your week?”.", "Write the same event as “Problem, solution, benefit”: how does the emphasis change?", "Limit each box to one sentence; a spontaneous answer should run under 60 seconds."] };
  const drafts = store.get("drafts", {});
  let cur = store.get("builder-cur", "wswnw");
  if (!STRUCTURES[cur]) cur = "wswnw";
  el.classList.add("simw", "toolw");
  el.innerHTML = `
    <div class="sim-head"><b>${esc(T.title)}</b><span class="sim-btns">${T.pick}: <select data-s>${Object.entries(STRUCTURES).map(([k, s]) => `<option value="${k}">${esc(L(s.name, lang))}</option>`).join("")}</select></span></div>
    <p class="small muted" data-use></p>
    <div class="sim-body"><div class="sim-controls" data-slots></div>
      <div><h4>${T.out}</h4><div class="outline" data-out></div><p class="small" data-meta></p>
        <button class="small" data-copy>${T.copy}</button> <button class="small ghost" data-clear>${T.clear}</button></div></div>
    ${tryBox(lang, T.tryThis)}`;
  const sel = el.querySelector("[data-s]");
  const render = () => {
    const s = STRUCTURES[cur], d = (drafts[cur] ||= []);
    sel.value = cur;
    el.querySelector("[data-use]").textContent = `${T.use}: ${L(s.use, lang)}`;
    el.querySelector("[data-slots]").innerHTML = s.slots.map(([lab, hint], i) => `<label><b>${esc(L(lab, lang))}</b><textarea rows="2" data-i="${i}" placeholder="${esc(L(hint, lang))}">${esc(d[i] || "")}</textarea></label>`).join("");
    el.querySelectorAll("textarea[data-i]").forEach((ta) => (ta.oninput = () => { d[ta.dataset.i] = ta.value; store.set("drafts", drafts); out(); }));
    out();
  };
  const out = () => {
    const s = STRUCTURES[cur], d = drafts[cur] || [];
    const text = s.slots.map((_, i) => (d[i] || "").trim()).filter(Boolean).join(" ");
    el.querySelector("[data-out]").innerHTML = s.slots.map(([lab], i) => `<p><span class="slot">${esc(L(lab, lang))}</span> ${esc(d[i] || "…")}</p>`).join("");
    const n = words(text), sec = secondsFor(n);
    el.querySelector("[data-meta]").innerHTML = `<b>${n}</b> ${T.words} · ${T.time.replace("{s}", sec)}${sec > 90 ? `<br><span class="warn">${T.long}</span>` : ""}`;
  };
  sel.onchange = () => { cur = sel.value; store.set("builder-cur", cur); render(); };
  el.querySelector("[data-clear]").onclick = () => { drafts[cur] = []; store.set("drafts", drafts); render(); };
  el.querySelector("[data-copy]").onclick = async (e) => {
    const s = STRUCTURES[cur], d = drafts[cur] || [];
    try { await navigator.clipboard.writeText(s.slots.map(([lab], i) => `${L(lab, lang)} ${d[i] || ""}`).join("\n")); e.target.textContent = T.copied; setTimeout(() => (e.target.textContent = T.copy), 1200); } catch { /* no clipboard */ }
  };
  render();
}

// ---------- 4. Spot-speaking drill (chapter 5 and Part II) ----------
export const PROMPTS = {
  smalltalk: { label: { en: "Small talk", sl: "Kramljanje" }, s: "wswnw", p: {
    en: ["So, how do you know the host?", "What's been keeping you busy lately?", "Have you read or watched anything good recently?", "How was your weekend?", "What do you think of this place?", "Where's the best place you've travelled?", "What got you into your line of work?", "Any plans for the holidays?"],
    sl: ["Od kod pa poznaš gostitelja?", "Kaj te zadnje čase zaposluje?", "Si v zadnjem času prebral ali gledal kaj dobrega?", "Kako je bil vikend?", "Kaj praviš o tem kraju?", "Kje ti je bilo na potovanjih najlepše?", "Kako si zašel v svoj poklic?", "Kakšni načrti za praznike?"] } },
  opinion: { label: { en: "“What do you think?”", sl: "»Kaj misliš?«" }, s: "add", p: {
    en: ["What do you think about working from home?", "Should our team meet less often?", "Is it worth learning a new language as an adult?", "What's one thing you'd change about your job?", "Do you think AI will help or hurt your field?", "Should meetings have a hard 25-minute limit?", "Is it better to be fast or thorough?", "What's the most useful skill you learned at school?"],
    sl: ["Kaj misliš o delu od doma?", "Bi se morala naša ekipa sestajati redkeje?", "Se splača učiti nov jezik v odrasli dobi?", "Kaj bi spremenil pri svojem delu?", "Bo umetna inteligenca tvojemu področju pomagala ali škodila?", "Bi morali biti sestanki omejeni na 25 minut?", "Je bolje biti hiter ali temeljit?", "Katera najbolj uporabna veščina, ki si se je naučil v šoli?"] } },
  qa: { label: { en: "Q&A after a talk", sl: "Vprašanja po predstavitvi" }, s: "add", p: {
    en: ["Why should we trust these numbers?", "What would you do differently next time?", "How does this affect our budget?", "Isn't this just what we tried last year?", "What's the biggest risk in your plan?", "Who else have you talked to about this?", "How long until we see results?", "What happens if it doesn't work?"],
    sl: ["Zakaj bi verjeli tem številkam?", "Kaj bi naslednjič naredil drugače?", "Kako to vpliva na naš proračun?", "Ali ni to isto, kar smo poskusili lani?", "Kaj je največje tveganje v tvojem načrtu?", "S kom vse si se o tem že pogovoril?", "Kdaj bomo videli rezultate?", "Kaj, če ne bo delovalo?"] } },
  toast: { label: { en: "Toast or introduction", sl: "Napitnica ali predstavitev" }, s: "toast", p: {
    en: ["Say a few words for a colleague who's retiring.", "Introduce the next speaker, whom you met ten minutes ago.", "Give a toast at a friend's birthday dinner.", "Welcome a new team member at the Monday meeting.", "Thank the organisers at the end of a conference.", "Say something at your sibling's engagement party."],
    sl: ["Reci nekaj besed za sodelavca, ki gre v pokoj.", "Predstavi naslednjega govornika, ki si ga spoznal pred desetimi minutami.", "Nazdravi na prijateljevi rojstnodnevni večerji.", "Pozdravi novega člana ekipe na ponedeljkovem sestanku.", "Ob koncu konference se zahvali organizatorjem.", "Reci nekaj na zaroki brata ali sestre."] } },
  pitch: { label: { en: "Pitch an idea", sl: "Predstavi idejo" }, s: "pitch", p: {
    en: ["Pitch a four-day work week to your boss.", "Convince a friend to read your favourite book.", "Propose a new tool your team should use.", "Pitch your town to a tourist.", "Ask your neighbours to share a lawnmower.", "Pitch a side project to an investor in an elevator."],
    sl: ["Šefu predstavi štiridnevni delovni teden.", "Prijatelja prepričaj, naj prebere tvojo najljubšo knjigo.", "Predlagaj novo orodje, ki naj ga uporablja ekipa.", "Turistu predstavi svoj kraj.", "Sosede prosi, da bi si delili kosilnico.", "V dvigalu investitorju predstavi svoj stranski projekt."] } },
  feedback: { label: { en: "Feedback", sl: "Povratna informacija" }, s: "fb4i", p: {
    en: ["A colleague keeps interrupting in meetings.", "A team member's report was excellent: tell them why.", "Your friend asks what you honestly thought of their presentation.", "A colleague missed a deadline that affected you.", "Your manager asks for feedback on their leadership.", "A new colleague's emails are far too long."],
    sl: ["Sodelavec na sestankih vedno znova skače v besedo.", "Poročilo člana ekipe je bilo odlično: povej mu, zakaj.", "Prijatelj te vpraša, kaj si iskreno mislil o njegovi predstavitvi.", "Sodelavec je zamudil rok, kar je vplivalo nate.", "Vodja te prosi za povratno informacijo o svojem vodenju.", "Novi sodelavec piše predolga sporočila."] } },
  apology: { label: { en: "Apology", sl: "Opravičilo" }, s: "aaa", p: {
    en: ["You forgot a friend's birthday.", "You shared a document with the wrong client.", "You snapped at a colleague in a meeting.", "You arrived 20 minutes late to an important call.", "You called someone by the wrong name.", "You took credit for a teammate's idea."],
    sl: ["Pozabil si na prijateljev rojstni dan.", "Dokument si poslal napačni stranki.", "Na sestanku si bil osoren do sodelavca.", "Na pomemben klic si zamudil 20 minut.", "Nekoga si poklical z napačnim imenom.", "Pripisal si si zasluge za idejo sodelavca."] } },
};
const SPOT_T = {
  en: { title: "Spot-speaking drill", sit: "Situation", any: "Random", prep: "Thinking time", talk: "Speaking time", scaffold: "Show structure", next: "New prompt", ready: "Press “New prompt”. Read it, breathe out, and answer out loud.", think: "Think", speak: "Speak!", done: "Time. How did it go?",
    checks: ["I used the structure (or another one)", "I made one clear point", "I ended on a landing or a next step", "I paused instead of filling", "I stayed within time"], again: "Missed take: same prompt again", tally: "Drills done", sec: "s",
    tryThis: ["Start with 5 s thinking time and 60 s speaking; drop thinking time to 0 when it feels easy.", "Turn off “Show structure” once the structures come automatically.", "Go for “mediocre”: a plain, clear answer beats a brilliant one you never start."] },
  sl: { title: "Vaja govorjenja na mestu", sit: "Situacija", any: "Naključno", prep: "Čas za razmislek", talk: "Čas za govor", scaffold: "Pokaži strukturo", next: "Nova naloga", ready: "Pritisni »Nova naloga«. Preberi jo, izdihni in odgovori na glas.", think: "Razmisli", speak: "Govori!", done: "Čas je potekel. Kako je šlo?",
    checks: ["Uporabil sem strukturo (ali drugo)", "Povedal sem eno jasno misel", "Končal sem s pristankom ali naslednjim korakom", "Raje sem naredil premor kot mašil", "Ostal sem v času"], again: "Zgrešen posnetek: ista naloga še enkrat", tally: "Opravljenih vaj", sec: "s",
    tryThis: ["Začni s 5 s razmisleka in 60 s govora; ko gre zlahka, razmislek skrajšaj na 0.", "Ko strukture pridejo same, izklopi »Pokaži strukturo«.", "Ciljaj na »povprečno«: preprost, jasen odgovor je boljši od briljantnega, ki ga nikoli ne začneš."] },
};
function mountSpot(el, lang) {
  const tx = SPOT_T[lang] || SPOT_T.en;
  const st = store.get("spot", { n: 0, sit: "any", prep: 5, talk: 60, scaffold: true });
  el.classList.add("simw", "toolw");
  el.innerHTML = `
    <div class="sim-head"><b>${esc(tx.title)}</b><span class="sim-btns small">${tx.tally}: <b data-n>${st.n}</b></span></div>
    <div class="tool-bar small">${tx.sit}: <select data-sit><option value="any">${tx.any}</option>${Object.entries(PROMPTS).map(([k, v]) => `<option value="${k}">${esc(L(v.label, lang))}</option>`).join("")}</select>
      ${tx.prep}: <select data-prep>${[0, 5, 10, 20].map((v) => `<option>${v}</option>`).join("")}</select> ${tx.sec}
      ${tx.talk}: <select data-talk>${[30, 60, 90, 120].map((v) => `<option>${v}</option>`).join("")}</select> ${tx.sec}
      <label class="chk"><input type="checkbox" data-sc> ${tx.scaffold}</label>
      <button data-next>${tx.next}</button></div>
    <div class="spot-card" data-card><p class="muted">${esc(tx.ready)}</p></div>
    ${tryBox(lang, tx.tryThis)}`;
  const $ = (q) => el.querySelector(q);
  $("[data-sit]").value = st.sit; $("[data-prep]").value = st.prep; $("[data-talk]").value = st.talk; $("[data-sc]").checked = st.scaffold;
  const save = () => { st.sit = $("[data-sit]").value; st.prep = +$("[data-prep]").value; st.talk = +$("[data-talk]").value; st.scaffold = $("[data-sc]").checked; store.set("spot", st); };
  ["[data-sit]", "[data-prep]", "[data-talk]", "[data-sc]"].forEach((q) => ($(q).onchange = save));
  let timer = null, current = null;
  const run = (sitKey, prompt) => {
    clearInterval(timer);
    const sit = PROMPTS[sitKey], s = STRUCTURES[sit.s];
    current = { sitKey, prompt };
    const card = $("[data-card]");
    card.innerHTML = `<div class="small muted">${esc(L(sit.label, lang))}</div><p class="spot-q">${esc(prompt)}</p>
      ${st.scaffold ? `<div class="spot-sc"><b>${esc(L(s.name, lang))}</b>: ${s.slots.map(([lab]) => `<span class="slot">${esc(L(lab, lang))}</span>`).join(" → ")}</div>` : ""}
      <div class="spot-timer"><span data-phase></span> <b data-left></b><div class="bar"><i data-bar></i></div></div><div data-after></div>`;
    let phase = st.prep ? "think" : "speak", left = st.prep || st.talk, total = left;
    const paint = () => { $("[data-phase]").textContent = phase === "think" ? tx.think : tx.speak; $("[data-left]").textContent = left + " " + tx.sec; $("[data-bar]").style.width = (100 * (1 - left / total)) + "%"; card.dataset.phase = phase; };
    paint();
    timer = setInterval(() => {
      if (!el.isConnected) return clearInterval(timer);
      if (--left > 0) return paint();
      if (phase === "think") { phase = "speak"; left = total = st.talk; return paint(); }
      clearInterval(timer); card.dataset.phase = "done"; $("[data-phase]").textContent = tx.done; $("[data-left]").textContent = ""; $("[data-bar]").style.width = "100%";
      st.n++; store.set("spot", st); $("[data-n]").textContent = st.n;
      $("[data-after]").innerHTML = `<div class="spot-checks">${tx.checks.map((c) => `<label class="chk"><input type="checkbox"> ${esc(c)}</label>`).join("<br>")}</div><button class="small ghost" data-again>${tx.again}</button>`;
      $("[data-again]").onclick = () => run(current.sitKey, current.prompt);
    }, 1000);
  };
  $("[data-next]").onclick = () => {
    save();
    const keys = Object.keys(PROMPTS), sitKey = st.sit === "any" ? keys[Math.floor(Math.random() * keys.length)] : st.sit;
    const list = L(PROMPTS[sitKey].p, lang);
    let prompt; do { prompt = list[Math.floor(Math.random() * list.length)]; } while (list.length > 1 && current && prompt === current.prompt);
    run(sitKey, prompt);
  };
}

// ---------- 5. Concision trainer (chapter 6) ----------
export const HEDGES = {
  en: ["i think", "i guess", "i feel like", "just", "really", "very", "basically", "actually", "kind of", "sort of", "maybe", "perhaps", "in order to", "at the end of the day", "it is important to note that", "needless to say", "to be honest", "in my opinion", "as you know", "the fact that", "going forward", "you know"],
  sl: ["mislim, da", "se mi zdi", "pravzaprav", "v bistvu", "res", "zelo", "nekako", "morda", "mogoče", "z namenom, da", "na koncu dneva", "treba je poudariti, da", "po mojem mnenju", "kot veste", "dejstvo, da", "v nadaljevanju", "iskreno povedano", "skratka", "pač", "tako rekoč"],
};
export function analyseText(text, lang = "en") {
  const sentences = text.split(/(?<=[.!?])\s+/).map((s) => s.trim()).filter((s) => words(s));
  const lower = " " + text.toLowerCase().replace(/\s+/g, " ") + " ";
  const hedges = (HEDGES[lang] || HEDGES.en).map((h) => [h, (lower.match(new RegExp(`(^|[^\\p{L}])${h.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?=$|[^\\p{L}])`, "gu")) || []).length]).filter(([, n]) => n);
  const n = words(text);
  return { words: n, sentences: sentences.length, avg: sentences.length ? n / sentences.length : 0, long: sentences.filter((s) => words(s) > 25).length, longWords: (text.match(/\p{L}{13,}/gu) || []).length, hedges, seconds: secondsFor(n) };
}
const CON_T = {
  en: { title: "Concision trainer: cut it in half", orig: "Your first version (write or paste what you'd say)", point: "The point is …", pointPh: "Say your whole message in one sentence.", short: "Now say it in half the words", target: "target", words: "words", sentences: "sentences", avg: "words per sentence", long: "sentences over 25 words", longWords: "very long words", hedges: "Hedges and padding", none: "none found", time: "about {s} s spoken", ok: "Within target.", over: "Still {n} words over.",
    sample: "Example", sampleText: "So, basically, I just wanted to say that I think, at the end of the day, it is important to note that the new scheduling system is really kind of complicated and maybe we should perhaps consider the fact that a lot of people in the team actually find it very confusing, so going forward we might want to look at some training or something like that.",
    tryThis: ["Load the example and cut it to half the words without losing the point.", "Write “The point is …” first; then check every sentence of your answer serves it.", "Tell me the time, don't build me the clock: delete background the listener didn't ask for."] },
  sl: { title: "Vaja jedrnatosti: skrajšaj na polovico", orig: "Prva različica (napiši ali prilepi, kar bi rekel)", point: "Bistvo je …", pointPh: "Celo sporočilo povej v enem stavku.", short: "Zdaj isto povej s pol manj besedami", target: "cilj", words: "besed", sentences: "stavkov", avg: "besed na stavek", long: "stavkov z več kot 25 besedami", longWords: "zelo dolgih besed", hedges: "Omahovanja in polnila", none: "ni najdenih", time: "pribl. {s} s govora", ok: "V okviru cilja.", over: "Še {n} besed preveč.",
    sample: "Primer", sampleText: "Torej, v bistvu sem hotel samo povedati, da se mi zdi, da je treba poudariti, da je novi sistem za urnike res nekako zapleten in bi morda mogoče morali upoštevati dejstvo, da ga veliko ljudi v ekipi pravzaprav dojema kot zelo zmeden, zato bi v nadaljevanju lahko razmislili o kakšnem usposabljanju ali čem podobnem.",
    tryThis: ["Naloži primer in ga skrajšaj na polovico besed, ne da bi izgubil bistvo.", "Najprej napiši »Bistvo je …«; nato preveri, ali vsak stavek odgovora služi temu.", "Povej mi, koliko je ura, ne sestavljaj mi ure: izbriši ozadje, za katero poslušalec ni vprašal."] },
};
function mountConcise(el, lang) {
  const tx = CON_T[lang] || CON_T.en;
  const st = store.get("concise", { orig: "", point: "", short: "" });
  el.classList.add("simw", "toolw");
  el.innerHTML = `
    <div class="sim-head"><b>${esc(tx.title)}</b><span class="sim-btns"><button class="small ghost" data-sample>${tx.sample}</button></span></div>
    <label class="small"><b>1.</b> ${tx.orig}<textarea data-k="orig" rows="4" style="width:100%"></textarea></label>
    <div class="con-stats small" data-s1></div>
    <label class="small"><b>2.</b> ${tx.point}<input data-k="point" placeholder="${esc(tx.pointPh)}" style="width:100%"></label>
    <label class="small"><b>3.</b> ${tx.short} <span data-target></span><textarea data-k="short" rows="3" style="width:100%"></textarea></label>
    <div class="con-stats small" data-s2></div>
    ${tryBox(lang, tx.tryThis)}`;
  const $ = (q) => el.querySelector(q);
  const stats = (a) => `<span><b>${a.words}</b> ${tx.words}</span><span><b>${a.sentences}</b> ${tx.sentences}</span><span><b>${a.avg.toFixed(1)}</b> ${tx.avg}</span><span><b>${a.long}</b> ${tx.long}</span><span><b>${a.longWords}</b> ${tx.longWords}</span><span>${tx.time.replace("{s}", a.seconds)}</span>
    <div>${tx.hedges}: ${a.hedges.length ? a.hedges.map(([h, n]) => `<code>${esc(h)}</code>${n > 1 ? " ×" + n : ""}`).join(" · ") : `<span class="muted">${tx.none}</span>`}</div>`;
  const draw = () => {
    const lg = lang === "sl" ? "sl" : "en", a = analyseText(st.orig, lg), b = analyseText(st.short, lg), target = Math.max(1, Math.round(a.words / 2));
    $("[data-s1]").innerHTML = st.orig.trim() ? stats(a) : "";
    $("[data-target]").innerHTML = a.words ? `(${tx.target}: ≤ <b>${target}</b> ${tx.words})` : "";
    $("[data-s2]").innerHTML = st.short.trim() ? stats(b) + `<div class="${b.words <= target ? "ok" : "warn"}">${b.words <= target ? tx.ok : tx.over.replace("{n}", b.words - target)}</div>` : "";
  };
  el.querySelectorAll("[data-k]").forEach((i) => { i.value = st[i.dataset.k] || ""; i.oninput = () => { st[i.dataset.k] = i.value; store.set("concise", st); draw(); }; });
  $("[data-sample]").onclick = () => { st.orig = tx.sampleText; $("[data-k=orig]").value = st.orig; store.set("concise", st); draw(); };
  draw();
}

export const SPEAK_TOOLS = {
  amp: { title: { en: AMP_T.en.title, sl: AMP_T.sl.title }, mount: mountAmp },
  fillers: { title: { en: FIL_T.en.title, sl: FIL_T.sl.title }, mount: mountFillers },
  spot: { title: { en: SPOT_T.en.title, sl: SPOT_T.sl.title }, mount: mountSpot },
  builder: { title: { en: "Structure builder", sl: "Sestavljalnik strukture" }, mount: mountBuilder },
  concise: { title: { en: CON_T.en.title, sl: CON_T.sl.title }, mount: mountConcise },
};
