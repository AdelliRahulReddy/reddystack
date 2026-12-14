// Phase 3B commercial shortlist from the saved Phase 3 research. No network, no new research.
// Usage (repo root): node <this file> [--csv out.csv]
// Steps: (1) assign each incremental row to one commercial cluster by regex on the keyword;
// (2) apply exclusion gates in order, first match wins, each with a reason;
// (3) keep P0, P1 and P2, plus HOLD rows whose only hold is a commercial modifier ("incorrectly held");
// (4) join evidence: country results sample, competitor gap export, top 50, high-intent list;
// (5) rank inside each market and cluster by priority, then volume (desc), then KD (asc).
// Volumes stay per market; nothing is summed across countries.
import { writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { readCsv } from './csv.mjs';

const dir = 'docs/research/phase-3/claude/';
const inc = readCsv(dir + 'incremental-keywords.csv');
const gap = readCsv(dir + 'keyword-gap.csv');
const serp = readCsv(dir + 'semrush-serp-analysis.csv');
const top50 = readCsv(dir + 'top-50-keywords.csv');
const high = readCsv(dir + 'high-intent-keywords.csv');

// Order matters: the first matching cluster wins.
export const clusters = [
  ['meta-ads', /\b(facebook|meta|instagram|fb|insta)\b.*\b(ads?|advertis\w*|marketing)\b.*\b(manag\w*|services?|agency|agencies|company|expert|specialist|consultant|pricing|price|cost|fees?|packages?|for (small )?business\w*)\b|\b(facebook|meta|instagram) ads? (manag\w*|agency|services?|expert|specialist)\b/],
  ['landing-page', /\blanding page(s)?\b.*\b(design\w*|develop\w*|services?|cost|price|pricing|agency|company|for|builder service|creation|copywriting)\b|\blead (gen(eration)?) (landing )?page\b/],
  ['local-seo', /\blocal seo\b|\b(google (business|my business) profile|gmb|google maps?)\b.*\b(optimi[sz]\w*|seo|management|services?|ranking|setup|expert)\b|\bmaps? seo\b|\blocal search (optimi[sz]\w*|marketing)\b/],
  ['seo', /\b(expert|experts|agency|agencies|consultant|consultants|consultancy|company|companies|hire)\b.*\bseo\b|\bseo\b.*\b(experts?|agencies|consultants|consultancy|companies|hire|services?|packages?|pricing|price|cost|plans?|company|agency|consultant|expert|specialist|monthly|for (small )?business\w*|retainer)\b|\b(small business|monthly|affordable|cheap) seo\b/],
  ['website-price', /\b(website|web ?site|web design|web development|website design\w*|website development)\b.*\b(cost|costs|price|prices|pricing|charges|rates?|packages?|quote|budget|fees?)\b|\bhow much (does|is|do) (a |it )?(website|web)\b/],
  ['website-services', /\b(website|web ?site|web) (design|development|designer|developer|builder)s?\b.*\b(services?|company|companies|agency|agencies|for (small )?business\w*|small business\w*|professional|freelance\w*)\b|\b(business|small business|professional|custom) (website|web ?site|web) (design|development|designer|developer)s?\b|\bsmall business websites?\b|\b(corporate|lead generation) website(s)? (design|development)?|\bhire (a )?(website|web) (developer|designer)s?\b|\b(website|web) (developer|designer)s? (hire|for hire)\b|\bwebsite redesign (company|services?|agency)\b/],
];

// Exclusion gates: first match wins. Each reason is reported.
const gates = [
  ['proximity claim (near me)', (r) => /near me|nearby|close to me/.test(r.keyword) || r.geo_scope === 'near me'],
  ['place or city modifier (no local page, no doorway pages)', (r) => /city\/region|place modifier|foreign-market|other market|home city/.test(r.geo_scope)],
  ['offer retired or held by owner decision', (r) => r.geo_scope === 'offer hold' || /clinic|dental|maintenance|ecommerce|e-commerce|shopify|woocommerce|wordpress|wix|squarespace|webflow|magento|app development|mobile app|white ?label|reseller|wholesale/.test(r.keyword)],
  ['tool or brand navigation', (r) => /\b(ads? manager|business manager|business suite|semrush|ahrefs|godaddy|fiverr|upwork|canva|hubspot|yoast|moz|brightlocal|unbounce|leadpages|instapage|clickfunnels|carrd)\b/.test(r.keyword)],
  ['ranking or superlative claim', (r) => /\b(best|top|number one|#1|leading|award)\b/.test(r.keyword)],
  ['scope not sold (enterprise, technical, international, B2B, IT, hosting or domain)', (r) => /\b(enterprise|technical|international|global|multilingual|b2b|saas|it services|domain|hosting|server|outsourc\w*|white label)\b/.test(r.keyword)],
  ['scope not sold (organic social media management)', (r) => /\bsocial media\b/.test(r.keyword) && !/\b(ads?|advertis\w*)\b/.test(r.keyword)],
  ['industry niche without its own page (only contractors has one)', (r) => /\b(travel|hotel|real estate|hvac|plumb\w*|roof\w*|lawyer|law firm|attorney|legal|restaurant|home services?|cannabis|casino|solar|insurance|medical|healthcare|dental|dentist|doctor|ecommerce|saas|startup)\b/.test(r.keyword)],
  ['informational, jobs or learning', (r) => /\b(jobs?|salary|salaries|career|course|courses|training|certificat\w*|learn|tutorial|how to|what is|what are|meaning|definition|examples?|template|templates|free|diy|guide|tips|checklist|ideas|tools?|software|plugin|reddit|quora|pdf|youtube|interview|resume|internship)\b/.test(r.keyword)],
  ['unsupported language or market', (r) => /\b(agence|référencement|referencement|site web|création|pour)\b/.test(r.keyword)],
  ['public-copy restriction (AI wording)', (r) => /\b(ai|a\.i\.|chatgpt|gpt|llm|artificial intelligence|automation agency)\b/.test(r.keyword)],
  ['low-price promise risk (cheap)', (r) => /\bcheap(est)?\b/.test(r.keyword)],
];

// HOLD rows whose only reason is an unrecognised word that is actually a commercial modifier.
// Only words that name a price or a hired service; 'rate', 'pay' and 'plans' were removed after they promoted non-buyer rows.
const commercialModifier = /^(charges|consultation|quote|quotation|retainer|fees?|pricing|packages?)$/;
// Manual corrections after reading every HOLD row of 90+ searches in a cluster: the flagged word is not a place or brand.
const manualCorrections = new Set(['ae|search engine optimization seo services', 'sg|search engine optimization seo services', 'us|google map seo services', 'us|google map seo service', 'us|local seo growth packages']);
const heldForModifier = (r) => manualCorrections.has(`${r.db}|${r.keyword}`) || r.priority === 'HOLD' && /unrecognised modifier/.test(r.geo_scope) && commercialModifier.test((r.geo_scope.split(': ')[1] || '').trim());

/** One normalisation for every dataset: lower case, '.', '+', '_' and '-' to spaces, single spaces. */
export const norm = (kw) => String(kw).toLowerCase().replace(/[.+_-]/g, ' ').replace(/\s+/g, ' ').trim();
/** Stable country-aware key: database code plus normalised keyword. */
export const key = (db, kw) => `${db}|${norm(kw)}`;
const dbOf = { India: 'in', 'United Arab Emirates': 'ae', 'United States': 'us', 'United Kingdom': 'uk', Canada: 'ca', Singapore: 'sg' };
const serpBy = new Map(serp.map((r) => [key(r.db, r.query), r]));
const gapBy = new Map(gap.map((r) => [key(dbOf[r.country], r.keyword), r]));
const topBy = new Map(top50.map((r) => [key(r.db, r.keyword), r.rank]));
const highBy = new Set(high.map((r) => key(r.db, r.keyword)));
const rank = { P0: 0, P1: 1, P2: 2, HOLD: 3, P3: 4 };

const out = [];
const reasons = {};
for (const [i, raw] of inc.entries()) {
  const r = { ...raw, keyword: norm(raw.keyword) };
  const cluster = clusters.find(([, re]) => re.test(r.keyword))?.[0];
  if (!cluster) continue;
  const gate = gates.find(([, test]) => test(r))?.[0];
  const corrected = heldForModifier(r);
  const keep = !gate && (['P0', 'P1', 'P2'].includes(r.priority) || corrected);
  const reason = gate || (keep ? '' : r.priority === 'HOLD' ? (/unrecognised/.test(r.geo_scope) ? 'HOLD: unrecognised modifier (place, brand, niche or other non-commercial word)' : `HOLD: ${r.geo_scope}`) : `priority ${r.priority}`);
  reasons[reason || 'kept'] = (reasons[reason || 'kept'] || 0) + 1;
  const k = key(r.db, r.keyword);
  out.push({
    db: r.db, keyword: r.keyword, source: raw.keyword, row: i + 2, cluster, volume: Number(r.volume) || 0, kd: r.kd, cpc: r.cpc_usd, intent: r.semrush_intent,
    priority: r.priority, buyer: r.buyer_intent, geo: r.geo_scope, keep, corrected, reason,
    serp: serpBy.get(k)?.dominant_page_type || '', gap: gapBy.has(k) ? `${gapBy.get(k).competitor_domain} #${gapBy.get(k).competitor_position}` : '',
    top50: topBy.get(k) || '', highIntent: highBy.has(k),
  });
}
out.sort((a, b) => a.db.localeCompare(b.db) || a.cluster.localeCompare(b.cluster) || rank[a.priority] - rank[b.priority] || b.volume - a.volume || (Number(a.kd) || 999) - (Number(b.kd) || 999));

const kept = out.filter((r) => r.keep);
// Deduplicate the pool on the country-aware key. The best-ranked row represents the pair; every source row stays as evidence.
const poolBy = new Map();
for (const r of kept) {
  const k = key(r.db, r.keyword);
  const first = poolBy.get(k);
  if (!first) poolBy.set(k, { ...r, rows: [r.row], sources: [r.source] });
  else { first.rows.push(r.row); first.sources.push(r.source); }
}
const pool = [...poolBy.values()];
const unclustered = inc.filter((r) => !clusters.some(([, re]) => re.test(norm(r.keyword))));
const main = Boolean(process.argv[1]) && import.meta.url === pathToFileURL(process.argv[1]).href;
if (main) console.log(`incremental rows ${inc.length}; in a commercial cluster ${out.length}; shortlisted ${kept.length} (of which ${kept.filter((r) => r.corrected).length} were HOLD for a commercial modifier)`);
if (main) console.log(`unique country-keyword pairs in pool ${pool.length}; pairs with more than one source row ${pool.filter((p) => p.rows.length > 1).map((p) => `${p.db} ${p.keyword} (rows ${p.rows.join(', ')})`).join('; ')}`);
if (main) console.log('outcome by reason', JSON.stringify(Object.entries(reasons).sort((a, b) => b[1] - a[1])));
const byMC = {};
for (const r of kept) byMC[`${r.db} ${r.cluster}`] = (byMC[`${r.db} ${r.cluster}`] || 0) + 1;
if (main) console.log('shortlist by market and cluster', JSON.stringify(byMC));
const csvOut = process.argv.indexOf('--csv');
if (csvOut > 0) {
  const cols = Object.keys(out[0]);
  writeFileSync(process.argv[csvOut + 1], [cols.join(','), ...out.map((r) => cols.map((c) => JSON.stringify(String(r[c]))).join(','))].join('\n'));
}
if (main) console.log(`unclustered ${unclustered.length} (P0 ${unclustered.filter((r) => r.priority === 'P0').length}, P1 ${unclustered.filter((r) => r.priority === 'P1').length})`);
export { out, kept, pool, unclustered, serpBy, gapBy, dbOf };
