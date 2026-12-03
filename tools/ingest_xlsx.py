"""Ingest Seznam_knjig.xlsx (raw source, never modified) into data/books.json.

Usage:  python tools/ingest_xlsx.py [path-to-xlsx]
Stdlib only. Existing books in data/books.json (matched by title) keep their
app-side fields (status changes, rating, enrichment); spreadsheet fields only
fill blanks. Cleaning rules are listed in CLEANUPS and logged to wiki/log.md.
"""
import json, re, sys, zipfile, datetime, unicodedata
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "Seznam_knjig.xlsx"
OUT = ROOT / "data" / "books.json"
NS = {"m": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}

STATUS = {"Prebrano": "read", "V branju": "reading", "Čakalna lista": "want"}
COLS = {"Status branja": "status", "Naslov": "title", "Avtor": "author", "Jezik": "language",
        "Leto": "year", "Založba": "publisher", "Vrsta": "format", "ISBN / ASIN": "isbn",
        "Št. strani": "pages", "Vir": "source", "Povezava": "url", "Opombe": "notes",
        "Stanje": "verification"}

# Manual corrections made during ingest (title as in sheet -> field overrides)
CLEANUPS = {
    "1984": {"title": "1984", "author": "George Orwell", "language": "", "_why": "title was stored as number 1984.0, author missing"},
    "Stev Jobs": {"title": "Steve Jobs", "_why": "typo in title"},
    "Zanos: psihologija optimalnega izkustva": {"author": "Mihaly Csikszentmihalyi", "language": "Slovenian", "_why": "author was all caps"},
    "Dopaminska omama: Kako najti ravnovesje v dobi užitkov": {"author": "Anna Lembke", "_why": "dropped 'Dr.' prefix"},
    "Kako deluje spomin": {"author": "Charan Ranganath", "language": "Slovenian", "_why": "dropped 'dr.' prefix, language inferred from title"},
    "Živalska farma": {"language": "Slovenian", "_why": "language inferred from title"},
    "Emocije - Razumevanje čustev v psihoterapiji": {"isbn": "9788686653215", "_why": "ISBN was stored in scientific notation"},
}

# Wiki topic slugs (see wiki/topics/). Matched by title prefix.
TOPICS = {
    "Daemon": ["ai-tehnologija", "distopija-politika"],
    "Daš in dobiš": ["uspeh-delo-ucenje"],
    "Dopaminska omama": ["mozgani-nevroznanost", "psihologija-custva"],
    "Država": ["druzba-zgodovina-institucije", "distopija-politika"],
    "Emocije": ["psihologija-custva"],
    "Governing the Commons": ["druzba-zgodovina-institucije", "sistemsko-razmisljanje"],
    "Hidden Potential": ["uspeh-delo-ucenje"],
    "How to Transform Your Ideas": ["uspeh-delo-ucenje", "ai-tehnologija"],
    "Izvirnost": ["uspeh-delo-ucenje"],
    "Jezikovni nagon": ["mozgani-nevroznanost"],
    "Kako nastajajo čustva": ["mozgani-nevroznanost", "psihologija-custva"],
    "Kako razmišljati manj": ["psihologija-custva", "razmisljanje-racionalnost"],
    "Life 3.0": ["ai-tehnologija"],
    "Life as No One Knows It": ["izvor-zivljenja-biologija", "fizika-kozmologija"],
    "Lifespan": ["izvor-zivljenja-biologija"],
    "Limitless Mind": ["uspeh-delo-ucenje", "mozgani-nevroznanost"],
    "Livewired": ["mozgani-nevroznanost"],
    "Obkroženi": ["odnosi-manipulacija"],
    "Odrešitev": ["psihologija-custva", "mozgani-nevroznanost"],
    "Power, Sex, Suicide": ["izvor-zivljenja-biologija"],
    "Premisli še enkrat": ["razmisljanje-racionalnost", "uspeh-delo-ucenje"],
    "Prikrito": ["mozgani-nevroznanost"],
    "Propad civilizacij": ["druzba-zgodovina-institucije"],
    "Seeing Like a State": ["druzba-zgodovina-institucije", "sistemsko-razmisljanje"],
    "Šest klobukov": ["razmisljanje-racionalnost"],
    "Tesnobna generacija": ["psihologija-custva", "ai-tehnologija"],
    "Pričetek vsega": ["druzba-zgodovina-institucije"],
    "The Great Transformation": ["druzba-zgodovina-institucije"],
    "The Infinite Game": ["uspeh-delo-ucenje", "sistemsko-razmisljanje"],
    "The Laws of Human Nature": ["odnosi-manipulacija", "psihologija-custva"],
    "The Vital Question": ["izvor-zivljenja-biologija"],
    "Thinking in Systems": ["sistemsko-razmisljanje"],
    "Tkanina vesolja": ["fizika-kozmologija"],
    "Več razumnosti": ["razmisljanje-racionalnost"],
    "We are our brains": ["mozgani-nevroznanost"],
    "Začni z zakaj": ["uspeh-delo-ucenje"],
    "Zajedavski um": ["razmisljanje-racionalnost", "distopija-politika"],
    "Kako deluje spomin": ["mozgani-nevroznanost"],
    "Živalska farma": ["distopija-politika"],
    "Neuromancer": ["ai-tehnologija"],
    "1984": ["distopija-politika"],
    "Zanos": ["psihologija-custva", "uspeh-delo-ucenje"],
    "Steve Jobs": ["uspeh-delo-ucenje", "ai-tehnologija"],
}


