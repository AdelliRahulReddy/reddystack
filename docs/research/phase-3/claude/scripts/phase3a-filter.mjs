// Reproduces the Phase 3A keyword shortlist counts from incremental-keywords.csv.
// Usage (repo root): node docs/research/phase-3/claude/scripts/phase3a-filter.mjs [--list]
// Input: one file only. Match: case-sensitive regex on the `keyword` column (all values are lower case),
// restricted to rows whose `db` column is the market. No service, priority or exclusion filter, no dedup
// (the file has one row per db + keyword; the script asserts that). Sorted by volume for reading only.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const file = fileURLToPath(new URL('../incremental-keywords.csv', import.meta.url));

// Minimal RFC 4180 reader: quoted fields may hold commas and doubled quotes.
function parseCsv(text) {
  const rows = [];
  let row = [], field = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (ch === '"') quoted = false;
      else field += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ',') { row.push(field); field = ''; }
    else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(field); rows.push(row); row = []; field = '';
    } else field += ch;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  const [head, ...body] = rows.filter((r) => r.length > 1);
  return body.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ''])));
}

export const patterns = {
  in: /seo package|seo pric|seo cost|seo charges|website development (charges|cost)|website design (packages|cost|charges)|website (cost|price|charges)/,
  ae: /local seo|website (cost|price|design cost)|web design (cost|price)|abu dhabi/,
  us: /facebook ad|meta ad|facebook marketing (cost|pric)/,
  uk: /web design (package|price|cost)|website design (package|price|cost)|small business website|one page website|landing page (price|cost|design)/,
  ca: /local seo|seo (package|pric|cost|services)/,
  sg: /local seo|seo (package|pric|cost)/,
};

const rows = parseCsv(readFileSync(file, 'utf8'));
const keys = new Set(rows.map((r) => `${r.db}|${r.keyword}`));
if (keys.size !== rows.length) throw new Error(`duplicate db+keyword rows: ${rows.length - keys.size}`);

let total = 0;
const list = process.argv.includes('--list');
for (const [db, re] of Object.entries(patterns)) {
  const hits = rows.filter((r) => r.db === db && re.test(r.keyword)).sort((a, b) => Number(b.volume) - Number(a.volume));
  total += hits.length;
  console.log(`${db}\t${hits.length}`);
  if (list) for (const r of hits) console.log(`  ${r.keyword} | ${r.volume} | KD ${r.kd} | ${r.priority} | ${r.exclusion_reason}`);
}
console.log(`total\t${total}\t(of ${rows.length} rows)`);
