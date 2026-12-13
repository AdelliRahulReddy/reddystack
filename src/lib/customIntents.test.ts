import { test } from 'node:test';
import assert from 'node:assert/strict';

import { CUSTOM_INTENTS, mergeServices, resolveServiceSlug, resolveServiceSlugs } from './customIntents.ts';

const active = ['landing-page-basic', 'website', 'seo', 'meta-ads', 'not-sure'];
test('calculator selections retain active services, deduplicate aliases and discard unknowns', () => {
  assert.deepEqual(resolveServiceSlugs(undefined, active), []);
  assert.deepEqual(resolveServiceSlugs('seo-websites', active), ['website']);
  assert.deepEqual(resolveServiceSlugs(['seo', 'website'], ['website']), ['website']);
  assert.deepEqual(resolveServiceSlugs(['landing-page-basic', 'seo-local-seo', 'seo', 'fake'], active), ['landing-page-basic', 'seo']);
  assert.deepEqual(resolveServiceSlugs(active.slice(0, 4), active), active.slice(0, 4));
  assert.deepEqual(resolveServiceSlugs(['google-ads', 'seo', 'google-ads'], active), ['google-ads', 'seo']);
});
const resolve = (raw: string, slugs = active) => resolveServiceSlug(raw, slugs);

test('exact active choices win', () => {
  for (const slug of active) assert.equal(resolve(slug), slug);
});

test('old seo slugs resolve to the package only when it is active', () => {
  assert.equal(resolve('seo-websites'), 'website');
  assert.equal(resolve('seo-local-seo'), 'seo');
  assert.equal(resolve('seo-websites', ['seo']), '');
  assert.equal(resolve('seo-local-seo', ['website']), '');
});

test('the six custom intents stay distinct and never become Meta ads or Not sure', () => {
  for (const slug of ['google-ads', 'ad-creatives', 'ugc-videos', 'applications', 'mvp-builds', 'business-automation']) {
    assert.equal(resolve(slug), slug);
    assert.ok(CUSTOM_INTENTS[slug as keyof typeof CUSTOM_INTENTS]);
  }
  assert.equal(new Set(Object.values(CUSTOM_INTENTS)).size, 6);
});

test('an active choice with the same slug beats the custom intent', () => {
  assert.equal(resolve('google-ads', [...active, 'google-ads']), 'google-ads');
});

test('unknown and prototype-style input selects nothing', () => {
  for (const raw of ['', 'nope', '<script>', 'constructor', '__proto__', 'toString', 'GOOGLE-ADS']) assert.equal(resolve(raw), '');
});

test('mergeServices adds trusted labels, drops removed ones, rejects unknowns', () => {
  const titles = ['Business website', 'Not sure yet'];
  assert.deepEqual(mergeServices(['Business website'], ['google-ads'], titles), ['Business website', 'Google Ads management']);
  assert.deepEqual(mergeServices(['Business website'], [], titles), ['Business website']);
  assert.deepEqual(mergeServices([], ['mvp-builds', 'mvp-builds'], titles), ['MVP build']);
  assert.equal(mergeServices(['Invented'], [], titles), null);
  assert.equal(mergeServices([], ['Google Ads management'], titles), null);
  assert.equal(mergeServices(['Google Ads management'], [], titles), null, 'a label is not an accepted title');
  assert.equal(mergeServices([], ['constructor'], titles), null);
});
