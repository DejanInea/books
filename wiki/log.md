# Dnevnik wikija

Kronološki zapis sprememb (ingest, enrich, app, query, lint). Format: `## [YYYY-MM-DD] vrsta | naslov`.

## [2026-12-03] ingest | llm-wiki.md

- Vzorec LLM wiki uporabljen kot shema → `CLAUDE.md` (surovi viri / wiki / shema; operacije ingest, query, lint; index.md + log.md).

## [2026-12-03] ingest | Seznam_knjig.xlsx

- 47 knjig uvoženih v `data/books.json` (31 prebranih, 3 v branju, 13 na čakalni listi). Povzetek: [[sources/seznam-knjig]].
- Čiščenje: 1984 (naslov shranjen kot število 1984.0, manjkal avtor), "Stev Jobs" → Steve Jobs, avtor Zanosa iz velikih črk, ISBN Emocij iz znanstvenega zapisa, odstranjeni nazivi "Dr."/"dr.", jezik dopolnjen pri 3 slovenskih naslovih.
- Dodani izvirni naslovi za 26 prevodov (za iskanje podatkov o izvirniku).
- **Protislovje:** ISBN 978-0-525-95261-9 pri *Daemon* v Open Library ustreza knjigi *Kill Decision* — odstranjen.
- **Protislovje:** *Pričetek vsega* ima slovenski naslov, a angleški ISBN/založbo (FSG) — preveri, katero izdajo imaš.
- **Vrzeli:** 5 zapisov "Za nadaljnje preverjanje" (Energijski vampirji, Ovire, Šest klobukov, Tkanina vesolja, Zajedavski um); brez podatkov tudi Kako deluje spomin, Živalska farma, Neuromancer, 1984, Steve Jobs (delno dopolnjeno iz Open Library).
- Ustvarjenih 11 tematskih strani in 7 avtorskih povzetkov; 34 priporočil v `data/recommendations.json`.

## [2026-12-03] enrich | 21 knjig dopolnjenih

- Daemon: cover, description, subjects, olKey, pages
- Governing the Commons: The Evolution of Institutions for Collective Action: cover, description, subjects, olKey
- Hidden Potential: The Science of Achieving Greater Things: cover, description, subjects, olKey
- How to Transform Your Ideas into Software Products: A Step-by-Step Guide for Validating Your Ideas and Bringing Them to Life!: olKey
- Life 3.0: Being Human in the Age of Artificial Intelligence: cover, description, subjects, olKey
- Life as No One Knows It: The Physics of Life's Emergence: cover, olKey, pages
- Lifespan: Why We Age—and Why We Don't Have To: cover, description, subjects, olKey
- Limitless Mind: Learn, Lead, and Live Without Barriers: cover, olKey, pages
- Livewired: The Inside Story of the Ever-Changing Brain: cover, description, subjects, olKey, pages
- Power, Sex, Suicide: Mitochondria and the Meaning of Life: cover, description, subjects, olKey, pages
- Seeing Like a State: How Certain Schemes to Improve the Human Condition Have Failed: cover, description, subjects, olKey
- Pričetek vsega: Nova zgodovina človeštva: cover, description, subjects, olKey
- The Great Transformation: The Political and Economic Origins of Our Time: cover, description, subjects, olKey
- The Infinite Game: cover, subjects, olKey
- The Laws of Human Nature: cover, description, subjects, olKey
- The Vital Question: Energy, Evolution, and the Origins of Complex Life: cover, description, subjects, olKey, pages
- Thinking in Systems: A Primer: cover, description, subjects, olKey
- We are our brains: from the womb to Alzheimers: cover, subjects, olKey, pages
- Neuromancer: cover, description, subjects, olKey, pages, year, publisher, isbn
- 1984: cover, description, subjects, olKey, pages, year, publisher, isbn
- Steve Jobs: cover, description, subjects, olKey, pages, year, publisher, isbn

## [2026-12-03] enrich | 22 knjig dopolnjenih

- Daš in dobiš: kako z dajanjem povečati možnosti za uspeh: cover, description, subjects, olKey
- Dopaminska omama: Kako najti ravnovesje v dobi užitkov: cover, description, subjects, olKey
- Država: cover, subjects, olKey
- Izvirnost: kako nekonformisti spreminjajo svet: cover, description, subjects, olKey
- Jezikovni nagon: kako um ustvarja jezik: cover, description, subjects, olKey
- Kako nastajajo čustva: skrivno življenje možganov: cover, description, subjects, olKey
- Kako razmišljati manj: za vse, ki premlevajo v nedogled: cover, olKey
- Obkroženi z lažnivci: kako preprečiti, da bi vam izkrivljene resnice, prevare in ukane uničile življenje: cover, olKey
- Obkroženi z narcisi: kako ravnati z ljudmi, ki so zaljubljeni sami vase: cover, olKey
- Obkroženi z ovirami: cover, olKey
- Premisli še enkrat: zakaj je dobro vedeti, česar ne vemo: cover, description, subjects, olKey
- Prikrito: neznano življenje človeških možganov: cover, description, subjects, olKey
- Propad civilizacij: kako družbe izberejo pot do uspeha ali propada: cover, description, subjects, olKey
- Šest klobukov razmišljanja: olKey
- Tesnobna generacija: kako velika preusmeritev otroštva povzroča epidemijo duševnih bolezni: cover, description, subjects, olKey
- Tkanina vesolja: prostor, čas in tekstura resničnosti: cover, description, subjects, olKey
- Več razumnosti: vodnik za boljšo uporabo uma: cover, description, subjects, olKey
- Začni z zakaj: kako nas veliki voditelji navdihujejo k delovanju: cover, description, subjects, olKey
- Zajedavski um: kako nalezljive ideje ubijajo zdrav razum: cover, subjects, olKey
- Kako deluje spomin: cover, subjects, olKey
- Živalska farma: cover, description, subjects, olKey
- Zanos: psihologija optimalnega izkustva: cover, description, subjects, olKey

## [2026-12-03] enrich | 2 knjig dopolnjenih

- Daemon: cover, description, subjects, olKey, pages, isbn
- Šest klobukov razmišljanja: olKey

## [2026-12-14] ingest | llm-wiki.md

- Ustvarjeno: [[sources/llm-wiki]] (povzetek vzorca, orodja, Memex, analiza)
- Posodobljeno: [[index]] (povezava na vir), `CLAUDE.md` (sekcija *Pravila pisanja*: navajanje, protislovja, Zapiski vs. Analiza, spoilerji; mape `raw/`, `characters/`, `places/`)
- Opomba: lokalni angleški osnutek wikija (2026-12-14) združen v ta repo; vsebina prevedena, ločen wiki ukinjen.

## [2026-12-14] app | Thinking in Systems: A Primer

- Status: V branju → Prebrano (uporabnik je knjigo že prebral; datuma začetka/konca nista znana)
- Popravek: `app/lib.js` bere wiki strani kot LF (na Windows so bile CRLF → sinhronizacija je podvajala frontmatter); `.gitattributes` z `eol=lf`

## [2026-12-14] app | Študijski razdelek: Thinking in Systems (prva različica)

- Nova spletna stran `study.html`: pregled knjige (vsa poglavja in načrtovane strani), napredek, strani iz `wiki/study/`, Mermaid diagrami, grafi in simulacije (kad, tragedija skupnega), zapiski in "prebrano" v brskalniku z izvozom/uvozom
- Ustvarjeno: [[study/thinking-in-systems-a-primer/concepts/stock.en]], [[study/thinking-in-systems-a-primer/traps/tragedy-of-the-commons.en]] (poglobljeno: matematika, Littlov zakon, Hardin/Ostrom, povezave s Scottom, Polanyijem, Sinclairjem, Lembke, Ranganathom)
- Orodja: `tools/study/build.mjs`, `tools/study/ingest-notes.mjs`; knjižnice v `app/public/vendor/` (marked, mermaid)
- Povezave: [[books/thinking-in-systems-a-primer]], [[topics/sistemsko-razmisljanje]], `CLAUDE.md` (sekcija *Študijski razdelki*)

