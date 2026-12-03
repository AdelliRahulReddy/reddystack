import { test } from 'node:test';
import assert from 'node:assert/strict';

import { buildAlternates, hreflangProblems, isValidHreflang } from './hreflang.ts';

const SITE = 'https://www.reddystack.com';
const toUrl = (path: string) => (path === '/' ? `${SITE}/` : `${SITE}${path}`);

test('accepts language-REGION codes and rejects common mistakes', () => {
  for (const ok of ['en', 'en-GB', 'en-AE', 'en-IN', 'x-default']) assert.ok(isValidHreflang(ok), ok);
  for (const bad of ['en-UK', 'en-uk', 'eng', 'EN-GB', 'AE', 'en-EU', 'en_GB', '']) assert.ok(!isValidHreflang(bad), bad);
});

test('builds one group and refuses duplicate codes, duplicate URLs and bad codes', () => {
  assert.deepEqual(buildAlternates([{ hreflang: 'en-AE', path: '/ae' }, { hreflang: 'en-IN', path: '/in' }], '/', toUrl), {
    'en-AE': `${SITE}/ae`,
    'en-IN': `${SITE}/in`,
    'x-default': `${SITE}/`,
  });
  assert.throws(() => buildAlternates([{ hreflang: 'en-AE', path: '/ae' }, { hreflang: 'en-AE', path: '/uae' }], null, toUrl));
  assert.throws(() => buildAlternates([{ hreflang: 'en-AE', path: '/ae' }, { hreflang: 'en-SG', path: '/ae' }], null, toUrl));
  assert.throws(() => buildAlternates([{ hreflang: 'en-UK', path: '/uk' }], null, toUrl));
});

test('the live group: "/" with the published hubs', () => {
  const hubs = buildAlternates(['in', 'ae', 'uk', 'sg'].map((c) => ({ hreflang: { in: 'en-IN', ae: 'en-AE', uk: 'en-GB', sg: 'en-SG' }[c]!, path: `/${c}` })), '/', toUrl);
  const pages = { [`${SITE}/`]: hubs, ...Object.fromEntries(['in', 'ae', 'uk', 'sg'].map((c) => [toUrl(`/${c}`), hubs])) };
  assert.deepEqual(hreflangProblems(pages), [], 'x-default counts as the self entry on "/"');
});

test('finds missing return tags and missing self entries', () => {
  const group = buildAlternates([{ hreflang: 'en-AE', path: '/ae' }, { hreflang: 'en-IN', path: '/in' }], '/', toUrl);
  assert.deepEqual(hreflangProblems({ [`${SITE}/ae`]: group, [`${SITE}/in`]: group }), []);

  const problems = hreflangProblems({
    [`${SITE}/ae`]: group,
    [`${SITE}/in`]: { 'en-IN': `${SITE}/in` },
    [`${SITE}/uk`]: { 'en-AE': `${SITE}/ae` },
  });
  assert.ok(problems.some((p) => p.includes('/ae') && p.includes('no return tag')));
  assert.ok(problems.some((p) => p.includes('/uk') && p.includes('no self-referencing entry')));
});
