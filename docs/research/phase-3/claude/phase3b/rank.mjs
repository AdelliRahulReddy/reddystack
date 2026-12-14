// Phase 3B ranking and classification of the deduplicated shortlist pool.
// Usage (repo root): node docs/research/phase-3/claude/phase3b/rank.mjs [pages-dir]   -> writes ranked.json and ranked.md
// Every score part is printed with the row, so any decision can be traced. The curated decisions
// (curation.mjs) are applied last, so a formula never adopts a phrase a person has rejected.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { pool, serpBy, key } from './shortlist.mjs';
import { curated } from './curation.mjs';

const pagesDir = process.argv.slice(2).find((a) => !a.startsWith('--')) || '.wrangler/phase3b/pages-before';
const indiaOwner = {
  'website-services': '/website-development', 'website-price': '/pricing', 'landing-page': '/landing-page-development-for-lead-generation',
  'local-seo': '/service/seo-local-seo', seo: '/seo-services', 'meta-ads': '/service/meta-ads',
};
// India price questions about cost drivers belong to the guide; plain price lists to /pricing.
const ownerOf = (r) => r.db !== 'in' ? `/${r.db}`
  : /\bcalculator\b/.test(r.keyword) ? '/calculator'
  : /\b(affordable|low cost|budget)\b/.test(r.keyword) && /website|web/.test(r.keyword) ? '/affordable-website-development'
  : r.cluster === 'website-price' && /\b(cost|costs|charges|how much|making|creation)\b/.test(r.keyword) ? '/how-much-does-a-website-cost-in-india'
  : indiaOwner[r.cluster];

