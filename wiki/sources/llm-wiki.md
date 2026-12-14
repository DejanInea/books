---
type: source
file: "../../llm-wiki.md"
ingested: "2026-12-14"
---
# Vir: llm-wiki.md

Kratek esej o vzorcu osebne baze znanja, ki jo vzdržuje LLM-agent. Namenjen je za prilepitev v agenta (npr. Claude Code), ki nato skupaj z uporabnikom zgradi podrobnosti. Namenoma abstrakten: "opisuje idejo, ne implementacije". Avtor v datoteki ni naveden; običajno se pripisuje Andreju Karpathyju *(ozadje)*. **Ustanovni dokument tega wikija** — `CLAUDE.md` je njegova izvedba.

## Povzetek

Običajni pristop (RAG — NotebookLM, nalaganje datotek v ChatGPT) ob vsakem vprašanju znova poišče koščke dokumentov in znova sestavi sintezo; nič se ne nabira. Predlog: LLM **postopoma gradi in vzdržuje trajen, povezan wiki v markdownu** med uporabnikom in surovimi viri. Nov vir prebere, povzame in *vgradi* — posodobi strani entitet, popravi sinteze, označi protislovja. Znanje je "prevedeno enkrat in nato sproti posodabljano".

## Ključne točke

- **Delitev dela:** človek izbira vire, usmerja analizo, sprašuje; LLM piše, povezuje, vodi evidenco. "Obsidian je IDE, LLM je programer, wiki je koda."
- **Tri plasti:** nespremenljivi surovi viri → wiki, ki ga piše LLM → shema (`CLAUDE.md`), ki iz LLM-ja naredi discipliniranega vzdrževalca. Shema se razvija skupaj.
- **Tri operacije:** *ingest* (en vir lahko spremeni 10–15 strani), *query* (dobri odgovori se shranijo nazaj kot strani), *lint* (protislovja, zastarele trditve, osirotele strani, manjkajoče strani in povezave).
- **Navigacija brez vektorjev:** `index.md` (katalog, beri ga prvega) in `log.md` (dnevnik, samo dodajanje, naslovi `## [datum] vrsta | naslov` za grep). Deluje do ~100 virov / nekaj sto strani.
- **Zakaj deluje:** ozko grlo baz znanja ni branje ali razmišljanje, ampak vzdrževanje. Ljudje wikije opustijo, ker vzdrževanje raste hitreje od koristi; LLM-ju je skoraj zastonj.

## Primeri uporabe

Osebno sledenje, raziskovanje, **branje knjig** (spremljevalni wiki likov, tem, zgodbenih niti — po zgledu Tolkien Gateway), timski wikiji, analiza konkurence, načrtovanje potovanj, zapiski predavanj.

## Orodja (vsa neobvezna)

| Orodje | Namen | Stanje tukaj |
|---|---|---|
| Obsidian | brskanje, graf povezav | mapa je Obsidian vault |
| Obsidian Web Clipper | članki → markdown v `raw/` | — |
| Lokalne slike | `raw/assets/` + bližnjica "Download attachments" | — |
| Dataview | poizvedbe po frontmatterju | frontmatter knjig je pripravljen (status, ocena, teme) |
| Marp | prosojnice iz wikija | — |
| qmd | lokalno hibridno iskanje (BM25 + vektorji), CLI in MCP | še ni potrebno |
| git | zgodovina različic | repo `DejanInea/books` |

## Rodovnik: Memex

Vzorec se sklicuje na **Memex** Vannevarja Busha (1945): zasebna, aktivno urejana zbirka dokumentov z asociativnimi povezavami, kjer so povezave vredne toliko kot dokumenti. Bush ni rešil, kdo bo to vzdrževal — tu to dela LLM. (Opisan v eseju "As We May Think", *The Atlantic* *(ozadje)*.)

## Analiza

Bistvo je, **kje nastane strošek sinteze**: RAG ga plača ob vsakem vprašanju, wiki enkrat ob ingestu. Cena: tudi napake se nabirajo — napačna sinteza ostane, dokler je ne ujame lint ali nov vir. Zato so pomembni navedki virov in označena protislovja (glej *Pravila pisanja* v `CLAUDE.md`).

## Povezave
[[index]] · [[sources/seznam-knjig]] · [[log]]
