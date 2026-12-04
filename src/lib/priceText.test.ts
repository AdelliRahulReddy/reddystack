import { test } from 'node:test';
import assert from 'node:assert/strict';

import { fillPriceText } from './priceText.ts';

const services = [
  { slug: 'seo', base_price: 9999, currency: 'INR' as const },
  { slug: 'website', base_price: 19999, currency: 'INR' as const },
];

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
