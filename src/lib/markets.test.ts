import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import {
  getMarketService,
  marketPlan,
  marketServiceCatalog,
  marketServiceParams,
  markets,
  publishedHubs,
} from '../data/MarketConfig.ts';

test('the remaining clinic pages are only au, nz and ie', () => {
  assert.deepEqual(
    markets.map((m) => [m.code, m.href, m.hreflang, m.openGraphLocale, m.countryName]),
    [
      ['au', '/au', 'en-AU', 'en_AU', 'Australia'],
      ['nz', '/nz', 'en-NZ', 'en_NZ', 'New Zealand'],
      ['ie', '/ie', 'en-IE', 'en_IE', 'Ireland'],
    ],
  );
});

test('India, the UAE, the UK and Singapore are published hubs, with no service pages yet', () => {
  assert.deepEqual(publishedHubs().map((m) => m.code), ['in', 'ae', 'uk', 'sg']);
  assert.deepEqual(marketPlan.find((m) => m.code === 'in')!.services.map((s) => s.slug), ['website-development', 'seo-services', 'meta-ads', 'whatsapp-automation']);
  for (const code of ['ae', 'uk', 'sg']) {
    assert.deepEqual(marketPlan.find((m) => m.code === code)!.services.map((s) => s.slug), ['website-development', 'seo-services', 'whatsapp-automation'], `${code}: the three main services, no Meta ads`);
  }
  for (const m of marketPlan) {
    assert.deepEqual(marketServiceParams(m.code), []);
    for (const slug of Object.keys(marketServiceCatalog)) assert.equal(getMarketService(m.code, slug), undefined);
  }
});

test('the market plan holds the six hubs plus the three remaining clinic pages', () => {
  const codes = marketPlan.map((m) => m.code);
  assert.equal(new Set(codes).size, codes.length, 'market codes are unique');
  for (const code of ['in', 'ae', 'us', 'uk', 'ca', 'sg']) assert.ok(marketPlan.some((m) => m.code === code && m.services.length > 0), `${code} lists its services`);
  for (const code of ['au', 'nz', 'ie']) assert.equal(marketPlan.find((m) => m.code === code)?.kind, 'legacy-clinic');
  for (const m of marketPlan) {
    assert.match(m.code, /^[a-z]{2}$/);
    assert.match(m.hreflang, /^en-[A-Z]{2}$/);
    assert.notEqual(m.hreflang, 'en-UK', 'UK is en-GB');
  }
});

test('service slugs follow the shared standard', () => {
  for (const [slug, s] of Object.entries(marketServiceCatalog)) {
    assert.match(slug, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    assert.ok(!slug.split('-').includes('ai'), `${slug}: no "ai" in new URLs`);
    assert.match(s.globalPath, /^\/[a-z0-9/-]+$/);
  }
  for (const m of marketPlan) for (const s of m.services) assert.ok(s.slug in marketServiceCatalog, `${m.code}: ${s.slug} is in the catalog`);
});

test('a published hub exposes only service pairs marked as pages', () => {
  const us = marketPlan.find((m) => m.code === 'us')!;
  const saved = structuredClone(us);
  try {
    assert.equal(getMarketService('us', 'website-development'), undefined, 'unpublished hub');
    Object.assign(us, { published: true });
    us.services[0].page = true;
    assert.equal(getMarketService('us', 'website-development')?.globalPath, '/website-development');
    assert.equal(getMarketService('us', 'seo-services'), undefined, 'no page yet means 404');
    assert.equal(getMarketService('us', 'not-a-service'), undefined);
    assert.deepEqual(marketServiceParams('us'), [{ service: 'website-development' }]);
  } finally {
    Object.assign(us, saved);
  }
});

test('the homepage redirect list never hides a published hub', () => {
  const config = readFileSync(new URL('../../next.config.mjs', import.meta.url), 'utf8');
  const line = config.match(/\.\.\.(\[[^\]]*\])\.map\(\(source\) => \(\{ source, destination: "\/"/);
  assert.ok(line, 'found the country redirect list in next.config.mjs');
  const sources: string[] = JSON.parse(line[1]);
  assert.deepEqual(sources, ['/us', '/ca'], 'only the unpublished hubs still redirect');
  for (const hub of publishedHubs()) assert.ok(!sources.includes(`/${hub.code}`), `/${hub.code} is published but still redirected`);
});