const pageText = {};
const textOf = (p) => (pageText[p] ??= (() => {
  const f = `${pagesDir}/${p === '/' ? 'home' : p.slice(1).replace(/\//g, '_')}.txt`;
  return existsSync(f) ? readFileSync(f, 'utf8').toLowerCase().replace(/[’']/g, "'") : '';
})());
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export const onPage = (phrase, page) => new RegExp(`(^|[^a-z0-9])${esc(phrase)}([^a-z0-9]|$)`).test(textOf(page));

// KD: a real 0 is the easiest score; only a missing value is unknown.
const kdNum = (kd) => (kd === '' || kd == null || Number.isNaN(Number(kd)) ? null : Number(kd));
const cpcNum = (c) => (Number.isFinite(Number(c)) ? Number(c) : 0);

// CPC is compared inside its own market only (CPC levels differ by country).
const medianCpc = {};
for (const db of new Set(pool.map((r) => r.db))) {
  const v = pool.filter((r) => r.db === db && cpcNum(r.cpc) > 0).map((r) => cpcNum(r.cpc)).sort((a, b) => a - b);
  medianCpc[db] = v.length ? v[Math.floor(v.length / 2)] : 0;
}

function score(r) {
  const k = r.keyword;
  const readiness = /\b(price|prices|pricing|cost|costs|charges|packages?|quote|fees?|rates)\b/.test(k) ? 30
    : /\b(hire|services?|management|manager|consultant|consulting|specialist|expert|designer|developer|for (small )?business(es)?)\b/.test(k) ? 22
    : /\b(company|companies|agency|agencies|firm)\b/.test(k) ? 14 : 8;
  const kd = kdNum(r.kd);
  const feasibility = kd === null ? 8 : kd < 30 ? 20 : kd < 50 ? 12 : kd < 70 ? 5 : 0;
  // Demand keeps growing past 1,000 searches (capped at 25), so 8,100 outranks 590.
  const demand = r.volume > 0 ? Math.min(25, Math.round(7 * Math.log10(r.volume))) : 0;
  // A missing CPC (0 or 'not captured') is unknown, so it scores the same as a below-median CPC.
  const cpc = cpcNum(r.cpc) > 0 && cpcNum(r.cpc) >= medianCpc[r.db] ? 10 : 5;
  const s = serpBy.get(key(r.db, r.keyword))?.dominant_page_type ?? '';
  const serp = /pricing|service/.test(s) ? 5 : /forum|platform/.test(s) ? -5 : 0;
  const priority = r.priority === 'P0' ? 10 : r.priority === 'P1' || r.corrected ? 6 : 2;
  return { total: readiness + feasibility + demand + cpc + serp + priority, readiness, feasibility, demand, cpc, serp, priority, serpType: s || 'not sampled' };
}

// Natural variation: same words regardless of order, plural, filler and the market's own name.
const filler = new Set(['for', 'in', 'the', 'a', 'an', 'of', 'and', 'my', 'to', 'ca', 'uk', 'usa', 'us', 'canada', 'singapore', 'dubai', 'uae', 'india', 'service', 'services']);
const signature = (k) => k.split(' ').filter((w) => !filler.has(w)).map((w) => (/^business(es)?$/.test(w) ? 'business' : w.replace(/ies$/, 'y').replace(/s$/, '').replace(/e$/, ''))).sort().join(' ');

const scored = pool.map((r) => ({ ...r, owner: ownerOf(r), score: score(r) }));
// Variations of one search (same words in any order, plural or with filler) form a group. The most-searched
// phrase represents the group and ranks with the group's best score; the rest are natural variations of it.
const groups = new Map();
for (const r of scored) {
  if (curated[key(r.db, r.keyword)]?.[0] === 'excluded') continue;
  const sig = `${r.db}|${signature(r.keyword)}`;
  const g = groups.get(sig);
  if (!g || r.volume > g.volume || (r.volume === g.volume && r.score.total > g.score.total)) groups.set(sig, r);
}
for (const r of scored) {
  const rep = groups.get(`${r.db}|${signature(r.keyword)}`);
  if (rep && rep !== r) { r.variantOf = rep.keyword; rep.groupBest = Math.max(rep.groupBest ?? rep.score.total, r.score.total); }
}
const rankScore = (r) => r.groupBest ?? r.score.total;
const rows = scored.sort((a, b) => rankScore(b) - rankScore(a) || b.volume - a.volume || (kdNum(a.kd) ?? 101) - (kdNum(b.kd) ?? 101));

const SELECT_AT = 68;
const capByCluster = { seo: 3, 'local-seo': 2, 'website-services': 3, 'website-price': 2, 'meta-ads': 1, 'landing-page': 1 };
const used = {};
for (const r of rows) {
  const c = curated[key(r.db, r.keyword)];
  const informational = /\b(how much|average)\b/.test(r.keyword) || (r.cluster === 'website-price' && /\b(making|creation|domain|space|checker)\b/.test(r.keyword))
    || (r.cluster === 'meta-ads' && /\b(cost|price)\b/.test(r.keyword) && !/\b(management|agency|service)\b/.test(r.keyword));
  const kd = kdNum(r.kd);
  if (c?.[0] === 'wording') [r.wording, r.measured] = [c[1], c[2]];
  if (c && c[0] !== 'wording') [r.status, r.note] = c;
  else if (onPage(r.keyword, r.owner)) r.status = 'already covered';
  else if (r.variantOf) [r.status, r.note] = ['natural semantic variation', `of "${r.variantOf}"`];
  else if (informational) r.status = 'supporting content opportunity';
  else if (r.db !== 'in' && kd !== null && kd >= 45) [r.status, r.note] = ['future market opportunity', 'a hub section is unlikely to compete; see the country-service assessment'];
  else if (kd === null && (r.volume < 50 || cpcNum(r.cpc) === 0)) r.status = 'requires further evidence';
  else if (rankScore(r) >= SELECT_AT) r.status = 'selected for implementation';
  // Page capacity: a hub carries all four services on one page, so it takes fewer phrases per service than a service page.
  if (r.status === 'selected for implementation') {
    const cap = r.db === 'in' ? 4 : capByCluster[r.cluster];
    const slot = `${r.owner}|${r.cluster}`;
    used[slot] = (used[slot] || 0) + 1;
    if (used[slot] > cap) [r.status, r.note] = ['pool, not prioritised', `page capacity: ${r.owner} already carries ${cap} ${r.cluster} phrases`];
  }
  r.status ??= 'pool, not prioritised';
}

for (const r of rows) r.measured ??= r.keyword;
// Every selected phrase with agency, company or firm wording must say how the page phrases it truthfully.
const unworded = rows.filter((r) => r.status === 'selected for implementation' && /agenc|compan|firm/.test(r.keyword) && !r.wording);
if (unworded.length) throw new Error(`selected without a truthful-wording rule: ${unworded.map((r) => `${r.db}|${r.keyword}`).join(', ')}`);
const counts = {};
for (const r of rows) counts[r.status] = (counts[r.status] || 0) + 1;
writeFileSync('.wrangler/phase3b/ranked.json', JSON.stringify(rows, null, 1));
const line = (r) => `| ${r.db.toUpperCase()} | ${r.keyword} | ${r.volume} | ${r.kd} | ${r.cpc} | ${r.priority}${r.corrected ? ' (corrected hold)' : ''} | ${rankScore(r)}${r.groupBest ? ' group' : ''} (r${r.score.readiness} f${r.score.feasibility} d${r.score.demand} c${r.score.cpc} s${r.score.serp} p${r.score.priority}) | ${r.score.serpType} | ${r.owner} | ${r.status}${r.note ? ': ' + r.note : ''}${r.wording ? ' (' + r.wording + ')' : ''} |`;
const sel = rows.filter((r) => r.status === 'selected for implementation').sort((a, b) => a.db.localeCompare(b.db) || a.owner.localeCompare(b.owner) || b.score.total - a.score.total);
writeFileSync('.wrangler/phase3b/ranked.md', sel.map(line).join('\n') + '\n');
if (process.argv.includes('--freeze')) writeFileSync('docs/research/phase-3/claude/phase3b/selected.json', JSON.stringify(sel.map(({ db, keyword, owner, measured, wording, rows: src }) => ({ db, keyword, owner, measured, wording, rows: src })), null, 1));
console.log(`pool ${rows.length}; median CPC by market ${JSON.stringify(medianCpc)}`);
console.log(JSON.stringify(counts));
export { rows, line };
