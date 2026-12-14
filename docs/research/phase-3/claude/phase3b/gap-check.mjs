// Gap-record overlap with country-aware keys, plus the old country-blind count to explain the difference.
import { readCsv } from './csv.mjs';
import { out, pool, key, norm, dbOf } from './shortlist.mjs';
const gap = readCsv('docs/research/phase-3/claude/keyword-gap.csv');
const outKeys = new Set(out.map((r) => key(r.db, r.keyword)));
const poolKeys = new Set(pool.map((r) => key(r.db, r.keyword)));
const gk = gap.map((g) => key(dbOf[g.country], g.keyword));
const inClusters = gk.filter((k) => outKeys.has(k)), inPool = gk.filter((k) => poolKeys.has(k));
console.log(`country-aware: ${gap.length} gap records; ${inClusters.length} in commercial clusters (${new Set(inClusters).size} unique); ${inPool.length} in pool (${new Set(inPool).size} unique)`);
const blindOut = new Set(out.map((r) => norm(r.keyword))), blindPool = new Set(pool.map((r) => norm(r.keyword)));
console.log(`country-blind (old method): ${gap.filter((g) => blindOut.has(norm(g.keyword))).length} in clusters; ${gap.filter((g) => blindPool.has(norm(g.keyword))).length} in pool`);
const wrong = gap.filter((g) => blindPool.has(norm(g.keyword)) && !poolKeys.has(key(dbOf[g.country], g.keyword)));
console.log('false cross-country pool matches:', wrong.length, wrong.slice(0, 8).map((g) => `${dbOf[g.country]} ${g.keyword}`).join('; '));
console.log('gap records in pool:', gap.filter((g) => poolKeys.has(key(dbOf[g.country], g.keyword))).map((g) => `${dbOf[g.country]} ${g.keyword} (${g.competitor_domain} #${g.competitor_position})`).join('; '));
