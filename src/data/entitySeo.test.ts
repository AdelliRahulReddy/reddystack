// Phase 4 regression tests: one entity (founder, organization, phone), hub currency, hreflang pairs,
// titles and sitemap rules. Pure data and source checks; nothing here needs a server or the database.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

import { hubBudgetOptions } from './contactOptions.ts';
import { hubCopy, hubCurrency, hubPrices } from '../content/countryHubs.ts';
import { hreflangProblems } from '../lib/hreflang.ts';
import { DEFAULT_SETTINGS } from '../lib/settingsDefaults.ts';
import { marketPlan, publishedHubs } from './MarketConfig.ts';
import { hubLanguageAlternates, hubServiceSchema, hubWebPageSchema } from './MarketSeo.ts';
import { aboutPageSchema, buildBlogPostingSchema, buildBreadcrumbSchema, contactPageSchema, founderPerson, organizationSchema, schemaIds, websiteSchema } from './siteConfig.ts';
import { buildCanonicalUrl, pageSeo, siteConfig } from './siteMetadata.ts';

const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8');
const digits = (value: string) => value.replace(/\D/g, '');
const hubCodes = ['ae', 'us', 'uk', 'ca', 'sg'];

test('the founder is one entity with one name everywhere it appears', () => {
  assert.equal(founderPerson.name, 'Rahul Reddy Adelli');
  assert.equal(founderPerson['@id'], schemaIds.founder);
  assert.deepEqual(organizationSchema.founder, founderPerson);
  assert.equal(aboutPageSchema.mainEntity['@id'], schemaIds.founder);
  assert.equal(aboutPageSchema.mainEntity.name, founderPerson.name);
  const post = buildBlogPostingSchema({
    title: 't', metaDescription: 'd', path: '/blog/x', publishedAt: '2026-01-01', categoryLabel: 'c', tags: [], heroImage: '/a.png',
    author: { name: 'Rahul Reddy', role: 'Writer', bio: 'b' },
  });
  assert.equal(post.author['@id'], schemaIds.founder);
  assert.equal(post.author.name, 'Rahul Reddy Adelli', 'a post cannot rename the founder');
  assert.equal(post.publisher['@id'], schemaIds.organization);
  assert.equal(websiteSchema.publisher['@id'], schemaIds.organization);
});

test('every schema id lives on the canonical host and the org and website ids are stable', () => {
  assert.equal(schemaIds.organization, 'https://www.reddystack.com/#organization');
  assert.equal(schemaIds.website, 'https://www.reddystack.com/#website');
  for (const id of Object.values(schemaIds)) assert.ok(id.startsWith(`${siteConfig.siteUrl}/`), id);
  assert.equal(organizationSchema['@id'], schemaIds.organization);
  assert.equal(organizationSchema.name, 'ReddyStack');
  assert.equal(organizationSchema.url, siteConfig.siteUrl);
});

test('schema claims only what the site can show: verified profiles, a locality-only address, no ratings', () => {
  const text = JSON.stringify([organizationSchema, founderPerson, aboutPageSchema, contactPageSchema]);
  const sameAs = [...(organizationSchema.sameAs ?? []), ...(('sameAs' in founderPerson && founderPerson.sameAs) || [])];
  for (const url of sameAs) assert.ok([...siteConfig.verifiedProfiles.organization, ...siteConfig.verifiedProfiles.founder].includes(url), `${url} is not verified`);
  for (const unverified of [siteConfig.socialLinks.x, siteConfig.socialLinks.telegram, siteConfig.socialLinks.linkedin, siteConfig.socialLinks.github]) {
    assert.ok(!text.includes(unverified), `${unverified} needs the founder's confirmation before it goes in schema`);
  }
  for (const search of [siteConfig.socialLinks.google, siteConfig.socialLinks.youtube]) assert.ok(!text.includes(search), 'a search URL is not a profile');
  assert.deepEqual(Object.keys(organizationSchema.address).sort(), ['@type', 'addressCountry', 'addressLocality']);
  assert.doesNotMatch(text, /AggregateRating|"Review"|streetAddress|postalCode|LocalBusiness/);
  assert.doesNotMatch(JSON.stringify(hubCodes.map((c) => hubServiceSchema(c))), /AggregateRating|"Review"|streetAddress/);
});

