# books

Osebna knjižnica: lokalna spletna aplikacija + wiki, ki ga vzdržuje Claude (vzorec iz [llm-wiki.md](llm-wiki.md)).

**Spletna različica:** [https://dejaninea.github.io/books/](https://dejanban.github.io/books/) (GitHub Pages — spremembe se shranijo v brskalniku; *Izvozi JSON* → zamenjaj `data/books.json`).

## Zagon lokalno (shranjuje v datoteke in posodablja wiki)

```
node app/server.js      # ali dvoklik na start.bat
```

Nato odpri http://localhost:5178 (potreben samo Node 18+, brez odvisnosti).

## Struktura

- `Seznam_knjig.xlsx` — izvorni seznam (nespremenljiv vir)
- `data/books.json` — podatki o knjigah; `data/recommendations.json` — priporočila
- `index.html` — vstopna stran (lokalno in na GitHub Pages)
- `app/` — strežnik (`server.js`), obogatitev podatkov (`enrich.js`), frontend (`public/`; `shared.js` se uporablja v brskalniku in na strežniku)
- `wiki/` — kazalo, dnevnik, strani knjig, avtorjev in tem (Obsidian)
- `tools/ingest_xlsx.py` — uvoz Excel seznama
- `study.html` + `app/public/study/` — študijski vodiči po knjigah (strani iz `wiki/study/`, simulacije, zapiski); `tools/study/build.mjs` (grafi, manifest), `tools/study/ingest-notes.mjs` (uvoz zapiskov)
- `CLAUDE.md` — shema wikija in navodila za Claude
