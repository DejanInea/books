# Knjižni wiki — shema

Osebna knjižnica po vzorcu [llm-wiki.md](llm-wiki.md): surovi viri → wiki, ki ga vzdržuje Claude → ta shema.
Uporabnik bere in kuratira; Claude piše in vzdržuje. Wiki je v slovenščini; Obsidian-združljive povezave `[[mapa/stran]]`.

## Plasti

| Plast | Kje | Kdo piše |
|---|---|---|
| Surovi viri (nespremenljivi) | `Seznam_knjig.xlsx`, `llm-wiki.md`, prihodnji viri v `raw/` | uporabnik |
| Podatki | `data/books.json` (vir resnice za knjige), `data/recommendations.json` | aplikacija + Claude |
| Wiki | `wiki/` | sinhronizacija (bloki `auto`) + Claude (vse ostalo) |
| Aplikacija | `app/` (Node, brez odvisnosti) | Claude |

## Struktura wikija

- `wiki/index.md` — kazalo (samodejno). Pri poizvedbah ga preberi najprej.
- `wiki/log.md` — kronološki dnevnik, samo dodajanje. Vnos: `## [YYYY-MM-DD] vrsta | naslov`, vrste: `ingest`, `enrich`, `app`, `query`, `lint`.
- `wiki/books/<id>.md` — ena stran na knjigo. Frontmatter + blok `auto:book` sta generirana; sekcija **Zapiski** in vse izven bloka je ročno/Claude.
- `wiki/authors/<slug>.md` — seznam knjig (auto) + "O avtorju" (Claude).
- `wiki/topics/<slug>.md` — sinteza teme (Claude) + seznam knjig (auto). Teme: glej `TOPICS` v `tools/ingest_xlsx.py` in `TOPIC_NAMES` v `app/public/app.js`.
- `wiki/sources/` — povzetek vsakega zaužitega vira.
- `wiki/_archive/` — strani izbrisanih knjig (nikoli ne briši zapiskov).
- `wiki/characters/`, `wiki/places/` — like in kraji iz leposlovja; ustvari šele, ko jih prvi vir potrebuje.
- `raw/` — novi surovi viri (zapiski poglavij, izvozi podčrtanega, članki); `raw/assets/` za slike. Nikoli jih ne spreminjaj.

**Pravilo blokov:** vsebino med `<!-- auto:X -->` in `<!-- /auto:X -->` prepiše sinhronizacija. Nikoli ne piši vanjo; piši nad/pod njo.

## Pravila pisanja

- **Navajanje:** vsaka netrivialna trditev kaže na vir, npr. `([[sources/slug|pogl. 3]])`. Kar je iz Claudovega splošnega znanja in ne iz vira, označi z *(ozadje)*.
- **Protislovja in negotovost:** nikoli ne prepiši tiho. Uporabi `> [!contradiction]` (viri se ne ujemajo) in `> [!question]` (odprto vprašanje).
- **Uporabnikov glas vs. Claudov:** uporabnikova mnenja gredo v **Zapiski** (citirano ali tesno povzeto), Claudova razlaga pod `## Analiza`. Ne mešaj.
- **Spoilerji:** pri knjigah s statusom `reading` ne piši čez najdlje zaužito poglavje; strani z vsebino zgodbe dobijo `> [!warning] Spoilerji do pogl. N`.
- **Ingest:** en vir običajno spremeni 10–15 strani — posodobi obstoječe sinteze (teme, avtorje), ne samo dodajaj na konec. Na koncu poročaj: ustvarjene/posodobljene strani, protislovja, predlogi.

## Študijski razdelki (`wiki/study/<id-knjige>/`)