## [2026-12-14] ingest | Thinking in Systems — pregled, uvod, 1. poglavje (EN)

- Ustvarjeno: [[study/thinking-in-systems-a-primer/index.en]], [[study/thinking-in-systems-a-primer/chapters/00-introduction.en]], [[study/thinking-in-systems-a-primer/chapters/01-the-basics.en]] + 11 pojmov 1. poglavja (system, elements, interconnections, purpose, flow, dynamic-equilibrium, stocks-as-buffers, feedback-loop, balancing-loop, reinforcing-loop, behavior-over-time-graph)
- Novi modeli/simulacije: termostat (dve uravnoteževalni zanki), prebivalstvo (R in B, krivulja S)
- Orodja: `build.mjs` zdaj preverja povezave in polje confidence (0 težav)
- Opomba: vse strani so napisane iz znanja o knjigi (vira v `raw/` ni); negotovosti so v ⚠️ blokih

## [2026-12-14] ingest | Thinking in Systems — slovenske različice (pregled, uvod, 1. poglavje, tragedija skupnega)

- Uporabnik: »vse mora biti dvojezično, angleško in slovensko«
- Ustvarjeno (SL): [[study/thinking-in-systems-a-primer/index]], [[study/thinking-in-systems-a-primer/chapters/00-introduction]], [[study/thinking-in-systems-a-primer/chapters/01-the-basics]], 12 pojmov 1. poglavja (npr. [[study/thinking-in-systems-a-primer/concepts/stock]], [[study/thinking-in-systems-a-primer/concepts/feedback-loop]]), [[study/thinking-in-systems-a-primer/traps/tragedy-of-the-commons]] — 16 strani, prevedeni tudi diagrami
- `build.mjs`: nova preverjanja — manjkajoča jezikovna različica, povezave SL → EN, polje `lang`; 0 težav
- `CLAUDE.md`: pravilo, da se vsaka študijska stran piše v obeh jezikih hkrati
- Popravljene povezave na simulacije (`#/b/<knjiga>/sim/<id>`)

## [2026-12-14] ingest | Thinking in Systems — 2. poglavje, sistemski živalski vrt (SL + EN)

- Ustvarjeno (obe jezikovni različici): [[study/thinking-in-systems-a-primer/chapters/02-systems-zoo]], [[study/thinking-in-systems-a-primer/zoo/shifting-dominance]], [[study/thinking-in-systems-a-primer/zoo/thermostat]], [[study/thinking-in-systems-a-primer/zoo/population-and-capital]], [[study/thinking-in-systems-a-primer/zoo/inventory-with-delays]], [[study/thinking-in-systems-a-primer/zoo/nonrenewable-resource]], [[study/thinking-in-systems-a-primer/zoo/renewable-resource]]
- Novi modeli/simulacije v `app/public/study/models.js`:
  - zaloga z zamiki (prodajalec avtomobilov; zamiki zaznave, odziva, dobave): hitrejši odziv nihanje poveča, počasnejši ga duši;
  - neobnovljiv vir (kapital + nafta): vsaka podvojitev vira vrh zamakne le za ~7 let;
  - obnovljiv vir (flota + ribe): ravnovesje / nihanje / zlom glede na tehnologijo.
- Številke modelov so ponazoritvene; predpostavke (prag izumrtja rib, stalna cena nafte) so označene na straneh
- Povezave s knjižnico: Lane (The Vital Question), Ostrom, Diamond, Lembke, Sinclair, Graeber & Wengrow
- Preverjeno: build/lint 0 težav, vsi Mermaid diagrami, vse strani in simulacije v brskalniku (SL in EN)

## [2026-12-14] ingest | Thinking in Systems — 3. poglavje, zakaj sistemi tako dobro delujejo (SL + EN)

- Ustvarjeno (obe različici): [[study/thinking-in-systems-a-primer/chapters/03-why-systems-work-so-well]], [[study/thinking-in-systems-a-primer/concepts/resilience]], [[study/thinking-in-systems-a-primer/concepts/self-organization]], [[study/thinking-in-systems-a-primer/concepts/hierarchy]]
- Poglobljeno: Holling (inženirska/ekološka odpornost), Ashby, kritična upočasnitev, Simonova urarja in skoraj-razstavljivost, subsidiarnost, Hayek
- Povezave s knjižnico: Eagleman (Livewired), Walker, Grant (Izvirnost, Hidden Potential), Graeber & Wengrow, Scott, Platon (Država), Isaacson, Sinclair, Diamond
- Preverjeno: lint 0 težav, diagrami, strani v brskalniku (SL in EN)

## [2026-12-14] enrich | Thinking in Systems — 4. poglavje (SL + EN)
- Nove strani (obe jezikovni različici): `chapters/04-why-systems-surprise-us`, `concepts/events-behavior-structure`, `nonlinearity`, `boundaries`, `layers-of-limits`, `delays`, `bounded-rationality`.
- Grafi vedenja: inventory (baseline/faster/slower), fishery (oscillation/collapse), population:transition, nonrenewable:baseline, commons (baseline/private).
- Preverjeno v modelu: hitrejši odziv prodajalca poveča nihanje zaloge (razpon 168–281 proti 193–230 v osnovi, 191–223 pri počasnejšem odzivu).
- Popravljeni predznaki v diagramih (promet v nelinearnosti, zanka zalog v zamikih).
- Odprto (⚠️): Meadowsini točni primeri in parametri prodajalca, besedilo o »samopostavljenih mejah«, izraz »nevidna noga«.

## [2026-12-14] enrich | Thinking in Systems — 5. poglavje: sistemske pasti (SL + EN)
- Nove strani (obe jezikovni različici): `chapters/05-system-traps-and-opportunities` in pasti `policy-resistance`, `drift-to-low-performance`, `escalation`, `success-to-the-successful`, `shifting-the-burden`, `rule-beating`, `seeking-the-wrong-goal` (tragedija skupnega je že obstajala).
- Štirje novi modeli v `app/public/study/models.js` s simulacijami: `escalation`, `success`, `burden`, `drift` (skupaj 10 scenarijev za grafe vedenja).
- Preverjeno v modelih: stopnjevanje 100 → ~700 v 40 letih; uspeh uspešnim 55/45 → 98/2; prelaganje bremena: lastna zmožnost pade na 0, po ustavitvi popravka simptom >90; drsenje 80 → 50 v 30 letih.
- Odprto (⚠️): Meadowsini konkretni primeri v vsaki pasti, natančno besedilo okvirjev »izhod«, številke romunskega primera.

## [2026-12-14] enrich | Thinking in Systems — 6. poglavje: točke vzvoda (SL + EN)
- Nove strani (obe jezikovni različici): `chapters/06-leverage-points` in vseh 12 točk vzvoda `leverage/lp-12-numbers` … `lp-01-transcending-paradigms`.
- Nova stran na spletu: raziskovalec točk vzvoda (`study.html#/b/thinking-in-systems-a-primer/leverage`) — lestvica 12 točk po skupinah (Abson in sod. 2017), primeri za štiri področja, vaja z 12 posegi; vsebina v `data/study/thinking-in-systems-a-primer/leverage.json`, povezava na pristajalni strani.
- Preverjeno v modelu zalog (razpolovitev zamikov): zaznava skoraj brez učinka (194–234 proti 193–230), dobava zoži nihanje (195–220), odziv ga močno razširi (168–281).
- Odprto (⚠️): nizozemski števci in »tretjina«, register izpustov strupenih snovi, madžarske ceste, zgodba o nastanku eseja, Meadowsino besedilo pri #1 in #2.

