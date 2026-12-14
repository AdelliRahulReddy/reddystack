import { test } from 'node:test';
import assert from 'node:assert/strict';

import { captureLanding, deriveChannel, enquiryMarket, intendedMarketFor, marketFromPath, readAttribution, readIntendedMarket, rememberMarket, resolveMarket, sanitizeAttribution } from './attribution.ts';

test('quotes use the selected offer market without rewriting original acquisition', () => {
  for (const [landing, source, expected] of [['/in','/ca','ca'], ['/us','/uk','uk'], ['/sg','/contact','sg'], ['/','/ae','ae'], ['/in','/in','in']]) {
    assert.equal(enquiryMarket({ landing_page: landing }, source), expected);
  }
  assert.equal(enquiryMarket({ market: 'sg', landing_page: '/us' }, '/ca'), 'sg');
  assert.equal(enquiryMarket({ market: 'xx', landing_page: '/in' }, '/ca'), 'ca');
});

const own = 'www.reddystack.com';

test('channel from ad click ids and UTM tags', () => {
  assert.equal(deriveChannel({ gclid: true }), 'google-ads');
  assert.equal(deriveChannel({ utmSource: 'google', utmMedium: 'cpc' }), 'google-ads');
  assert.equal(deriveChannel({ utmSource: 'facebook', utmMedium: 'paid_social', fbclid: true }), 'meta-ads');
  assert.equal(deriveChannel({ utmSource: 'ig', utmMedium: 'paid' }), 'meta-ads');
  assert.equal(deriveChannel({ utmSource: 'instagram', utmMedium: 'social' }), 'meta-organic');
  assert.equal(deriveChannel({ utmSource: 'newsletter', utmMedium: 'email' }), 'email');
  assert.equal(deriveChannel({ utmSource: 'whatsapp-status' }), 'whatsapp');
  assert.equal(deriveChannel({ utmSource: 'google', utmMedium: 'organic' }), 'google-organic');
  assert.equal(deriveChannel({ utmSource: 'partner-blog' }), 'referral');
  assert.equal(deriveChannel({ fbclid: true, referrerHost: 'l.facebook.com', ownHost: own }), 'meta-organic');
});

test('channel from the referring site when there are no tags', () => {
  assert.equal(deriveChannel({ referrerHost: 'www.google.com', ownHost: own }), 'google-organic');
  assert.equal(deriveChannel({ referrerHost: 'www.google.co.in', ownHost: own }), 'google-organic');
  assert.equal(deriveChannel({ referrerHost: 'www.bing.com', ownHost: own }), 'other-search');
  assert.equal(deriveChannel({ referrerHost: 'm.facebook.com', ownHost: own }), 'meta-organic');
  assert.equal(deriveChannel({ referrerHost: 'wa.me', ownHost: own }), 'whatsapp');
  assert.equal(deriveChannel({ referrerHost: 'example.com', ownHost: own }), 'referral');
  assert.equal(deriveChannel({ referrerHost: own, ownHost: own }), 'direct');
  assert.equal(deriveChannel({}), 'direct');
  assert.equal(deriveChannel({ referrerHost: 'notgoogle.example', ownHost: own }), 'referral');
});

test('market from the page path', () => {
  assert.equal(marketFromPath('/ae'), 'ae');
  assert.equal(marketFromPath('/in'), 'in', 'the India hub');
  assert.equal(marketFromPath('/uk/seo-services'), 'uk');
  assert.equal(marketFromPath('/website-development'), '');
  assert.equal(marketFromPath('/'), '');
});

test('server keeps only well-formed values and picks the intended market in order', () => {
  const clean = sanitizeAttribution(
    { landing_page: '/ae', channel: 'google-organic', utm_source: 'google', utm_medium: 'cpc', utm_campaign: 'ae-website' },
    '/contact',
  );
  assert.deepEqual(clean, {
    landing_page: '/ae', source_page: '/contact', market: 'ae', channel: 'google-organic',
    utm_source: 'google', utm_medium: 'cpc', utm_campaign: 'ae-website',
  });

  assert.equal(sanitizeAttribution({ market: 'uk', landing_page: '/ae' }, '/').market, 'uk', 'an explicit choice wins');
  assert.equal(sanitizeAttribution({ landing_page: '/' }, '/sg').market, 'sg', 'then the form page');
  assert.equal(sanitizeAttribution(undefined, '/').market, '', 'no intended market: the visitor\'s own country is never guessed');

  const hostile = sanitizeAttribution(
    { landing_page: 'https://spam.example', channel: 'paid-by-spam', utm_source: '<script>', utm_medium: 'x'.repeat(101), utm_campaign: 'a\nb', market: 'zz' },
    '//evil.example',
  );
  assert.deepEqual(hostile, { landing_page: '', source_page: '', market: '', channel: '', utm_source: '', utm_medium: '', utm_campaign: '' });
  assert.equal(sanitizeAttribution({ landing_page: '/blog?email=a@b.c' }, '/').landing_page, '', 'no query data in paths');
});

