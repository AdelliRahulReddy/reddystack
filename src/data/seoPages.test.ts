import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { fillPriceText } from '../lib/priceText.ts';

type Page = { path: string; title: string; description: string; intro?: string; sections: unknown[]; cta?: { service?: string; label?: string } };
const pages = JSON.parse(readFileSync(new URL('./seo-pages.json', import.meta.url), 'utf8')) as Page[];
const byPath = (p: string) => pages.find((x) => x.path === p)!;
const SLUGS = ['landing-page-basic', 'website', 'seo', 'meta-ads'];
const prices = SLUGS.map((slug, i) => ({ slug, base_price: 1000 * (i + 1), currency: 'INR' as const }));

test('metadata never carries a price token and tokens only name price-list slugs', () => {
  for (const p of pages) {
    assert.doesNotMatch(p.title + p.description, /\{price:/, p.path);
    for (const [, slug] of JSON.stringify(p).matchAll(/\{price:([\w-]+)\}/g)) assert.ok(SLUGS.includes(slug), `${p.path}: ${slug}`);
  }
});

test('the two India cost guides show live prices and preselect their package', () => {
  const landing = byPath('/blog/website-development/landing-page-cost-india');
  const local = byPath('/blog/seo-local-seo/local-seo-cost-india');
  assert.deepEqual([landing.cta?.service, landing.cta?.label], ['landing-page-basic', 'Get a landing page quote']);
  assert.deepEqual([local.cta?.service, local.cta?.label], ['seo', 'Request my local SEO plan']);
  const filledLanding = JSON.stringify(fillPriceText(landing, prices));
  assert.match(filledLanding, /₹1,000/);
  assert.match(filledLanding, /₹2,000/);
  assert.match(JSON.stringify(fillPriceText(local, prices)), /₹3,000 a month/);
  assert.doesNotMatch(JSON.stringify(local), /fixed ReddyStack package/);
});