## [2026-12-14] enrich | Thinking in Systems — 7. poglavje: življenje v svetu sistemov (SL + EN)
- Nove strani (obe jezikovni različici): `chapters/07-living-in-a-world-of-systems` in 15 modrosti v `wisdoms/` (lažja predloga: smernica, pomen, praksa na štirih področjih, povezave, vprašanje za razmislek).
- Odprto (⚠️): podoba »plesa« s sistemi in uvodni odlomek o mejah nadzora, Montrealski protokol kot primer povratne politike, primer z zajemom vode (notranja odgovornost), podoba poti pri časovnih obzorjih.

## [2026-12-15] query | Prompt za sistemsko analizo organizacije
- Shranjena predloga `notes/prompt-sistemska-analiza-organizacije.md`: prompt v 9 korakih (meje, vedenje skozi čas, zaloge in tokovi, zanke, zamiki, prevlada, pasti, točke vzvoda, odprta vprašanja), za uporabo v drugem pogovoru.

## [2026-12-15] enrich | Thinking in Systems: dodatek, slovarček, plonk listek, kartice, kviz, pojmovni zemljevid
- Nove strani (obe jezikovni različici): `chapters/08-appendix` (zgradba dodatka, povzetek sistemskih načel po poglavjih, enačbe modelov te strani), `glossary` (55 izrazov po temah + tabela prevodnih odločitev EN↔SL), `cheat-sheet` (knjiga na eni strani: besednjak, od vedenja k strukturi, 8 pasti z izhodi, 12 točk vzvoda, 15 modrosti, 10 vprašanj za vsak sistem).
- Spletna stran: kartice z Leitnerjevim ponavljanjem (242 kartic: vprašanja za priklic + izrazi iz slovarčka), kviz (34 izbirnih vprašanj po poglavjih, `data/study/…/quiz.json`), pojmovni zemljevid (74 strani, 431 povezav), seznam za preverjanje ⚠️ (158 postavk po poglavjih, s kljukicami).
- `build.mjs` zdaj ustvari še `cards.json`, `graph.json`, `checks.json`; CLAUDE.md dobil razdelek »Postopek za novo knjigo«.
- Študijski vodič za *Thinking in Systems* je s tem dokončan; naslednja knjiga: *Več razumnosti* (Pinker).

## [2026-12-15] enrich | Več razumnosti (Pinker): faza 0–1, ogrodje, pogl. 1–2, Bayesovo orodje
- Nov študijski razdelek `study/vec-razumnosti-vodnik-za-boljso-uporabo/` (veja `book/vec-razumnosti`), načrt vseh ~60 strani v `data/study/…/book.json` (11 poglavij, pojmi, nova vrsta strani `biases/` za napake mišljenja, 8 interaktivnih orodij).
- Nove strani (obe jezikovni različici): pregled, predgovor, pogl. 1–2; pojmi ekološka racionalnost, kognitivna refleksija, dva sistema mišljenja, razumnost, razum in cilji, diskontiranje prihodnosti, razumna nevednost/nezmožnost/tabu, Bayesovo pravilo.
- Spletna stran: nova vrsta gradnika »orodje« (`app/public/study/tools.js`, vstavljanje z `> [!sim] id`); prvo orodje je Bayesov kalkulator z mrežo 1.000 ljudi in ponovnim testom. Začetni kviz (8 vprašanj).
- Odprto (⚠️): slovenski naslovi poglavij (prevedeni po izvirniku), katere uganke so v 1. pogl., Pinkerjeve številke v primeru mamografije, obravnava testa s sladkorčki.

## [2026-12-15] enrich | Več razumnosti: faza 2, pogl. 3–5, Monty Hall, Wason
- Nove strani (obe jezikovni različici): pogl. 3 (logika in kritično mišljenje), 4 (verjetnost in naključje), 5 (prepričanja in dokazi); pojmi formalna logika, Wasonova naloga izbire, družinska podobnost, razlage verjetnosti, pogojna verjetnost, naključnost, naravne frekvence, prepovedane osnovne verjetnosti; napake mišljenja neformalne zmote, pristranskost prepričanja, hevristika razpoložljivosti, zmota konjunkcije, hazarderjeva zmota, teksaški ostrostrelec, zanemarjanje osnovne verjetnosti.
- Orodji: problem Montyja Halla (3 ali 10 vrat, igra na roko + simulacija 1.000 iger; zamenjava ≈ 67 % / ≈ 90 %) in Wasonova naloga (abstraktna in »starost za pitje«). Kviz razširjen na 20 vprašanj; 111 kartic.
- Popravek med pisanjem: verjetnosti nizov pri metu kovanca preverjene s simulacijo (niz ≥ 5 v 50 metih ≈ 82 %, ne 97 %).
- Odprto (⚠️): Pinkerjev seznam neformalnih zmot, vroča roka (Miller in Sanjurjo), ali je Monty Hall v 4. pogl., številke iz poskusov z naravnimi frekvencami, primeri in sklep pri prepovedanih osnovnih verjetnostih.

## [2026-12-15] enrich | Več razumnosti: faza 3, pogl. 6–7, orodji za tveganje in zaznavanje signala
- Nove strani (obe jezikovni različici): pogl. 6 (tveganje in nagrada), 7 (zadetki in lažni alarmi); pojmi pričakovana korist, padajoča mejna korist, teorija obetov, teorija zaznavanja signala, statistična značilnost; napaki mišljenja učinek uokvirjanja, zmota utopljenih stroškov.
- Orodji: »Ena izbira, tri teorije tveganja« (pričakovana vrednost, pričakovana korist, teorija obetov; primeri azijska bolezen v obeh okvirih, srečka, zavarovanje, met kovanca; graf funkcije vrednosti in uteževanja verjetnosti) in »Zaznavanje signala« (porazdelitvi šuma in signala, kriterij, optimalni kriterij iz osnovne verjetnosti in cen napak, krivulja ROC; primeri presejanje, porota po Blackstonu, dimni alarm, letališče).
- Vse številke v besedilu preverjene z računskimi funkcijami orodij (npr. teorija obetov: srečka 81 €, zavarovanje −44 €, met kovanca −15 €; letališče: 9 zadetkov in 6.680 lažnih alarmov na 100.000). Kviz: 31 vprašanj; 153 kartic.
- Odprto (⚠️): Pinkerjeva imena aksiomov, kje obravnava svete vrednote in utopljene stroške, pravni primeri v 7. pogl. (univerzitetni postopki), ali je statistična značilnost v 7. ali 9. pogl.

## [2026-12-15] enrich | Več razumnosti: faza 4, pogl. 8, turnir zapornikove dileme
- Nove strani (obe jezikovni različici): pogl. 8 (jaz in drugi, teorija iger); pojmi teorija iger in Nashevo ravnovesje, zapornikova dilema, kokoš / koordinacija / prostovoljčeva dilema, javne dobrine in tragedija skupnega.
- Orodje »Zapornikova dilema«: igra na roko proti izbranemu ali skrivnostnemu nasprotniku (10 krogov), turnir vsak z vsakim (9 strategij, šum, število krogov) in evolucija (dinamika replikatorja, 150 generacij). Številke v besedilu so iz orodja: majhno polje – turnir zmaga »vedno izdaj« (2,51), evolucija »milo za drago« 93 %; ob 5 % šuma velikodušni »milo za drago« 76 %.
- Kviz: 38 vprašanj; 178 kartic.
- Odprto (⚠️): katere igre in primere navaja Pinker, ali omenja Axelrodove turnirje, povezava z moralo, podnebje in Ostrom v 8. pogl.

