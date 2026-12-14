import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { pathToFileURL } from 'node:url';

// Load the real page record: map the @/ alias to src and stub image imports.
const src = pathToFileURL(`${process.cwd()}/src/`).href;
registerHooks({
  resolve: (spec, ctx, next) => (/\.(jpe?g|png|webp)$/.test(spec) ? { url: 'stub:image', shortCircuit: true } : next(spec.startsWith('@/') ? src + spec.slice(2) : spec, ctx)),
  load: (url, ctx, next) => (url === 'stub:image' ? { format: 'module', source: 'export default {}', shortCircuit: true } : next(url, ctx)),
});
import type { Service } from '../types/database.ts';
import { budgetPage, validInrPrices } from './budgetPage.ts';
import { fillPriceText } from './priceText.ts';

const realPage = import('../data/intentLandingPages/websiteBudgets.ts').then(({ websiteBudgets }) => websiteBudgets.find((p) => p.slug === 'website-development-under-10000')!);
type Row = Pick<Service, 'slug' | 'base_price' | 'currency' | 'is_active'>;
const row = (base_price: number, extra: Partial<Row> = {}): Row[] => [
  { slug: 'landing-page-basic', base_price, currency: 'INR', is_active: true, ...extra },
  { slug: 'website', base_price: 19999, currency: 'INR', is_active: true },
  { slug: 'seo', base_price: 9999, currency: 'INR', is_active: true },
];
const render = async (services: Row[] | null) => {
  const prices = validInrPrices(services);
  const page = fillPriceText(budgetPage(await realPage, services), prices);
  return { page, cards: prices.filter(p => page.priceSlugs?.includes(p.slug)) };
};

test('below budget shows the real offer', async () => {
  const { page } = await render(row(5999));
  assert.match(page.intro, /landing page package at ₹5,999/);
  assert.match(page.metaDescription, /₹5,999/);
  assert.equal(page.contactService, 'landing-page-basic');
});

for (const price of [10000, 12000]) {
  test('budget guidance with confirmed price ' + price, async () => {
    const { page, cards } = await render(row(price));
    assert.match(page.intro, /at least/);
    assert.equal(cards[0].base_price, price);
    assert.equal(page.contactService, cards[0].slug);
    assert.doesNotMatch(JSON.stringify(page), /₹5,999|\{price:|Yes, if one page/);
  });
}

for (const [name, services, expected] of [
  ['inactive', row(5999, { is_active: false }), /not currently listed/],
  ['missing package', row(5999).slice(1), /not currently listed/],
  ['empty list', [], /not currently listed/],
  ['unavailable', null, /cannot confirm/],
  ['wrong currency', row(99, { currency: 'USD' }), /cannot confirm/],
  ['negative price', row(-1), /cannot confirm/],
  ['zero price', row(0), /cannot confirm/],
  ['invalid price', row(NaN), /cannot confirm/],
] as [string, Row[] | null, RegExp][]) {
  test(name + ' opens a general enquiry without claiming a price', async () => {
    const { page, cards } = await render(services);
    for (const field of [page.metaDescription, page.intro, page.pricingText, page.faqItems[0].answer]) {
      assert.match(field, expected);
    }
    assert.doesNotMatch(JSON.stringify(page), /prices are shown|below Rs.*at the moment|our listed price|\{price:|at least Rs/);
    assert.equal(page.contactService, null);
    assert.deepEqual(cards.map(p => p.slug), services?.length ? ['website'] : []);
    assert.equal(page.path, '/website-development-under-10000');
  });
}