Poglobljeni vodiči po posameznih knjigah (prvi: *Thinking in Systems*). Spletna stran: `study.html`.
- **Jezik:** vsaka stran obstaja v **obeh jezikih** — `slug.md` = slovenščina (glavna), `slug.en.md` = angleščina; obe pišeš v istem koraku, nikoli ne objaviš samo ene. Isti slug; povezave v `.en` straneh kažejo na `.en`, v slovenskih na slovenske. Izrazi: zaloga, tok, povratna zanka, uravnoteževalna (B) / krepilna (R) zanka, zamik, točke vzvoda; angleški izraz ob prvi rabi v oklepaju. Prevedi tudi oznake v diagramih. `build.mjs` javi manjkajočo jezikovno različico.
- **Mape:** `chapters/`, `concepts/`, `zoo/`, `traps/`, `leverage/`, `wisdoms/`, `my-notes/` (uporabnikovi uvoženi zapiski — Claude jih ne spreminja). Načrt vseh strani: `data/study/<id>/book.json`.
- **Frontmatter:** `type, title, book, chapter, lang, confidence (high|medium|low), tags, updated`. Negotovo označi z `> [!warning] ⚠️ Check against the book`.
- **Globina:** uporabnik je knjigo že prebral — piši poglobljeno (matematika modela, kritike in razprave, povezave z drugimi knjigami v knjižnici, označene kot *(Claude's connection)*), ne uvodno.
- **Grafi vedenja skozi čas:** bloka `<!-- auto:bot:MODEL:SCENARIJ -->` ne piši ročno — `node tools/study/build.mjs` ga napolni iz `app/public/study/models.js` (isti modeli kot simulacije) in osveži `data/study/<id>/manifest.json`. Simulacijo vstaviš s `> [!sim] model`.
- **Zapiski s spletne strani:** izvoz JSON → `node tools/study/ingest-notes.mjs <datoteka>`.
- **Orodja na spletni strani** (`study.html#/b/<id>/…`): `cards` (kartice, Leitner), `quiz`, `map` (pojmovni zemljevid), `checks` (seznam ⚠️), `leverage` (le če ima `book.json` `"leverage": true`). `build.mjs` iz strani sam ustvari `cards.json` (vsi `> [!question]-` z odgovorom + vnosi slovarčka `- **Izraz** (*drugi jezik*): definicija → [[…]]`), `graph.json` (povezave) in `checks.json` (⚠️). `quiz.json` napiše Claude (izbirna vprašanja, oba jezika, `a` = indeks pravilnega).
- Po vsaki spremembi strani: `node tools/study/build.mjs [id-knjige]`.

### Postopek za novo knjigo (Book ingest workflow)

1. **Načrt:** poglavja, vrste strani, interaktivni modeli/orodja, povezave s knjižnico; uporabnika vprašaj za slovensko kazalo, obseg in vrstni red. Nova veja `book/<kratko-ime>`.
2. **Ogrodje:** `data/study/<id>/book.json` (`id` = id iz `data/books.json`; `parts`, `chapters` s `pages: [pot, EN, SL, model?]`, `sims`, `overview`/`glossary`/`cheatSheet`), stran `index.md` + `index.en.md`. Nove vrste strani dodaj v `I18N` (`type_…`) in `TYPE_COLORS` v `study.js`.
3. **Po fazah (eno ali nekaj poglavij naenkrat):** strani poglavij in pojmov v obeh jezikih, modeli v `models.js` (preveri številke s skripto, preden jih napišeš v besedilo), `> [!sim]` in `<!-- auto:bot:… -->` bloki, vprašanja za priklic z odgovori (postanejo kartice).
4. **Preverjanje vsake faze:** `node tools/study/build.mjs <id>` brez napak; strani in simulacije v brskalniku na testnem strežniku (`PORT=5179 node app/server.js`, nikoli ne ustavljaj uporabnikovega na 5178); diagrami Mermaid se izrišejo.
5. **Zaključek:** slovarček (s tabelo izrazov EN↔SL), plonk listek, `quiz.json`; poročilo s seznamom ⚠️ po poglavjih (stran `checks`).
6. **Objava vsake faze:** commit na vejo, push, fast-forward v `main`, push; vnos `enrich` v `wiki/log.md`.

## Operacije

**Ingest novega vira** (nov seznam, zapiski poglavja, članek, ocena):
1. Preberi vir, na kratko povzami ključne točke uporabniku.
2. Če gre za knjige: posodobi `data/books.json` (ali `python tools/ingest_xlsx.py <xlsx>` za Excel), nato `node app/enrich.js`.
3. Napiši/posodobi strani: `sources/`, prizadete `books/` (sekcija Zapiski), `authors/`, `topics/` — povezave, protislovja, vrzeli.
4. Po potrebi posodobi `data/recommendations.json` (polja: title, author, topic, language, why — zakaj, s povezavo na knjige v knjižnici).
5. Dodaj vnos v `wiki/log.md`.

**Query:** preberi `index.md` → ustrezne strani → odgovori s povezavami. Dober odgovor (primerjava, bralni načrt) shrani kot novo stran (npr. `wiki/notes/`) in ga zabeleži v log.

**Lint:** preveri knjige brez tem/opisa/ISBN, `verification: "Za nadaljnje preverjanje"`, protislovja (napačni ISBN, jezik vs. izdaja), osirotele strani, zastarela priporočila (že dodane knjige), manjkajoče dele serij. Zabeleži v log.

## Aplikacija

- Zagon: `node app/server.js` (ali `start.bat`) → http://localhost:5178
- GitHub Pages (https://dejaninea.github.io/books/): isti `index.html` brez strežnika — statični način, spremembe v localStorage, izvoz JSON. Uporabnikov izvoz `books.json` združi v `data/books.json`, nato `node app/enrich.js --wiki` in zabeleži v log.
- Logika brez Node API-jev je v `app/public/shared.js` (uporablja jo tudi `app/lib.js`).
- Vsaka sprememba v aplikaciji: shrani `data/books.json`, osveži stran knjige + kazala, zapiše `app` vnos v log.
- `node app/enrich.js` — dopolni manjkajoče podatke (Open Library, nato Google Books); `--all` vse; `--wiki` samo regeneracija wikija.
- Obogatitev nikoli ne prepiše obstoječih polj. Za prevode uporabi `originalTitle` (opis/naslovnica izvirnika).
- Trgovine (vrstni red): založnikova trgovina → slovenske (Emka, Felix, Buča, UMco, Modrijan) → Libristo.si (tuje knjige, dostava v SI) → Amazon.de → COBISS+ (knjižnica). Definicija: `STORES` v `app/lib.js`.

## Model knjige (`data/books.json`)

`id, title, originalTitle, author ("A; B"), language, year, publisher, format, isbn[], pages, source, url, notes, verification,
status (reading|want|read|abandoned), rating (1–5|null), dateAdded, dateStarted, dateFinished, topics[], cover, description, subjects[], olKey, myNotes, enrichedAt`
