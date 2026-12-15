import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

// Source-text checks: the data files import images through the "@/" alias, which plain node cannot resolve.
const root = new URL('../', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const read = (rel: string) => readFileSync(join(root, rel), 'utf8');
const listTs = (dir: string) => readdirSync(join(root, dir)).filter((f) => f.endsWith('.ts')).map((f) => `${dir}/${f}`);

const intentFiles = listTs('data/intentLandingPages');
const serviceFiles = listTs('data/serviceDetailData');
const postFiles = [...listTs('data/blogPosts'), 'data/BlogPostsData.ts'];
const views = ['ArticleView', 'BlogPostView', 'BlogIndexView', 'ServiceDetailView', 'ServicesIndexView', 'ServicesPricingView', 'PricingView', 'CalculatorView', 'ProcessView']
  .map((v) => `components/views/${v}.tsx`);
const seoText = read('data/seo-pages.json');
type Guide = { path: string; title: string; description: string; cta?: { service?: string }; sections: { body?: string[]; links?: { path: string }[] }[] };
const guides = JSON.parse(seoText) as Guide[];

const strings = (src: string, key: string) => [...src.matchAll(new RegExp(`${key}:\\s*(?:\\n\\s*)?(["'])((?:(?!\\1)[^\\\\]|\\\\.)*)\\1`, 'g'))].map((m) => m[2]);
const SLUGS = ['landing-page-basic', 'website', 'seo', 'meta-ads'];

test('every title and description on the India pricing and service routes is unique', () => {
  const rows: [string, string, string][] = [];
  for (const f of intentFiles) {
    const src = read(f);
    for (const t of strings(src, 'metaTitle')) rows.push([f, 'title', t]);
    for (const d of strings(src, 'metaDescription')) rows.push([f, 'description', d]);
  }
  for (const f of serviceFiles) {
    const src = read(f);
    for (const t of strings(src, '"metaTitle"')) rows.push([f, 'title', t]);
    for (const d of strings(src, '"metaDescription"')) rows.push([f, 'description', d]);
  }
  const site = read('data/siteMetadata.ts');
  for (const t of strings(site, 'title')) rows.push(['siteMetadata', 'title', t]);
  for (const d of strings(site, 'description')) rows.push(['siteMetadata', 'description', d]);
  for (const g of guides) { rows.push([g.path, 'title', `${g.title} | ReddyStack`]); rows.push([g.path, 'description', g.description]); }
  assert.ok(rows.length > 100, 'the extraction found the titles');
  for (const kind of ['title', 'description']) {
    const seen = new Map<string, string>();
    for (const [where, , text] of rows.filter((r) => r[1] === kind)) {
      const key = text.toLowerCase().replace(/\s+/g, ' ').trim();
      // The same page may be read twice (a template and its budget variant); only different pages must differ.
      assert.ok(!seen.has(key) || seen.get(key) === where, `${kind} used on ${seen.get(key)} and ${where}: ${text}`);
      seen.set(key, where);
    }
  }
});

test('no package price is written into page code or data: prices come from the price list', () => {
  // The Rs. 10,000 budget threshold is the page topic, not a price.
  const figure = /(?:₹|\bRs\.?|\bINR)\s?(\d(?:[\d,]*\d)?)/g;
  for (const f of [...intentFiles, ...serviceFiles, ...postFiles, ...views]) {
    for (const [, n] of read(f).matchAll(figure)) assert.equal(n, '10,000', `${f}: hard-coded rupee figure ${n}`);
  }
  for (const path of ['landing-page-cost-india', 'local-seo-cost-india']) {
    const g = guides.find((x) => x.path.endsWith(path))!;
    assert.doesNotMatch(JSON.stringify(g), /(?:₹|Rs\.?)\s?\d/, `${path} states a price instead of a {price:} token`);
  }
});

test('delivery times come from the price list, never as numbers in the copy', () => {
  const landing = JSON.stringify(guides.find((g) => g.path.endsWith('landing-page-cost-india')));
  assert.doesNotMatch(landing, /\d+\s?(?:to|-)\s?\d+ days/);
  assert.match(landing, /\{delivery:landing-page-basic\}/);
  for (const f of intentFiles) {
    const src = read(f);
    for (const [, slug] of src.matchAll(/\{delivery:([\w-]+)\}/g)) assert.ok(SLUGS.includes(slug), `${f}: ${slug}`);
    // A missing delivery time drops its sentence, so an FAQ answer must keep at least one sentence without a token.
    for (const answer of strings(src, 'answer')) {
      if (!answer.includes('{delivery:')) continue;
      assert.ok(answer.split(/(?<=[.!?])\s+/).some((s) => !s.includes('{delivery:')), `empty answer if delivery is missing: ${answer}`);
    }
  }
});

test('the public copy on these routes never says AI', () => {
  for (const f of [...intentFiles, ...serviceFiles, ...postFiles, ...views, 'components/seo/seoContent.ts', 'components/seo/SeoContentPage.tsx', 'components/intent-pages/CostCompare.tsx']) {
    assert.doesNotMatch(read(f), /\bAI\b/i, f);
  }
  const text = guides.flatMap((g) => [g.title, g.description, ...g.sections.flatMap((s) => s.body ?? [])]).join('\n');
  assert.doesNotMatch(text, /\bAI\b/i);
});

function appRoutes(dir: string, prefix = ''): string[] {
  const out: string[] = [];
  for (const name of readdirSync(join(root, dir))) {
    if (!statSync(join(root, dir, name)).isDirectory()) continue;
    const segment = /^\(.*\)$/.test(name) ? '' : `/${name}`;
    if (!name.startsWith('[') && existsSync(join(root, dir, name, 'page.tsx'))) out.push(prefix + segment);
    if (!name.startsWith('[')) out.push(...appRoutes(`${dir}/${name}`, prefix + segment));
  }
  return out;
}

test('commercial links on these pages resolve to existing routes, with real package slugs', () => {
  const known = new Set<string>(['/', ...appRoutes('app')]);
  for (const g of guides) known.add(g.path);
  for (const f of [...intentFiles, ...serviceFiles, ...postFiles, 'data/portfolioProjects/utilityProjects.ts', 'data/portfolioProjects/webProjects.ts']) {
    for (const m of read(f).matchAll(/(?:^|[\s{,])"?path"?:\s*["'](\/[^"'?#]*)["']/g)) known.add(m[1]);
  }
  assert.ok(known.has('/website-development') && known.has('/in') && known.has('/service/meta-ads'), 'the route set was built');

  const links: [string, string][] = [];
  for (const f of [...intentFiles, ...serviceFiles, ...postFiles]) for (const m of read(f).matchAll(/path:\s*["'](\/[^"']*)["']/g)) links.push([f, m[1]]);
  for (const g of guides) for (const s of g.sections) for (const l of s.links ?? []) if (l.path.startsWith('/')) links.push([g.path, l.path]);
  for (const f of views) for (const m of read(f).matchAll(/(?:href|path)[=:]\s*\{?['"](\/[^'"]*)['"]/g)) links.push([f, m[1]]);

  for (const [from, link] of links) {
    const [path, query] = link.split('?');
    assert.ok(known.has(path.replace(/#.*/, '')), `${from} links to a missing route: ${link}`);
    const pick = new URLSearchParams(query ?? '').get('pick');
    if (pick) assert.ok(SLUGS.includes(pick), `${from}: unknown calculator package ${pick}`);
  }
  for (const g of guides.filter((x) => x.cta?.service)) assert.ok([...SLUGS, 'seo-websites'].includes(g.cta!.service!), `${g.path}: ${g.cta!.service}`);
});

test('the cost guide compares one page with five, splits the work and keeps its renewal and Meta rows', () => {
  const src = read('data/intentLandingPages/websitePlanning.ts');
  const cost = src.slice(src.indexOf('slug: "how-much-does-a-website-cost-in-india"'), src.indexOf('slug: "website-redesign-services"'));
  for (const needle of ['compare: {', 'roles: {', '{price:landing-page-basic}', '{price:website}', '{delivery:website}', '{price:meta-ads}', 'From the second year', 'custom quote']) {
    assert.ok(cost.includes(needle), `cost guide is missing ${needle}`);
  }
  assert.match(cost, /website price in India/i);
});
