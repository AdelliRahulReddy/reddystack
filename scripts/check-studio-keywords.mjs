// Read-only evidence from server-rendered pages. Literal matches are descriptive, never a ranking target.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { elementsOf } from '../src/lib/seoChecks.ts';

const origin = new URL(process.env.SEO_CHECK_BASE || 'http://127.0.0.1:8788').origin;
const plan = readFileSync(new URL('../docs/STUDIO-KEYWORD-ADOPTION.md', import.meta.url), 'utf8')
  .split('## Deferred opportunities')[0];
const owners = new Map();
const rows = [];
for (const line of plan.split('\n')) {
  const cells = line.split(/(?<!\\)\|/).slice(1, -1).map(cell => cell.trim());
  const [cluster, primary, variants] = cells;
  if (!/^[A-Z]{2}-[A-Z0-9-]+$/.test(cluster)) continue;
  if (cells.length === 7) owners.set(cluster, cells[2]);
  if (cells.length !== 4) continue;
  for (const item of [primary, variants].join('<br>').split('<br>')) {
    const match = item.match(/^\s*(.+?)\s*\[.*?\|\s*[AB]\]/);
    if (match) rows.push({ cluster, keyword: match[1] });
  }
}
assert.equal(rows.length, 90, 'Review the adoption baseline if the plan changes');
assert.equal(new Set(rows.map(r => r.cluster + ':' + r.keyword)).size, rows.length);

const services = { WEB: 'website', SEO: 'seo', ADS: 'meta-ads', LP: 'landing-page-basic' };
const words = text => ' ' + text.replace(/<[^>]*>/g, ' ').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
const pages = new Map();
for (const row of rows) {
  const owner = owners.get(row.cluster);
  const service = services[row.cluster.split('-').find(part => Object.hasOwn(services, part))];
  assert.ok(owner?.startsWith('/') && service, row.cluster);
  if (!pages.has(owner)) {
    const response = await fetch(origin + owner, { redirect: 'error' });
    assert.equal(response.status, 200, owner);
    const html = await response.text();
    const links = elementsOf(html).filter(el => el.name === 'a' && el.attrs.href?.startsWith('/contact?'))
      .map(el => new URL(el.attrs.href.replaceAll('&amp;', '&'), origin).searchParams);
    const clean = html.replace(/<(script|style|template)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ');
    const blocks = [...clean.matchAll(/<(title|h[1-4]|main)\b[^>]*>([\s\S]*?)<\/\1>/gi)].map(m => words(m[2]));
    pages.set(owner, { links, blocks });
  }
  const { links, blocks } = pages.get(owner);
  const matched = links.some(q => q.get('source') === owner && q.get('service') === service);
  Object.assign(row, { owner, service, matched, exact: blocks.some(block => block.includes(words(row.keyword))) });
}
const missing = rows.filter(row => !row.matched);
console.log({ records: rows.length, destinations: pages.size, exact: rows.filter(row => row.exact).length,
  serviceAndSource: rows.length - missing.length });
assert.deepEqual(missing, [], 'Check the service and source on the owner page');