test('the intended market follows the last hub or explicit pick, never first-touch acquisition', () => {
  const store = new Map<string, string>();
  const g = globalThis as Record<string, unknown>;
  g.sessionStorage = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => store.set(k, v) };
  g.window = { location: { href: 'https://www.reddystack.com/?utm_source=google&utm_medium=cpc' } };
  g.document = { referrer: '' };
  try {
    captureLanding(); // first page of the visit: the global homepage
    assert.equal(readIntendedMarket(), '', 'no market yet: the rupee fallback is not an Indian choice');
    rememberMarket('us'); // then the /us hub
    rememberMarket(''); // a global page (/service/meta-ads) keeps the US context
    assert.equal(enquiryMarket({ ...readAttribution(), market: readIntendedMarket() }, '/service/meta-ads'), 'us', '/ -> /us -> service -> contact keeps US');
    rememberMarket('uk'); // switching country
    assert.equal(readIntendedMarket(), 'uk');
    rememberMarket('zz'); // invalid input is ignored
    assert.equal(readIntendedMarket(), 'uk');
    rememberMarket('in'); // returning to India
    assert.equal(readIntendedMarket(), 'in');
    const first = readAttribution();
    assert.deepEqual([first.landing_page, first.channel, first.utm_source], ['/', 'google-ads', 'google'], 'first-touch acquisition is never rewritten');
    store.set('rs-market', 'evil');
    assert.equal(readIntendedMarket(), '', 'tampered storage is ignored');
  } finally {
    delete g.sessionStorage; delete g.window; delete g.document;
  }
});

test('one market rule: explicit pick, country offer, last market shown, landing page, never a default', () => {
  assert.equal(resolveMarket({ explicit: 'uk', page: '/us', source: '/ae', intended: 'ca', landing: '/sg' }), 'uk', 'a pick on this form wins');
  assert.equal(resolveMarket({ page: '/us', source: '/ae', intended: 'ca', landing: '/sg' }), 'us', 'the country page being viewed');
  assert.equal(resolveMarket({ page: '/contact', source: '/ae', intended: 'uk', landing: '/us' }), 'ae', 'a fresh country offer beats an older pick');
  assert.equal(resolveMarket({ page: '/', source: '', intended: 'uk', landing: '/us' }), 'uk', 'neutral pages use the last market shown');
  assert.equal(resolveMarket({ page: '/contact', source: '/service/meta-ads', intended: 'us', landing: '/' }), 'us', '/ -> /us -> service -> contact');
  assert.equal(resolveMarket({ page: '/contact', landing: '/sg' }), 'sg', 'else the first landing page');
  assert.equal(resolveMarket({ page: '/contact', source: '/blog/x', landing: '/' }), '', 'unknown stays unknown, not India');
  assert.equal(resolveMarket({ explicit: 'zz', source: '//evil.example/us', intended: 'evil', landing: '/US?x=1' }), '', 'invalid input is ignored');
});

test('reproduced journeys: a UK pick reaches the homepage form; a new UAE offer is not overridden; blocked storage', () => {
  const store = new Map<string, string>();
  const g = globalThis as Record<string, unknown>;
  g.sessionStorage = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => store.set(k, v) };
  g.window = { location: { href: 'https://www.reddystack.com/us' } };
  g.document = { referrer: '' };
  try {
    captureLanding(); // the visit starts on /us
    rememberMarket('us');
    assert.equal(intendedMarketFor('/contact', '/us'), 'us', 'contact from the US offer opens on US');
    rememberMarket('uk'); // the visitor picks UK on the form
    assert.equal(intendedMarketFor('/'), 'uk', 'the homepage form sends UK, not the US landing market');
    assert.equal(readAttribution().landing_page, '/us', 'the first landing page stays /us');
    assert.equal(intendedMarketFor('/contact', '/ae'), 'ae', 'a fresh UAE offer opens on AED');
    assert.equal(intendedMarketFor('/contact', ''), 'uk', 'a direct contact visit keeps the last pick');
    rememberMarket('in');
    assert.equal(intendedMarketFor('/'), 'in', 'switching to India is an explicit choice');
    g.sessionStorage = { getItem: () => { throw new Error('blocked'); }, setItem: () => { throw new Error('blocked'); } };
    rememberMarket('uk'); // must not throw
    g.window = { location: { href: 'https://www.reddystack.com/contact' } };
    assert.equal(intendedMarketFor('/contact', '/ae'), 'ae', 'blocked storage: the country source still works');
    assert.equal(intendedMarketFor('/contact', ''), '', 'blocked storage: unknown, not India');
  } finally {
    delete g.sessionStorage; delete g.window; delete g.document;
  }
});