## [2026-12-15] enrich | Več razumnosti: faza 5, pogl. 9, regresija in motilne spremenljivke
- Nove strani (obe jezikovni različici): pogl. 9 (korelacija in vzročnost); pojmi korelacija (Anscombe, Simpson, ekološka zmota), regresija k povprečju (Galton), vzročnost in protidejstva (potencialni izidi, Pearlova lestev, Hill), motilne spremenljivke in obratna vzročnost (Berksonov paradoks), randomizirani in naravni poskusi (Snow, prekinjena regresija, razlika v razlikah); napaka mišljenja zmota regresije.
- Orodji: »Regresija k povprečju« (500 ljudi, dvakrat izmerjenih; izbira zgornjih / spodnjih 10 %, neučinkovita tableta) in »Motilna spremenljivka« (vzročni diagram Z → X, Z → Y, X → Y; naivni naklon, nadzor Z, randomiziran poskus; primeri sladoled in utopitve, pravi učinek + motilec, skrita korist). Vseh 8 načrtovanih orodij je zdaj narejenih.
- Številke iz orodij: pri r = 0,5 zgornjih 10 % 127,5 → 112,7; sladoled in utopitve korelacija 0,59, ob nadzoru 0; skrita korist naivno 0,00, ob nadzoru 0,39 (pravi 0,4). Kviz: 45 vprašanj; 212 kartic.
- Odprto (⚠️): katere primere lažnih korelacij in regresije navaja Pinker, ali omenja Pearla, Simpsona, naravne poskuse, primer s pravokotnikom.

## [2026-12-15] enrich | Več razumnosti: faza 6, pogl. 10–11, slovarček, plonk listek
- Novo (SL + EN): poglavji 10 in 11; pojmi motivirano sklepanje, miselnost resničnosti in mitologije, zarotniško mišljenje, tragedija skupnega pri razumnosti, razumnost in napredek, razumnost in moralni napredek; pristranskost v prid svoji strani.
- Slovarček (tematski vnosi + tabela izrazov EN↔SL) in plonk listek (7 orodij, napaka → popravek, 8 interaktivnih orodij, 10 vprašanj za vsako trditev).
- Kviz: 53 vprašanj (pogl. 0–11). Build: 295 kartic, 135 točk za preverjanje, 0 težav, 0 manjkajočih strani. Vodič je dokončan.

## [2026-12-15] app | Študij: stran z izbiro vodiča
- Gumb »📘 Študij« (`study.html` brez knjige) zdaj odpre seznam vseh študijskih vodičev iz `data/study/index.json` (naslovnica, avtor, število strani in orodij, napredek) namesto preusmeritve na prvi vodič. Naslov »Študij« v glavi vodi nazaj na seznam.

## [2026-12-22] ingest | Think Faster, Talk Smarter (Matt Abrahams)
- Dodana na čakalno listo (status `want`), angleški izvirnik (Simon Element, 2023, ISBN 9781668010327, 256 str.); slovenskega prevoda ni bilo mogoče najti. Teme: uspeh-delo-ucenje, psihologija-custva.
- Obogatitev: naslovnica, ključne besede, olKey. Nove strani: `books/think-faster-talk-smarter`, `authors/matt-abrahams`.
- Začet načrt študijskega vodiča (veja `book/think-faster`).

## [2026-12-22] enrich | Think Faster, Talk Smarter (Abrahams): faza 1, ogrodje, uvod, pogl. 1, orodja za vajo
- Nov študijski razdelek `study/think-faster-talk-smarter/` (veja `book/think-faster`). Načrt ~46 strani v `data/study/…/book.json`: uvod, 7 korakov metode (I. del), 7 uporab (II. del), epilog; nova vrsta strani `structures/` (strukture govora, npr. *Kaj? In kaj potem? Kaj zdaj?*).
- Raziskava: kazalo, uvod in 1. poglavje prebrani v predogledu založbe Macmillan (razširjena izdaja s 7 koraki in 7 uporabami; ameriški opisi prve izdaje navajajo 6 + 6); ostalo iz avtorjevih intervjujev (Stanford GSB, Next Big Idea Club) in povzetkov. Strukture WHAT, ADD, Problem–rešitev–korist potrjene; 4 I in AAA nepotrjeni (⚠️).
- Nove strani (SL + EN): pregled, uvod, 1. pogl. (Umiri se), pojmi spontano govorjenje, tesnoba po ABC, tesnoba kot vznemirjenje, učinek žarometa, mašila in dih, načrt AMP.
- Spletna stran: 5 orodij za vajo v `app/public/study/speak-tools.js` (načrt AMP z ritmom dihanja 3 : 6, števec mašil z mikrofonom, vaja govorjenja na mestu, sestavljalnik strukture, vaja jedrnatosti); vrsta strani »struktura«; vodič brez simulacij jih imenuje »Orodja za vajo«. Kviz: 10 vprašanj.
- Odprto (⚠️): odgovor na vprašanje o čebuli, Stephaniin AMP, katera izdaja je v rokah uporabnika.

## [2026-12-22] enrich | Think Faster, Talk Smarter: faza 2, pogl. 2–4 (miselnost in poslušanje)
- Nove strani (SL + EN): pogl. 2 (Odkleni: maksimiraj povprečnost), 3 (Preokviri: pazi na miselnost), 4 (Poslušaj); pojmi maksimiraj povprečnost, drzni si biti dolgočasen, grožnja ali priložnost, napake kot zgrešeni posnetki, »da, in …«, tempo-prostor-milost (Collins Dobbs), globoko poslušanje, parafraziranje.
- Popravek načrta: »zgrešeni posnetki« premaknjeni v 3. pogl., ker jih uvod (vir) postavi v 3. korak; povzetki drugih avtorjev jih dajejo v 2. (⚠️).
- Kviz: 19 vprašanj; 58 kartic. Analiza navaja trdnost podlage (izziv vs. grožnja: trdno; miselnost rasti: majhni učinki v meta-analizah).
- Odprto (⚠️): primeri avtopilota (Stroop, Langer), »izziv 5 dolarjev«, Dweck in »še«, vaje za poslušanje.

## [2026-12-22] enrich | Think Faster, Talk Smarter: faza 3, pogl. 5–7 (struktura, fokus, izpili)
- Nove strani (SL + EN): pogl. 5 (Strukturiraj), 6 (Fokus), 7 (Izpili, le v razširjeni izdaji, nizka zanesljivost); pojmi struktura osvobaja, štirje stebri fokusa, prekletstvo znanja, pristna navzočnost; strukturi *Kaj? In kaj potem? Kaj zdaj?* in *Problem, rešitev, korist* z zgledi v slovenščini.
- Orodja preizkušena v brskalniku (headless Edge): popravljena napaka v vaji govorjenja na mestu (oznaka faze je prepisala kartico z nalogo) in berljivost označenih mašil v temnem načinu. Številke v zgledu jedrnatosti preverjene s funkcijo orodja (54 → 16 besed SL, 67 → 18 EN).
- Kviz: 27 vprašanj; 82 kartic.
- Odprto (⚠️): dodatne strukture v 5. pogl., vaje za jedrnatost, celotna vsebina 7. pogl.

## [2026-12-22] enrich | Think Faster, Talk Smarter: faza 4, II. del (uporabe 1–7)
- Nove strani (SL + EN): pogl. 8–14 (kramljanje, napitnice, predstavitev ideje, vprašanja in odgovori, povratna informacija, opravičilo, konflikt); strukture WHAT (napitnica), štirje začetki za predstavitev ideje, ADD (odgovor na vprašanje), štirje I-ji (povratna informacija), AAA (opravičilo); pojem umirjanje konflikta (sinteza, Mermaid).
- Zanesljivost: srednja za uporabe 1–4 (strukture potrjene v avtorjevih intervjujih in povzetkih podkasta); nizka za 5–7 (štirje I-ji iz enega bralskega povzetka, AAA je Claudova rekonstrukcija, 14. pogl. le v razširjeni izdaji, vsebina je sinteza).
- Kviz: 38 vprašanj; 114 kartic; 60 točk za preverjanje.

