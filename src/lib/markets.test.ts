import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import {
  getMarketService,
  marketPlan,
  marketServiceCatalog,
  marketServiceParams,
  publishedHubs,
} from '../data/MarketConfig.ts';

test('all six hubs are published, with only approved service pages', () => {
  assert.deepEqual(publishedHubs().map((m) => m.code), ['in', 'ae', 'us', 'uk', 'ca', 'sg']);
  assert.deepEqual(marketPlan.find((m) => m.code === 'in')!.services.map((s) => s.slug), ['website-development', 'seo-services', 'meta-ads', 'whatsapp-automation']);
  for (const code of ['ae', 'us', 'uk', 'ca', 'sg']) {
    assert.deepEqual(marketPlan.find((m) => m.code === code)!.services.map((s) => s.slug), ['website-development', 'seo-services', 'meta-ads', 'whatsapp-automation'], `${code}: the same four services as India`);
  }
  const pages: Record<string, string[]> = { ae: ['website-design-abu-dhabi', 'website-development-cost-dubai', 'local-seo-dubai'], us: ['home-services-seo', 'local-seo-for-contractors', 'local-seo-for-plumbers'] };
  for (const m of marketPlan) {
    assert.deepEqual(marketServiceParams(m.code), (pages[m.code] ?? []).map(service => ({ service })));
    for (const slug of Object.values(pages).flat()) {
      assert.equal(!!getMarketService(m.code, slug), !!pages[m.code]?.includes(slug));
    }
    for (const slug of Object.keys(marketServiceCatalog)) assert.equal(getMarketService(m.code, slug), undefined);
  }
});

test('the market plan holds exactly the six hubs', () => {
  const codes = marketPlan.map((m) => m.code);
  assert.equal(new Set(codes).size, codes.length, 'market codes are unique');
  for (const code of ['in', 'ae', 'us', 'uk', 'ca', 'sg']) assert.ok(marketPlan.some((m) => m.code === code && m.services.length > 0), `${code} lists its services`);
  assert.deepEqual(codes, ['in', 'ae', 'us', 'uk', 'ca', 'sg'], 'the clinic pages au, nz, ie are gone');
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
    Object.assign(us, { published: false });
    us.services[0].page = true;
    assert.equal(getMarketService('us', 'website-development'), undefined, 'unpublished hub');
    Object.assign(us, { published: true });
    assert.equal(getMarketService('us', 'website-development')?.globalPath, '/website-development');
    assert.equal(getMarketService('us', 'seo-services'), undefined, 'no page yet means 404');
    assert.equal(getMarketService('us', 'not-a-service'), undefined);
    assert.deepEqual(marketServiceParams('us'), [{ service: 'website-development' }, { service: 'home-services-seo' }, { service: 'local-seo-for-contractors' }, { service: 'local-seo-for-plumbers' }]);
  } finally {
    Object.assign(us, saved);
  }
});

test('no redirect hides a published hub', () => {
  const config = readFileSync(new URL('../../next.config.mjs', import.meta.url), 'utf8');
  for (const hub of publishedHubs()) assert.ok(!config.includes(`"/${hub.code}"`), `/${hub.code} is published but still redirected`);
});

test('sitemap dates: each hub declares its own real edit date, never the build time', () => {
  const today = new Date().toLocaleDateString('en-CA'); // local YYYY-MM-DD; UTC can still be yesterday in India
  for (const hub of marketPlan.filter((m) => m.published)) {
    assert.match(hub.updatedAt, /^\d{4}-\d{2}-\d{2}$/, `${hub.code}: updatedAt is a plain date`);
    assert.ok(!Number.isNaN(Date.parse(hub.updatedAt)) && hub.updatedAt <= today, `${hub.code}: updatedAt is a real past date`);
    // 2026-12-14 shipped a new buyer section on every hub; an older date would understate the change.
    assert.ok(hub.updatedAt >= '2026-12-14', `${hub.code}: updatedAt predates the hub's last content release`);
  }
  const sitemap = readFileSync(new URL('../app/sitemap.ts', import.meta.url), 'utf8');
  assert.ok(!/new Date\(|Date\.now\(/.test(sitemap), 'sitemap must not stamp the build time as lastmod');
  assert.match(sitemap, /lastModified: hub\.updatedAt/, 'hub lastmod comes from each hub, not one shared constant');
});