test('one phone number everywhere: display, link, schema, settings default and every +91 number in the source', () => {
  assert.equal(digits(siteConfig.phoneDisplay), '917032784208');
  assert.equal(digits(siteConfig.phoneHref), digits(siteConfig.phoneDisplay));
  assert.equal(DEFAULT_SETTINGS.whatsapp_number, digits(siteConfig.phoneDisplay));
  assert.equal(organizationSchema.telephone, siteConfig.phoneHref);
  assert.equal(contactPageSchema.mainEntity.telephone, siteConfig.phoneHref);
  assert.match(siteConfig.socialLinks.whatsapp, new RegExp(`${digits(siteConfig.phoneDisplay)}$`));
  for (const file of ['../components/views/AboutView.tsx', '../components/views/ContactView.tsx', '../components/views/FounderView.tsx', '../content/countryHubs.ts', './seo-pages.json', './TrustPagesData.ts', '../app/llms.txt/route.ts']) {
    for (const number of read(file).match(/\+91[\s-]?\d{5}[\s-]?\d{5}/g) ?? []) assert.equal(digits(number), '917032784208', `${file}: ${number}`);
  }
});

test('each hub shows prices in its own currency, and the schema and the contact budgets agree', () => {
  const symbol: Record<string, string> = { AED: 'AED ', USD: '$', GBP: '£', CAD: 'C$', SGD: 'S$' };
  for (const code of hubCodes) {
    const currency = hubCurrency[code];
    assert.ok(symbol[currency], `${code}: known currency ${currency}`);
    for (const [key, price] of Object.entries(hubPrices[code])) assert.ok(price.startsWith(symbol[currency]), `${code} ${key}: ${price} is not ${currency}`);
    const offers = hubServiceSchema(code).offers;
    assert.equal(offers.length, 4);
    for (const offer of offers) {
      assert.equal(offer.priceCurrency, currency);
      assert.ok(offer.price > 0 && Number.isFinite(offer.price));
    }
    assert.deepEqual(offers.map((o) => o.price), ['landing', 'website', 'seo', 'ads'].map((k) => Number(hubPrices[code][k as 'landing'].replace(/[^\d.]/g, ''))));
    assert.deepEqual(offers.map((o) => 'priceSpecification' in o), [false, false, true, true], `${code}: only SEO and ads are monthly`);
    for (const option of hubBudgetOptions[code]) assert.ok(option.title.includes(symbol[currency].trim()) || option.title.includes('$') && code === 'us', `${code}: budget ${option.title}`);
    // The description quotes this hub's own prices, never another market's.
    for (const other of hubCodes.filter((c) => c !== code && hubPrices[c].website !== hubPrices[code].website)) {
      assert.ok(!hubCopy[code].description.includes(hubPrices[other].website), `${code} description quotes ${other}`);
    }
    assert.ok(hubCopy[code].description.includes(hubPrices[code].landing) && hubCopy[code].description.includes(hubPrices[code].website), `${code}: description shows its prices`);
  }
});

test('hub schema nodes link up: page, service, breadcrumb and FAQ share one canonical url', () => {
  for (const code of hubCodes) {
    const url = buildCanonicalUrl(`/${code}`);
    const page = hubWebPageSchema(code);
    const service = hubServiceSchema(code);
    const crumbs = buildBreadcrumbSchema([{ name: 'Home', path: '/' }, { name: code, path: `/${code}` }]);
    assert.equal(page['@id'], `${url}#webpage`);
    assert.equal(page.mainEntity['@id'], service['@id']);
    assert.equal(page.breadcrumb['@id'], crumbs['@id']);
    assert.equal(service.provider['@id'], schemaIds.organization);
    assert.equal(page.isPartOf['@id'], schemaIds.website);
    assert.equal(page.inLanguage, marketPlan.find((m) => m.code === code)!.hreflang);
    assert.equal(new Set([page['@id'], service['@id'], crumbs['@id']]).size, 3, 'distinct ids on one page');
  }
});

test('hreflang: all six hubs and "/" return tags for each other, with valid codes and a self entry', () => {
  const pages: Record<string, Record<string, string>> = { [buildCanonicalUrl('/')]: hubLanguageAlternates };
  for (const hub of publishedHubs()) pages[buildCanonicalUrl(`/${hub.code}`)] = hubLanguageAlternates;
  assert.deepEqual(hreflangProblems(pages), []);
  assert.deepEqual(Object.keys(hubLanguageAlternates).sort(), ['en-AE', 'en-CA', 'en-GB', 'en-IN', 'en-SG', 'en-US', 'x-default']);
});