## [2026-12-22] enrich | Think Faster, Talk Smarter: faza 5, zaključek vodiča
- Nove strani (SL + EN): epilog in dodatki (nizka zanesljivost, vsebina epiloga ni bila dostopna), knjižnica struktur (dodatek 1, tabela po situacijah + odločitveni diagram), slovarček (27 vnosov po korakih + tabela izrazov EN↔SL), plonk listek.
- Pregled: povezave na knjižnico struktur in slovarček, zanesljivost po delih (visoka: zgradba, uvod, 1. pogl.; srednja: 2.–6. pogl., uporabe 1–4; nizka: 7. pogl., uporabe 5–7, epilog).
- Popravki: naslovi strani v `book.json` usklajeni s stranmi; vse vrstične ⚠️ oznake dobile opis (prej 7 praznih vnosov na seznamu za preverjanje).
- Končno stanje: 46 strani v obeh jezikih, 144 kartic, 39 vprašanj v kvizu, 67 točk za preverjanje, 5 orodij za vajo, 0 manjkajočih strani.

## [2026-12-22] enrich | Hidden Potential: faza 1, ogrodje in prolog
- Nov študijski vodič `wiki/study/hidden-potential-the-science-of-achieving/` (SL + EN): pregled, prolog, pojmi prepotovana razdalja, veščine značaja, opore; raziskavi tennesseejski poskus z vrtci (Chetty) in Bloomovih 120.
- Viri: predogled založbe Viking (kazalo in celoten prolog), odlomek PRH, intervjuji (Wharton Magazine, Greater Good), povzetek TIME Charter s številkami strani, zapiski bralcev.
- Novi modeli v `models.js`: `headstart` (prednost na startu ali hitrost učenja), `dip` (boljša metoda: najprej slabše), `passion` (obsesivna ali harmonična vadba); številke preverjene s skripto. Nove vrste strani: `practice` (praksa), `study` (raziskava); oznaka »Simulacije in orodja za vajo« za mešane vodiče.
- Kviz: 6 vprašanj; 25 kartic. Preverjanje v brskalniku odloženo (headless Edge se po posodobitvi ne odziva).

## [2026-12-22] enrich | Hidden Potential: faza 2, I. del (pogl. 1–3)
- Poglavja 1–3 (SL + EN): Bitja nelagodja, Človeške gobe, Neperfekcionisti; pojmi nelagodje, človeška goba, neperfekcionizem; prakse kvota napak, prosi za nasvet (ne za povratno informacijo), ocenjevalna komisija; raziskava učni stili (Pashler 2008 in nasl.).
- Novi orodji v `potential-tools.js`: `discomfort` (dnevna kvota nerodnih poskusov in napak, niz dni, 14-dnevni prikaz) in `committee` (ocenjevalna komisija 0–10, ciljna in sprejemljiva ocena, nasveti po najnižji oceni, besedilo prošnje); preverjeni v jsdom (headless Edge še vedno visi).
- Kviz: 18 vprašanj; 62 kartic; 20 točk za preverjanje (⚠️).

## [2026-12-22] enrich | Hidden Potential: faza 3, II. del (pogl. 4–6)
- Poglavja 4–6 (SL + EN): Preobrazba vsakdanjega garanja (z uvodom v II. del), Iz zastoja, Kljubovanje težnosti; pojmi harmonična in obsesivna strast, namerna igra, korak nazaj, ovinki, učinek tutorja in trenerja, Pigmalion/Golem/outsider; praksa »označi točke«; raziskavi razprava o namerni vadbi (Ericsson proti Macnamari) in strokovnjaki kot učitelji (Northwestern).
- Simulaciji `passion` in `dip` vstavljeni z grafi (passion:baseline/harmonious, dip:baseline/noBetter); novo orodje `play` (načrt namerne igre: elementi, številka za premagati, prepleten urnik z odmori, časovnik, rekordi), preverjeno v jsdom.
- Kviz: 32 vprašanj; 102 kartici; 48 točk za preverjanje (⚠️).

## [2026-12-22] enrich | Hidden Potential: faza 4, III. del (pogl. 7–9)
- Poglavja 7–9 (SL + EN): Vsak otrok napreduje (z uvodom v III. del), Iskanje zlata, Nebrušeni diamanti; raziskava izgubljeni Einsteini (Chetty); pojmi finske šole (s kritiko upada na PISA), kroženje, kolektivna inteligenca in učinek blebetanja, mreža namesto lestve, naklon pred ravnjo; praksi možgansko pisanje in izbor, ki najde potencial.
- Novi orodji: `brainwriting` (ena naprava, ki si jo podajate: sam ustvari, anonimno zberi, sam oceni, pogovor z oznako nestrinjanja) in `slope` (raven, naklon in napoved po metodi najmanjših kvadratov, prilagoditev težavnosti, dve razvrstitvi, graf SVG); preverjeni v jsdom.
- Kviz: 46 vprašanj; 138 kartic; 71 točk za preverjanje (⚠️).

## [2026-12-22] enrich | Hidden Potential: faza 5, epilog, slovarček, plonk listek (zaključek)
- Epilog (SL + EN, zanesljivost nizka) s pojmom sleparske misli kot znak potenciala in praksa koraki za učinek (rekonstruiran seznam s povezavami in 30-dnevnim načrtom).
- Slovarček (38 izrazov po delih knjige + tabela EN↔SL), plonk listek (tri plasti v devetih vrsticah, »ko se zatakne«, številke, trije pomisleki).
- Končno stanje: 45 strani (SL + EN), 3 simulacije (`headstart`, `dip`, `passion`) z 12 grafi, 5 orodij (`discomfort`, `committee`, `play`, `brainwriting`, `slope`), 185 kartic, 52 vprašanj v kvizu, 83 točk za preverjanje (⚠️), 0 načrtovanih strani.
- Preverjanje: build brez napak; 36 izrisov strani in orodij (SL + EN) v jsdom proti testnemu strežniku brez napak. Headless Edge se še vedno ne odziva, zato vizualni pregled v brskalniku ni bil narejen.

## [2026-12-22] enrich | Premisli še enkrat: faza 1, ogrodje, prolog, 1. poglavje
- Nov študijski vodič `study/premisli-se-enkrat-zakaj-je-dobro` (Adam Grant, *Think Again*): `book.json` s petimi deli in 13 poglavji (lastni prevodi naslovov, ⚠️ naslovi izdaje UMco niso preverjeni), pregled (SL + EN).
- Prolog (Mann Gulch, Storm King, zmota prvega vtisa) s pojmom ponovni premislek in odučenje ter raziskavo zmota prvega vtisa; 1. poglavje s pojmoma štirje načini in krog ponovnega premisleka ter raziskavo italijanskih podjetnikov.
- Nova modela v `models.js`: `cycles` (prepričanost upočasni posodabljanje pogleda, ko se svet spremeni) in `polarize` (črno-belo okvirjanje in poslušanje; za 8. pogl.); številke v besedilu preverjene s skripto.
- Viri: uradni odlomek prologa (Penguin AU), intervju Greater Good (2021), neodvisni povzetki; ozadje označeno. Kviz: 12 vprašanj; 29 kartic; 8 točk za preverjanje (⚠️).

## [2026-12-22] enrich | Premisli še enkrat: faza 2, I. del (pogl. 2–4)
- Poglavja 2–4 (SL + EN): Kavčni strokovnjak in slepar, Veselje ob zmoti, Klub dobrega spopada; pojmi samozavestna ponižnost, gora neumnosti in umerjenost (s kritiko Dunning-Krugerja kot `[!contradiction]`), odmik, konflikt o nalogi in v odnosu; raziskava supernapovedovalci; praksi dnevnik ponovnega premisleka in izzivalna mreža.
- Nova datoteka `app/public/study/think-tools.js` z orodjema `calibrate` (10 trditev s prepričanostjo, razlika, Brierjeva ocena, zgodovina krogov) in `rethink` (prepričanja s pogoji za spremembo in pregledi); preverjeni v jsdom.
- Kviz: 26 vprašanj; 66 kartic; 17 točk za preverjanje (⚠️).

