import { test } from 'node:test';
import assert from 'node:assert/strict';

import { fillPriceText, pricedComparison, pricedRows } from './priceText.ts';

const services = [
  { slug: 'seo', base_price: 9999, currency: 'INR' as const },
  { slug: 'website', base_price: 19999, currency: 'INR' as const },
];

test('the comparison needs two active INR fees, independent of first-year extras', () => {
  const comparison = { rows: [{ a: '{price:landing-page-basic}', b: '{price:website}' }] };
  const landing = { slug: 'landing-page-basic', base_price: 5999, currency: 'INR' as const };
  assert.equal(pricedComparison(comparison, null), undefined);
  assert.equal(pricedComparison(comparison, services), undefined);
  assert.equal(pricedComparison(comparison, [landing]), undefined);
  for (const invalid of [{ base_price: 0 }, { base_price: -1 }, { base_price: NaN }, { is_active: 0 }, { currency: 'USD' as const }]) {
    assert.equal(pricedComparison(comparison, [...services, { ...landing, ...invalid }]), undefined);
  }
  const valid = [...services, landing];
  assert.deepEqual(fillPriceText(pricedComparison(comparison, valid), valid)?.rows, [{ a: '₹5,999', b: '₹19,999' }]);
});

test('price placeholders become live prices, deep inside plain data', () => {
  const image = { src: '/x-{price:seo}.jpg', width: 1 };
  const out = fillPriceText({ title: 'SEO {price:seo} a month', faq: [{ answer: '{price:website} once' }], image }, services);
  assert.equal(out.title, 'SEO ₹9,999 a month');
  assert.equal(out.faq[0].answer, '₹19,999 once');
  assert.equal(out.image, image, 'imported assets are left alone');
});

test('a missing price or database never leaks a placeholder', () => {
  assert.equal(fillPriceText('From {price:gone}', services), 'From our listed price');
  assert.equal(fillPriceText('From {price:seo}', null), 'From our listed price');
});

test('first-year cost rows show only prices that exist and make sense', () => {
  const rows = [
    { label: 'Landing page', text: '{price:landing-page-basic} once' },
    { label: 'Website', text: '{price:website} once' },
    { label: 'SEO', text: '{price:seo} a month' },
    { label: 'Renewals', text: 'Domain and hosting renewals' },
  ];
  const all = [
    { slug: 'landing-page-basic', base_price: 5999, currency: 'INR' as const },
    { slug: 'website', base_price: 19999, currency: 'INR' as const },
    { slug: 'seo', base_price: 9999, currency: 'INR' as const },
  ];
  const labels = (list: typeof all | null) => pricedRows(rows, list).map((r) => r.label);
  const without = (slug: string) => all.filter((s) => s.slug !== slug);
  const priced = (slug: string, base_price: number) => all.map((s) => (s.slug === slug ? { ...s, base_price } : s));

  assert.deepEqual(labels(all), ['Landing page', 'Website', 'SEO', 'Renewals']);
  assert.deepEqual(labels(without('landing-page-basic')), ['Website', 'SEO', 'Renewals']);
  assert.deepEqual(labels(without('website')), ['Landing page', 'SEO', 'Renewals']);
  assert.deepEqual(labels(without('seo')), ['Landing page', 'Website', 'Renewals']);
  assert.deepEqual(pricedRows(rows, all.map((s) => (s.slug === 'seo' ? { ...s, is_active: 0 } : s))).map((r) => r.label), ['Landing page', 'Website', 'Renewals']);
  for (const bad of [0, -1, Number.NaN]) assert.deepEqual(labels(priced('website', bad)), ['Landing page', 'SEO', 'Renewals'], `price ${bad}`);
  assert.deepEqual(labels(null), [], 'no database: no table, not a lone renewals row');
  assert.deepEqual(labels([]), []);
  const filled = fillPriceText(pricedRows(rows, without('website')), without('website'));
  assert.doesNotMatch(JSON.stringify(filled), /our listed price|\{price:/);
});

test('delivery times come from the service record and are never invented', () => {
  const services = [
    { slug: 'landing-page-basic', base_price: 5999, currency: 'INR' as const, delivery_time: '5-7 days' },
    { slug: 'website', base_price: 19999, currency: 'INR' as const, delivery_time: '  ' },
  ];
  const text = 'A landing page is usually ready in {delivery:landing-page-basic}. A business website takes {delivery:website}. Dates are confirmed in your quote.';
  assert.equal(fillPriceText(text, services), 'A landing page is usually ready in 5-7 days. Dates are confirmed in your quote.', 'a blank timeline drops only its sentence');
  assert.equal(fillPriceText(text, null), 'Dates are confirmed in your quote.', 'no database: no timeline sentences');
  assert.equal(fillPriceText('Ready in {delivery:seo}', services), '', 'an unknown service leaves nothing');
  assert.deepEqual(fillPriceText({ q: 'How fast?', a: 'From {price:landing-page-basic}, ready in {delivery:landing-page-basic}.' }, services), { q: 'How fast?', a: 'From ₹5,999, ready in 5-7 days.' });
});
