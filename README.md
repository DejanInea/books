# books

Osebna knjižnica: lokalna spletna aplikacija + wiki, ki ga vzdržuje Claude (vzorec iz [llm-wiki.md](llm-wiki.md)).

## Zagon

```
node app/server.js      # ali dvoklik na start.bat
```

Nato odpri http://localhost:5178 (potreben samo Node 18+, brez odvisnosti).

## Struktura

- `Seznam_knjig.xlsx` — izvorni seznam (nespremenljiv vir)
- `data/books.json` — podatki o knjigah; `data/recommendations.json` — priporočila
- `app/` — strežnik (`server.js`), obogatitev podatkov (`enrich.js`), frontend (`public/`)
- `wiki/` — kazalo, dnevnik, strani knjig, avtorjev in tem (Obsidian)
- `tools/ingest_xlsx.py` — uvoz Excel seznama
- `CLAUDE.md` — shema wikija in navodila za Claude