## [2026-12-22] enrich | Premisli še enkrat: faza 3, II. del (pogl. 5–7)
- Poglavja 5–7 (SL + EN): Ples z nasprotniki, Slaba kri na igrišču, Šepetalci o cepivih in blagi zasliševalci; pojmi razprava kot ples, razredčenje argumentov, omajanje stereotipov, motivacijski intervju, kakovostno poslušanje; raziskave Rackhamovi pogajalci (številke iz ozadja, ⚠️), navijači Red Soxov in Yankeejev.
- Orodji v `think-tools.js`: `dilution` (Andersonov model povprečenja, najboljša izbira razlogov; številke v besedilu preverjene) in `mi` (vadnica motivacijskega intervjuja: 8 situacij, vrste odzivov, razmerje odsevov in vprašanj); preverjeni v jsdom.
- Kviz: 39 vprašanj; 100 kartic; 29 točk za preverjanje (⚠️).

## [2026-12-22] enrich | Premisli še enkrat: faza 4, III. del (pogl. 8–10)
- Poglavja 8–10 (SL + EN): Nabiti pogovori, Na novo napisan učbenik, Tako pa še nikoli nismo delali; pojmi črno-bela pristranost in zapletanje (s simulacijo `polarize` in dvema grafoma), učinek osuplosti, psihološka varnost in odgovornost, odgovornost za proces; raziskava laboratorij za težke pogovore (Coleman); praksa več osnutkov (Austinov metulj).
- Model `polarize` popravljen na lestvico 0–100 (tabora pri 50 ± G/2), ker grafi negativnih vrednosti ne prikažejo; dinamika je enaka, razdalje so polovične; številke v besedilu ponovno preverjene.
- Kviz: 52 vprašanj; 131 kartic; 40 točk za preverjanje (⚠️).

## [2026-12-22] enrich | Premisli še enkrat: faza 5, IV. del in zaključek
- 11. pogl. Pobeg iz tunelskega vida in epilog (SL + EN); pojem prezgodnja zapora identitete (Marciev model); praksa karierni in življenjski pregledi z orodjem `checkup` (7 razsežnosti, primerjava s prejšnjim pregledom, naslednji rok čez 6 mesecev).
- Koraki za učinek (32 korakov po ravneh, rekonstruirani, ⚠️), slovarček (40 izrazov + tabela EN↔SL), plonk listek.
- Kviz: 60 vprašanj; 184 kartic; 47 točk za preverjanje (⚠️). Vodič je dokončan: 44 strani v obeh jezikih, 2 simulaciji, 5 orodij.

## [2026-12-23] enrich | Daš in dobiš: faza 1, ogrodje in 1. pogl.
- Nov študijski vodič `wiki/study/das-in-dobis-kako-z-dajanjem/` (SL + EN): načrt `book.json` (9 poglavij v štirih delih vodiča, 22 strani), pregled, 1. pogl. Dober izkupiček, pojma trije slogi vzajemnosti in dajalci na obeh koncih lestvice uspeha, raziskava inženirji/študenti medicine/prodajalci.
- Modela `reciprocity` (jemalec, izravnalec, nesebični in preudarni dajalec skozi tri leta; preglednost, delež jemalcev, prepoznavanje) in `burnout` (energija in dejanska pomoč dajalca) v `models.js`; številke preverjene s skripto.
- Orodja v `give-tools.js`: ogledalo sloga vzajemnosti, petminutne usluge in speče vezi, preverba pristranosti odgovornosti, turnir velikodušnega mila za drago (evolucijska dinamika), dnevnik dajanja.
- Viri: javni povzetki (ethicalsystems.org, ursummary.com, successsummaries.net, knowt.com), odlomek knjige na BookBrowse, izvirne raziskave; spletne strani s celotnim besedilom knjige namenoma niso uporabljene.

## [2026-12-23] enrich | Daš in dobiš: faza 2, pogl. 2–3 (mreže, sodelovanje)
- 2. pogl. Pav in panda in 3. pogl. Učinek valov (SL + EN); praksa petminutna usluga (z orodjem `favor`), pojma speče vezi in znaki jemalcev, pojem pristranost odgovornosti (z orodjem `credit`), raziskava zvezde in ekipe (kirurgi, analitiki, Salk).
- Kviz: 15 vprašanj; 39 kartic; 17 točk za preverjanje (⚠️).

## [2026-12-23] enrich | Daš in dobiš: faza 3, pogl. 4–5 (potencial, vpliv)
- 4. pogl. Diamant v surovem in 5. pogl. Moč nemočne komunikacije (SL + EN); pojma Pigmalionov učinek (z opozorilom o velikosti učinka) in stopnjevanje zaveze (z opozorilom o spornih raziskavah lige NBA), pojem nemočna komunikacija (z opozorilom o raziskavah sodnega jezika), praksa prositi za nasvet.
- Kviz: 25 vprašanj; 60 kartic; 25 točk za preverjanje (⚠️).

## [2026-12-23] enrich | Daš in dobiš: faza 4, pogl. 6–7 (motivacija, preverjanje)
- 6. pogl. Umetnost ohranjanja motivacije in 7. pogl. Drobiž za naivneže (SL + EN); pojem drugoljubno dajanje (simulacija burnout), raziskava stik z upravičenci (klicni center), praksa pravilo 100 ur (orodje giving), pojem velikodušno milo za drago (orodje tft, turnir z replikatorsko dinamiko), preverjanje iskrenosti (matrika prijetnost × slog), zagovorništvo.
- Kviz: 39 vprašanj; 90 kartic; 37 točk za preverjanje (⚠️).

## [2026-12-23] enrich | Daš in dobiš: faza 5, pogl. 8–9, slovarček, plonk listek (zaključek)
- 8. pogl. Skrudžev preobrat in 9. pogl. Iz senc (SL + EN); pojem skupna identiteta in optimalna razločnost (raziskave kluba, prstnega odtisa in imena kot ozadje, ⚠️), praksa krog vzajemnosti, koraki za učinek (deset korakov po povzetku, ⚠️) z načrtom za 30 dni.
- Slovarček s tabelo izrazov EN↔SL, plonk listek; poenoteni izrazi (prijaznost, prevarant, prevzem perspektive, preudarno dajanje); naslov orodja tft »Turnir velikodušnega mila za drago«; pravilni odgovori v kvizu enakomerno razporejeni.
- Skupaj: 33 strani na jezik, 2 simulaciji, 5 orodij, 48 vprašanj v kvizu, 141 kartic, 48 točk za preverjanje (⚠️).

## [2026-12-23] enrich | 1 knjig dopolnjenih

- Thinking, Fast and Slow: cover, description, subjects, olKey

## [2026-12-23] ingest | Thinking, Fast and Slow na čakalni listi
- Dodana knjiga *Thinking, Fast and Slow* (Daniel Kahneman, FSG 2011, status: čakalna lista); slovenski prevod *Razmišljanje, hitro in počasi* (UMco 2016) zapisan v opombah. Obogatitev: naslovnica, opis, Open Library.

## [2026-12-23] enrich | Razmišljanje, hitro in počasi: faza 1, uvod in I. del (dva sistema)
- Ogrodje vodiča (`book.json` z 40 poglavji v petih delih), pregled; uvod in poglavja 1–9 (SL + EN); pojmi sistem 1 in 2, leni nadzornik (izčrpanje ega z opozorilom o ponovitvah), predhodno spodbujanje (kriza ponovljivosti), kognitivna lahkotnost, WYSIATI, zamenjava vprašanja.
- Novo: modela `intuition` in `peakend` v `models.js`, šest orodij v `tfs-tools.js` (crt, anchor, linda, outside, prospect, checklist).
- Kviz: 20 vprašanj; 54 kartic; 6 točk za preverjanje (⚠️).

