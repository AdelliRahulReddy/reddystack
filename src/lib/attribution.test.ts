import { test } from 'node:test';
import assert from 'node:assert/strict';

import { deriveChannel, enquiryMarket, marketFromPath, sanitizeAttribution } from './attribution.ts';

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
