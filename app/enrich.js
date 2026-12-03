// Fill missing book info (cover, description, subjects, pages…) from Open Library / Google Books
// and regenerate the wiki.   node app/enrich.js          → only books never enriched
//                            node app/enrich.js --all    → every book (still never overwrites existing fields)
//                            node app/enrich.js --wiki   → only regenerate wiki pages, no network
import { loadBooks, saveBooks, enrichBook, syncBookPage, syncIndexes, appendLog } from "./lib.js";

const books = loadBooks();
const all = process.argv.includes("--all");
const wikiOnly = process.argv.includes("--wiki");
const report = [];
if (!wikiOnly) {
  for (const b of books) {
    if (b.enrichedAt && !all) continue;
    const { changed } = await enrichBook(b);
    console.log(`${changed.length ? "+" : "·"} ${b.title.slice(0, 60)}  ${changed.join(", ")}`);
    if (changed.length) report.push(`- ${b.title}: ${changed.join(", ")}`);
    saveBooks(books);
  }
}
books.forEach(syncBookPage);
syncIndexes(books);
if (report.length) appendLog("enrich", `${report.length} knjig dopolnjenih`, report);
console.log(`Done. ${report.length} books enriched, wiki synced (${books.length} pages).`);