## [2026-12-23] enrich | Razmišljanje, hitro in počasi – faza 2 (II. del)
- Poglavja 10–18 (SL+EN) in strani: zakon malih števil, sidranje (orodje `anchor`), hevristika razpoložljivosti, kaskade razpoložljivosti (diagram zanke), reprezentativnost, problem Linde (orodje `linda`), problem taksijev (orodje `bayes`, 41 %), regresija k povprečju (orodje `regression`), popravljanje intuitivnih napovedi.
- Kviz: 38 vprašanj (pogl. 0–18); 108 kartic; 16 točk ⚠️.
- Protislovja: vroča roka (Miller in Sanjurjo 2018), ponovljivost lahkosti priklica, razlaga konjunkcijske zmote (Hertwig in Gigerenzer), Love Canal.

## [2026-12-23] enrich | Razmišljanje, hitro in počasi – faza 3 (III. del)
- Poglavja 19–24 (SL+EN) in strani: narativna zmota in pristranost za nazaj/izida, iluzija veljavnosti, Meehlove formule (strukturiran razgovor), intuicija strokovnjakov (simulacija `intuition`, grafa za privzeti scenarij in borznega analitika), pogled od zunaj (orodje `outside`, Kahnemanov učbenik 7,5/8,8 leta), optimizem in predhodna obdukcija.
- Kviz: 50 vprašanj; 144 kartic; 31 točk ⚠️ (večinoma številke v pogl. 20, 23, 24).
- Protislovja: Tetlockovi supernapovedovalci proti iluziji veljavnosti; Meehlov »primer zlomljene noge«.

## [2026-12-23] enrich | Razmišljanje, hitro in počasi – faza 4 (IV. del)
- Poglavja 25–34 (SL+EN) in strani: teorija obetov (orodje `prospect`, formule TK 1992), učinek lastništva, odpor do izgube in negativnost, štiridelni vzorec (izračun 7685/998), precenjevanje redkih dogodkov, široko okvirjanje in politike tveganja (Samuelsonova stava preverjena binomsko: 1 : 2300, 1 : 62.000), mentalno računovodstvo in obžalovanje, obrati preferenc, učinki okvirjanja.
- Kviz: 64 vprašanj; 200 kartic; 47 točk ⚠️.
- Protislovja: moč odpora do izgube (Gal in Rucker 2018 proti metaanalizi Brown in sod. 2024), mehanizem učinka lastništva (Plott in Zeiler), taksisti (Farber), informativnost okvirjev (McKenzie in Nelson).

## [2026-12-23] enrich | Razmišljanje, hitro in počasi – faza 5 (V. del, sklepi, zaključek)
- Poglavja 35–39 (SL+EN) in strani: doživljajoči in zapomnjeni jaz (simulacija `peakend`, grafa za bolnika A in B: zapomnjeno 7,5/4,5, skupno 43,2/83,2), doživeto blagostanje in dohodek, iluzija osredotočenja, preverba pristranosti pred velikimi odločitvami (orodje `checklist`).
- Slovarček (59 izrazov, tabela EN↔SL), plonk listek; kviz 74 vprašanj; 277 kartic; 53 točk ⚠️; 77 strani v vsakem jeziku, 0 manjkajočih povezav.
- Protislovja: plato blagostanja pri 75.000 $ (Killingsworth 2021, skupna raziskava 2023), ponovljivost učinka kovanca (Yap in sod. 2017).
- `data/books.json`: opomba knjige kaže na dokončan vodič.

## [2026-12-23] enrich | 1 knjig dopolnjenih

- Psihologija denarja: brezčasni nauki o premoženju, pohlepu in sreči: cover, description, subjects, olKey

## [2026-12-23] enrich | Psihologija denarja – faza 1 (knjiga na čakalni listi, ogrodje, uvod, pogl. 1–6)
- Nova knjiga `psihologija-denarja-brezcasni-nauki-o-premozenju` (UMco 2021, prev. Niki Neubauer, ISBN 978-961-7136-12-8, COBISS 76509955), status `want`; obogatena z Open Library.
- Nov študijski vodič `wiki/study/psihologija-denarja-brezcasni-nauki-o-premozenju/` (SL + EN): načrt `book.json` (uvod, 20 poglavij, pripis v sedmih skupinah vodiča), pregled, uvod in poglavja 1–6, pojmi (vedenje pred znanjem, lastna zgodovina, sreča in tveganje, dovolj, obrestovanje, preživetje, repni dogodki), zgodbe (Read in Fuscone, Gates in Evans, Livermore in Germansky).
- Modela `compound` in `goalposts` v `models.js` (4 grafi vedenja skozi čas); orodja `luck`, `tails`, `ruin`, `runway`, `rules` v novem `pom-tools.js`.
- Viri: Houslovi eseji na Collaborative Fund (2018 »The Psychology of Money«, »Tails, You Win«, »Getting Wealthy vs. Staying Wealthy«), povzetki; nepreverjeno označeno s ⚠️.

## [2026-12-23] enrich | Psihologija denarja – faza 2 (pogl. 7–13)
- Poglavja 7–13 (SL+EN) in pojmi: nadzor nad lastnim časom (orodje `runway`), paradoks moškega v avtomobilu, bogat in premožen (tok proti zalogi), varčevanje brez cilja, razumno pred racionalnim, zgodovina ni zemljevid, prostor za napako.
- Preverjeno v eseju 2018: Markowitz 50 : 50, dvakratni vzvod za mlade, Grahamova varnostna rezerva, ruska ruleta, Rihanna, sestava S&P 500; ostalo (Campbell, Pillemer, Wagner-Jauregg, štetje kart, tretjina nižji donosi) označeno s ⚠️.

## [2026-12-23] enrich | Psihologija denarja – faza 3 (pogl. 14–21, slovarček, plonk listek, kviz)
- Poglavja 14–21 (SL+EN) in strani: iluzija konca zgodovine, nihajnost je pristojbina (ne kazen), različne igre, zapeljivost pesimizma, zgodbe in iluzija nadzora, načela na enem mestu, moja pravila o denarju (orodje `rules`); pripis o ameriškem potrošniku.
- Slovarček (36 izrazov + tabela EN↔SL), plonk listek, `quiz.json` (52 vprašanj izbirnega tipa, oba jezika). Vodič skupaj: 49 strani na jezik, 188 kartic, 88 točk za preverjanje.
- Preverjeno v esejih: Monster Beverage (+211.000 %, petkrat −50 %), Cisco in Malkiel, »pazi na namige ljudi, ki igrajo drugo igro«, zapeljivost pesimizma (2017), Hajaji in Defoe, »visoki vložki, omejene možnosti« (2019); ostalo (GE, Netflix, Mill, Hawking, Gottesman, 20 % gotovine, seznam načel) označeno s ⚠️.

## [2026-12-23] enrich | Lifespan – faza 1 (ogrodje, uvod, I. del, modela)
- Knjiga `lifespan-why-we-ageand-why-we` je že v knjižnici (status `read`); v opombo dodan študijski vodič in podatek, da slovenskega prevoda ni (češko *Konec stárnutí*, slovaško *Koniec starnutia*).
- Nov študijski vodič `wiki/study/lifespan-why-we-ageand-why-we/` (SL + EN): načrt `book.json` (uvod, 9 poglavij v treh delih knjige), pregled, uvod in poglavja 1–3; pojmi (znaki staranja, krog preživetja, informacijska teorija staranja, sirtuini in NAD⁺, epigenetska pokrajina, epigenetske ure, staranje kot bolezen, Gompertzov zakon, zdrava leta), raziskavi (stare kvasovke in Sir2, miši ICE).
- Modela `epigenome` in `gompertz` v `models.js` (6 grafov vedenja skozi čas); novi vrsti strani `intervention` in `critique` v `study.js`.
- Kazalo delno preverjeno v Google Books (1. pogl. »Viva Primordium«, 8. »The Shape of Things to Come«, »A Path Forward«); ostali naslovi in podrobnosti označeni s ⚠️.

