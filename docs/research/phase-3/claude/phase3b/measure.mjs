// Measure the frozen selection (selected.json, written by `rank.mjs --freeze`) against rendered page extracts.
// It never re-ranks, so phrases added during implementation are not reclassified as "already covered".
// Usage: node docs/research/phase-3/claude/phase3b/measure.mjs <extracts-dir>   (e.g. pages-before, or pages-after from extract.mjs)
import { readFileSync, existsSync } from 'node:fs';
const dir = process.argv[2] || '.wrangler/phase3b/pages-before';
const sel = JSON.parse(readFileSync('docs/research/phase-3/claude/phase3b/selected.json', 'utf8'));
// Same normalisation as scripts/check-studio-keywords.mjs: lower case, every non-alphanumeric run becomes one space.
const words = (s) => ' ' + s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
const text = (p) => { const f = `${dir}/${p === '/' ? 'home' : p.slice(1).replace(/\//g, '_')}.txt`; return existsSync(f) ? words(readFileSync(f, 'utf8')) : null; };
let present = 0; const missing = [], noPage = [];
for (const s of sel) {
  const t = text(s.owner); // the owner page is market specific (/us, /uk...), so matching is country aware
  if (t === null) { noPage.push(s.owner); continue; }
  if (t.includes(words(s.measured))) present++; else missing.push(`${s.db} "${s.measured}" -> ${s.owner}`);
}
console.log(`${dir}: measured phrase on owner page ${present}/${sel.length}${noPage.length ? `; no extract for ${[...new Set(noPage)].join(', ')}` : ''}`);
if (process.argv.includes('--list')) console.log(missing.join('\n'));
