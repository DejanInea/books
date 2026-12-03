---
type: source
file: "../../Seznam_knjig.xlsx"
ingested: "2026-12-03"
---
# Vir: Seznam_knjig.xlsx

Izvorni seznam knjig (Excel, 1 list, tabela `Tabela_1`, 47 vrstic, 13 stolpcev). **Nespremenljiv vir** — aplikacija ga ne spreminja; delovni podatki so v `data/books.json`.

## Stolpci → polja
Status branja → `status` (Prebrano=read, V branju=reading, Čakalna lista=want) · Naslov → `title` · Avtor → `author` · Jezik · Leto · Založba · Vrsta → `format` · ISBN / ASIN → `isbn[]` · Št. strani → `pages` · Vir → `source` · Povezava → `url` · Opombe → `notes` · Stanje → `verification`.

## Kaj pove o bralcu
- **Nefikcija prevladuje** (≈42 od 47). Fikcija: Daemon, Neuromancer, 1984, Živalska farma.
- **Dvojezično branje:** ~25 slovensko, ~20 angleško. Slovenske izdaje večinoma Učila International, UMco, Mladinska knjiga, Modrijan.
- **Prebrano** je usmerjeno v psihologijo, možgane in osebno rast (Grant ×4, Erikson ×5).
- **Čakalna lista** se izrazito premika k **družbi, institucijam in izvoru življenja** (Ostrom, Scott, Polanyi, Diamond, Nick Lane ×2) — nova smer zanimanja.
- V branju: *Emocije*, *Thinking in Systems*, *Neuromancer*.

## Kakovost podatkov
Glej vnos `ingest | Seznam_knjig.xlsx` v [[log]].

## Povezave
[[index]] · [[topics/druzba-zgodovina-institucije]] · [[topics/mozgani-nevroznanost]] · [[authors/adam-m-grant]] · [[authors/thomas-erikson]]