## [2026-12-23] enrich | Lifespan – faza 2 (II. del, pogl. 4–7, orodje lestvica dokazov)
- Poglavja 4–7 (SL+EN): dolgoživost zdaj, boljša tableta, reprogramiranje, motor inovacij.
- Strani: hormeza; ukrepi (manj hrane, beljakovine in mTOR, gibanje/mraz/vročina, rapamicin, metformin, spodbujevalci NAD, resveratrol, senolitiki); delno reprogramiranje, poskus z vidnim živcem (Lu in sod. 2020), precizna medicina in biooznačevalci; praksa »lestvica dokazov«.
- Novo orodje `evidence` (`app/public/study/ls-tools.js`): ukrepi po petih ravneh dokazov z utežmi (Claudova ocena, ne zdravniški nasvet); najvišje gibanje (23), nobena molekula nima dokazov o trdih izidih pri ljudeh.
- Protislovji: »Ali resveratrol aktivira sirtuine?« (Sinclair 2003 / Pfizer 2010 / Hubbard 2013) in »Ali višji NAD⁺ pomeni počasnejše staranje?«. 7. poglavje je po spominu (zanesljivost nizka, ⚠️).

## [2026-12-23] enrich | Lifespan – faza 3 (III. del, pogl. 8–9, kritike, slovarček, plonk listek, kviz)
- Poglavji 8–9 (SL+EN) in strani: prebivalstvo in viri, ekonomija daljšega življenja, etika/enakost/smrt, kaj počne Sinclair (z opozorilom »ni zdravniški nasvet«), znanstvene kritike knjige (Brenner 2023, Burnett 2011, Pfizer 2010, navzkrižje interesov).
- Slovarček (37 izrazov + tabela EN↔SL), plonk listek, `quiz.json` (51 vprašanj izbirnega tipa, oba jezika). Vodič skupaj: 42 strani na jezik, 153 kartic, 55 točk za preverjanje, 2 modela + 1 orodje.
- Neoznačene ⚠️ v straneh faz 2–3 spremenjene v »(⚠️ preveri)«, da jih zajame stran `checks`. 9. poglavje (zgradba sklepa) in 7. poglavje sta po spominu (zanesljivost nizka).

## [2026-12-23] enrich | Država – faza 1 (ogrodje, I. in II. del: knjige I–IV, orodje podoba duše)
- Knjiga `drzava` je že v knjižnici (status `want`, Mihelač 1995); v opombo dodan študijski vodič in podatek o prevodu (COBISS navaja Jožeta Košarja in Valentina Kalana, vlogi ⚠️).
- Nov študijski vodič `wiki/study/drzava/` (SL + EN): načrt `book.json` (10 knjig v petih delih), pregled, knjige I–IV; strani: kako brati Državo (Stephanus, osebe), tri opredelitve pravičnosti, Sokratovo pobijanje, tri vrste dobrin, Gigov prstan, primerjava mesta in duše, nastanek mesta, vzgoja varuhov, plemenita laž, štiri kreposti, trije deli duše.
- Novo orodje `soul` (`app/public/study/rep-tools.js`: podoba duše, tip človeka in ureditev) in `line` (razdeljena črta, za fazo 2); model `regimes` (propad ureditev, za fazo 3) v `models.js`; nova vrsta strani `myth` (prispodoba) v `study.js`; build pozna peto barvo grafov.
- Vsebina po izvirniku s Stephanusovimi mesti (zanesljivost visoka); slovenski izrazi morda drugačni kot v Košarjevem prevodu (⚠️).

## [2026-12-23] enrich | Država – faza 2 (III. del: knjige V–VII, orodje razdeljena črta)
- Knjige V–VII (SL+EN): trije valovi, ladja/sonce/črta, votlina.
- Strani: ženske varuhinje, skupna družina in filozofi vladarji (uresničljivost, 592a–b), spoznanje in mnenje (branja »je«: Vlastos, Fine), ladja države (Aristotel, Popper, Landemore), ideja dobrega in sonce (»onkraj biti«), razdeljena črta (z orodjem `line`: srednja dela sta pri vsakem razmerju enaka), prispodoba o votlini (diagram stopenj), vzgoja filozofov vladarjev (učni načrt po starosti).
- Orodje `line` izpisuje slovenske decimalne vejice; preverjeno v jsdom (orodji `soul` in `line`, vse strani).

## [2026-12-23] enrich | Država – faza 3 (knjige VIII–X, kritike, slovarček, plonk listek, kviz)
- Knjige VIII–X (SL+EN): propad ureditev, tiran in sreča, pesništvo in mit o Eru.
- Strani: pet ureditev in pet duš (s simulacijo `regimes` in tremi grafi: izhodišče, vzgoja, krog), kritika demokracije (Popper, Landemore), tiranska duša, trije dokazi (729), mimesis in pesništvo, mit o Eru, kritike (Popper, Aristotel, ironično branje Straussa in Blooma, Sachsova težava, sužnji in ženske).
- Slovarček (44 izrazov + tabela EN↔SL), plonk listek, kviz (53 vprašanj).
- Preverjeno: build 0 težav, 195/195 kartic, vse strani, kartice, kviz, zemljevid in simulacije v jsdom.

## [2026-12-23] enrich | How to Transform Your Ideas into Software Products – faza 1 (ogrodje, pogl. 1–4, orodje risks, model saas)
- Novi študijski vodič (SL+EN) za knjigo Poornime Vijayashanker. Besedilo knjige ni bilo dostopno: vsebina poglavij je rekonstruirana iz kazala, založnikovega opisa, avtoričinih člankov v *Entrepreneur* (2014–2015) in ozadja vitkega zagona; vse strani poglavij imajo nizko zanesljivost in ⚠️ opozorila.
- Strani: pregled, kako je nastal vodič, pogl. 1–4, sito za zamisli, stranski projekt, predpostavke in tveganje (orodje `risks`), pogovori s strankami, najprej občinstvo (model `saas`, trije grafi: pozni začetek, najprej občinstvo, luknjasto vedro).
- Novi datoteki: `app/public/study/sw-tools.js`; model `saas` v `models.js`. Preverjeno v jsdom.

## [2026-12-23] enrich | How to Transform Your Ideas into Software Products – faza 2 (II. del, pogl. 5–8)
- Pogl. 5–8 (SL+EN): segment, idealna stranka, oblikovanje, prototip.
- Strani: najprej en segment (avtoričinih šest vprašanj iz članka 2014, primer BizeeBee), idealna stranka in zgodnji uporabniki (Blankovih pet stopnic), pozicioniranje in oblikovanje (Moorova predloga, Mint, Airbnb), najmanjši uporaben izdelek (lestvica dodelanosti, razvrščanje funkcij).
- Preverjeno: build 0 težav, strani, kartice, zemljevid in preverjanja v jsdom.

## [2026-12-23] enrich | How to Transform Your Ideas into Software Products – faza 3 (III. del, pogl. 9–14, intervjuji, kritike, slovarček, plonk listek, kviz)
- Pogl. 9–14 (SL+EN): ekipa, iznajdljivo trženje, prvi dolar, merila, izid, obratni kapital.
- Strani: gradnja ekipe, iznajdljivo trženje (lijak nagovarjanja ~100 → 15 → 7 iz avtoričinega članka 2015), prodaja vnaprej (BizeeBee: 27 $/mesec, tri stranke, brez brezplačnega preizkusa), merila (AARRR, LTV, CAC, kohorte), strategije izida, financiranje (finančni zrak, Pardot, Mint), sedem intervjujev (kdo so; vsebina neznana), kritike (Thiel, pristranskost preživelih, meje preverjanja).
- Slovarček (35 izrazov + tabela EN↔SL), plonk listek, kviz (45 vprašanj).
- Preverjeno: build 0 težav, 108/108 kartic, vse strani, kartice, kviz, zemljevid, preverjanja, orodje `risks` in simulacija `saas` v jsdom.
- Predlog za priporočila: The Lean Startup (Ries), The Mom Test (Fitzpatrick), Running Lean (Maurya) — knjige, na katere se vodič opira kot ozadje.