test('titles and descriptions are unique across the pages this file owns, with the brand and sane lengths', () => {
  const entries = [
    ...Object.entries(pageSeo).map(([key, page]) => [key, page.title, page.description] as const),
    ...hubCodes.map((code) => [`hub ${code}`, hubCopy[code].title, hubCopy[code].description] as const),
  ];
  for (const [kind, index] of [['title', 1], ['description', 2]] as const) {
    const seen = new Map<string, string>();
    for (const entry of entries) {
      const value = entry[index] as string;
      assert.ok(!seen.has(value) || ['blogSidebar', 'blogDetail'].some((k) => k === entry[0] || k === seen.get(value)), `${kind} of ${entry[0]} repeats ${seen.get(value)}`);
      seen.set(value, entry[0]);
    }
  }
  for (const code of hubCodes) {
    assert.match(hubCopy[code].title, /ReddyStack/);
    assert.ok(hubCopy[code].title.length <= 66, `${code} title is ${hubCopy[code].title.length} characters`);
    assert.ok(hubCopy[code].description.length <= 165, `${code} description is ${hubCopy[code].description.length} characters`);
  }
  assert.doesNotMatch(entries.map((e) => e[1] + e[2]).join(' '), /\bAI\b/);
});

test('hub FAQs: payment and time zone are answered, no provider is invented and no other market leaks in', () => {
  for (const code of hubCodes) {
    const faqs = hubCopy[code].faqs;
    const payment = faqs.find((f) => /payment and time zones/.test(f.question));
    assert.ok(payment, `${code}: payment and time zone FAQ`);
    assert.match(payment.answer, /advance/);
    assert.match(payment.answer, /does not take payments/);
    assert.match(payment.answer, /ahead|behind/, `${code}: states the time difference`);
    assert.ok(faqs.some((f) => /Do you have clients in/.test(f.question) && /does not show a case study/.test(f.answer)), `${code}: honest proof answer`);
    assert.doesNotMatch(JSON.stringify(faqs), /\bAI\b|Stripe|PayPal|Wise|Razorpay|UPI|guarantee/i, code);
    assert.equal(new Set(faqs.map((f) => f.question)).size, faqs.length, `${code}: no repeated question`);
    for (const other of hubCodes.filter((c) => c !== code && hubPrices[c].website !== hubPrices[code].website)) {
      assert.ok(!JSON.stringify(faqs).includes(hubPrices[other].website), `${code} FAQs quote ${other}`);
    }
  }
  // 2026-12-15 arithmetic: India is UTC+5:30 all year.
  assert.match(hubCopy.uk.faqs.map((f) => f.answer).join(' '), /5 hours 30 minutes ahead of the UK in winter and 4 hours 30 minutes/);
  assert.match(hubCopy.sg.faqs.map((f) => f.answer).join(' '), /2 hours 30 minutes ahead of India/);
  assert.match(hubCopy.ae.faqs.map((f) => f.answer).join(' '), /90 minutes behind India/);
});

test('retired and redirected routes stay out of the sitemap, and no redirect points at another redirect', () => {
  const sitemap = read('../app/sitemap.ts');
  const config = read('../../next.config.mjs');
  for (const path of ['/au', '/nz', '/ie']) {
    assert.ok(!marketPlan.some((m) => m.code === path.slice(1)), `${path} is retired`);
    assert.ok(!sitemap.includes(`"${path}"`), `${path} must not be in the sitemap`);
  }
  const sources = new Set<string>();
  const destinations: string[] = [];
  for (const [, source] of config.matchAll(/source:\s*['"]([^'"]+)['"]/g)) sources.add(source);
  for (const [, destination] of config.matchAll(/destination:\s*['"]([^'"]+)['"]/g)) destinations.push(destination);
  for (const [, source, destination] of config.matchAll(/\["(\/[^"]+)","(\/[^"]+)"\]/g)) { sources.add(source); destinations.push(destination); }
  for (const [, source] of config.matchAll(/source:\s*['"]([^'"]+)['"],\s*has:/g)) sources.delete(source); // host and query redirects leave the plain path alone
  assert.ok(sources.size > 15 && destinations.length > 15, 'redirect list was found');
  for (const destination of destinations) assert.ok(!sources.has(destination), `redirect chain: ${destination} is itself redirected`);
  const pages: { path: string }[] = JSON.parse(read('./seo-pages.json'));
  for (const page of pages) assert.ok(!sources.has(page.path), `${page.path} is a live content page but also a redirect source`);
  for (const hub of publishedHubs()) assert.ok(!sources.has(`/${hub.code}`), `/${hub.code} is redirected`);
});

test('the founder profile describes the four-service offer, not the retired six-package one', () => {
  const pages: { path: string; intro: string; sections: unknown[]; updatedAt: string }[] = JSON.parse(read('./seo-pages.json'));
  const founder = pages.find((p) => p.path === '/about/rahul-reddy-adelli')!;
  const text = JSON.stringify(founder);
  assert.doesNotMatch(text, /Diagnose, Build, Prove|six unrelated|\bAI\b/);
  assert.match(text, /written quote/);
  assert.match(text, /client work/i);
  assert.ok(founder.updatedAt >= '2026-12-15', 'the sitemap date follows the rewrite');
});