def slugify(s):
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()
    s = re.sub(r"[^a-zA-Z0-9]+", "-", s).strip("-").lower()
    return "-".join(s.split("-")[:6]) or "knjiga"


def num(v):
    if v in (None, ""): return ""
    try:
        f = float(v)
        return str(int(f)) if f.is_integer() else v
    except ValueError:
        return v.strip()


def read_rows(path):
    z = zipfile.ZipFile(path)
    sst = [''.join(t.text or '' for t in si.iter('{%s}t' % NS['m']))
           for si in ET.fromstring(z.read('xl/sharedStrings.xml')).findall('m:si', NS)]
    sheet = ET.fromstring(z.read('xl/worksheets/sheet1.xml'))
    rows = []
    for row in sheet.iter('{%s}row' % NS['m']):
        vals = {}
        for c in row.findall('m:c', NS):
            col = re.match(r"[A-Z]+", c.get('r')).group()
            v = c.find('m:v', NS)
            if v is None:
                is_ = c.find('m:is', NS)
                val = ''.join(t.text or '' for t in is_.iter('{%s}t' % NS['m'])) if is_ is not None else ''
            else:
                val = sst[int(v.text)] if c.get('t') == 's' else v.text
            vals[col] = val
        rows.append(vals)
    header = rows[0]
    out = []
    for r in rows[1:]:
        rec = {COLS[header[k]]: (r.get(k) or '').strip() for k in header if header[k] in COLS}
        if rec.get("title"): out.append(rec)
    return out


def main():
    existing = json.loads(OUT.read_text("utf-8")) if OUT.exists() else []
    by_title = {b["title"].lower(): b for b in existing}
    today = datetime.date.today().isoformat()
    log = []
    used_ids = {b["id"] for b in existing}
    for rec in read_rows(SRC):
        rec["year"] = num(rec.get("year"))
        rec["pages"] = num(rec.get("pages"))
        rec["title"] = num(rec["title"]) if re.fullmatch(r"[\d.]+", rec["title"]) else rec["title"]
        rec["author"] = re.sub(r"\s+", " ", rec.get("author", "")).strip()
        fix = CLEANUPS.get(rec["title"], {})
        for k, v in fix.items():
            if not k.startswith("_"): rec[k] = v
        if fix: log.append(f"- Cleaned **{rec['title']}**: {fix['_why']}")
        rec["status"] = STATUS.get(rec["status"], "want")
        rec["isbn"] = [s.strip() for s in re.split(r"[;,]", num(rec.get("isbn", ""))) if s.strip()]
        rec["topics"] = next((v for k, v in TOPICS.items() if rec["title"].startswith(k)), [])
        cur = by_title.get(rec["title"].lower())
        if cur:
            for k, v in rec.items():
                if v and not cur.get(k): cur[k] = v
            continue
        bid = slugify(rec["title"])
        while bid in used_ids: bid += "-2"
        used_ids.add(bid)
        book = {"id": bid, **rec, "rating": None, "dateAdded": today, "dateStarted": "",
                "dateFinished": "", "cover": "", "description": "", "subjects": [], "olKey": "",
                "myNotes": ""}
        existing.append(book); by_title[rec["title"].lower()] = book
    OUT.parent.mkdir(exist_ok=True)
    OUT.write_text(json.dumps(existing, ensure_ascii=False, indent=2), "utf-8")
    print(f"{len(existing)} books -> {OUT}")
    print("\n".join(log))


if __name__ == "__main__":
    main()
