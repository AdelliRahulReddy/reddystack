import assert from 'node:assert/strict';
import test from 'node:test';
import { hubHref } from '../components/site/navigation.ts';
import { hubPrices } from './countryHubs.ts';
import { hubFocus } from './hubFocus.ts';
import { marketPages } from './marketPages.ts';
import { getMarketService, marketServiceParams } from '../data/MarketConfig.ts';

test('international service and related links stay in their market', () => {
  for (const [code, prices] of Object.entries(hubPrices)) {
    const focus = hubFocus(code, prices)!;
    const destinations = [focus.link, ...focus.related].map(link => link.href);
    for (const href of destinations) {
      assert.ok(href.startsWith('#') || href.startsWith('/' + code + '/'), href);
    }
    for (const { service } of marketServiceParams(code)) {
      const path = '/' + code + '/' + service;
      const pkg = getMarketService(code, service)!.packageKey;
      assert.ok(destinations.includes(path));
      assert.ok(marketPages[service].description.includes(prices[pkg]));
      assert.equal(hubHref(path, '/pricing'), '/' + code + '?service=' + pkg + '#prices');
      assert.equal(hubHref(path, '/calculator'), '/' + code + '?service=' + pkg + '#prices');
      assert.equal(hubHref(path, '/service'), '/' + code + '#services');
      assert.equal(hubHref(path, '/faq'), '#service-faq');
      assert.equal(hubHref(path, '/contact'), '/contact?source=' + path + '&service=' + pkg);
    }
  }
  assert.equal(hubHref('/ae', '/pricing'), '#prices');
  assert.equal(hubHref('/in', '/calculator'), '/calculator');
  assert.equal(hubHref('/us/not-published', '/contact'), '/contact');
});

test('each service page has distinct copy and only Dubai compares both builds', () => {
  const slugs = Object.keys(hubPrices).flatMap(code => marketServiceParams(code).map(p => p.service));
  assert.deepEqual(slugs.sort(), Object.keys(marketPages).sort());
  for (const field of ['title', 'description', 'heading', 'example'] as const) {
    assert.equal(new Set(slugs.map(slug => marketPages[slug][field])).size, slugs.length, field);
  }
  assert.deepEqual(slugs.filter(slug => marketPages[slug].compareLanding), ['website-development-cost-dubai']);
  const dubai = marketPages['website-development-cost-dubai'];
  for (const price of [hubPrices.ae.landing, hubPrices.ae.website]) {
    assert.ok(dubai.intro.includes(price));
    assert.ok(dubai.description.includes(price));
  }
});
