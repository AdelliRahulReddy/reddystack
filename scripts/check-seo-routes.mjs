import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import {
  blocksIndexing, canonicalProblems, canonicalsOf, clickPaths, crawlableLinks, duplicateCodes,
  googlebotDirectives, hreflangPairs, parseRobotsTxt, robotsAllows,
} from '../src/lib/seoChecks.ts';
import { CUSTOM_INTENTS } from '../src/lib/customIntents.ts';

import { getMarketService, marketServiceParams, publishedHubs } from '../src/data/MarketConfig.ts';
import { hubCurrency, hubPrices } from '../src/content/countryHubs.ts';
import { marketPages } from '../src/content/marketPages.ts';

const servicePaths = publishedHubs().flatMap(({ code }) =>
  marketServiceParams(code).map(({ service }) => '/' + code + '/' + service));
const base = process.env.SEO_CHECK_BASE || 'http://localhost:3187';
const origin = 'https://www.reddystack.com';
const failures = [];
/** Collects a problem without stopping, so one run reports every failing URL. */
const check = (ok, message) => { if (!ok) failures.push(message); };
const socialRedirect = await fetch(`${base}/social-media-marketing`, { redirect: 'manual' });
assert.equal(socialRedirect.status, 308, 'Legacy social marketing URL must redirect permanently');
assert.equal(new URL(socialRedirect.headers.get('location'), base).pathname, '/service', 'Redirect to the relevant service overview');
const robotsResponse = await fetch(`${base}/robots.txt`, { redirect: 'manual' });
assert.equal(robotsResponse.status, 200, 'Robots must load');
const robots = await robotsResponse.text();
assert.ok(robots.split(/\r?\n/).includes(`Sitemap: ${origin}/sitemap.xml`), 'Robots must point to the canonical sitemap');
assert.doesNotMatch(robots, /^Disallow:\s*\/\s*$/im, 'Robots must allow public crawling');
const robotsRules = parseRobotsTxt(robots);
assert.deepEqual(robotsRules.sitemaps, [`${origin}/sitemap.xml`], 'Robots must advertise only the canonical sitemap');
// Intentional private exclusions stay blocked for every crawler group.
for (const agent of ['Googlebot', 'Bingbot', 'GPTBot']) {
  for (const path of ['/admin', '/admin/community', '/api/contact']) assert.ok(!robotsAllows(robotsRules, agent, path), `robots.txt must keep ${path} private from ${agent}`);
}
const sitemapResponse = await fetch(`${base}/sitemap.xml`);
assert.equal(sitemapResponse.status, 200, 'Sitemap must load');
const xml = await sitemapResponse.text();
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
assert.equal(new Set(urls).size, urls.length, 'Duplicate sitemap URLs');
for (const url of urls) {
  const { pathname, search } = new URL(url);
  for (const agent of ['Googlebot', 'Bingbot']) check(robotsAllows(robotsRules, agent, pathname + search), `${pathname + search}: robots.txt blocks ${agent}`);
}
for (const path of ['/blog/meta-ads', '/blog/meta-ads/facebook-ads-audit-checklist', '/about/rahul-reddy-adelli']) {
  const response = await fetch(`${base}${path}`, { redirect: 'manual' });
  assert.equal(response.status, 200, `${path} must resolve`);
  assert.ok(urls.includes(`${origin}${path}`), `${path} must be in the sitemap`);
}

const titles = new Map();
const descriptions = new Map();
const pages = JSON.parse(await readFile(new URL('../src/data/seo-pages.json', import.meta.url), 'utf8'));
const lastModifiedByUrl = new Map([...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((match) => [
  match[1].match(/<loc>([^<]+)<\/loc>/)?.[1],
  match[1].match(/<lastmod>([^<]+)<\/lastmod>/)?.[1]?.slice(0, 10),
]));
for (const path of ['/', '/pricing']) {
  assert.ok(lastModifiedByUrl.get(origin + path) >= '2026-12-13', path + ': stale sitemap date');
}
for (const page of pages) {
  assert.match(page.path, /^\/[a-z0-9]+(?:[/-][a-z0-9]+)*$/, `Clean slug: ${page.path}`);
  assert.ok(urls.includes(`${origin}${page.path}`), `Unlisted page: ${page.path}`);
  assert.equal(lastModifiedByUrl.get(`${origin}${page.path}`), page.updatedAt || page.publishedAt, `${page.path}: sitemap content date`);
  const ancestors = new Set([page.path]);
  let parent = page.parent;
  while (parent !== '/') {
    assert.ok(!ancestors.has(parent), `Parent cycle: ${page.path}`);
    ancestors.add(parent);
    assert.ok(urls.includes(`${origin}${parent}`), `Missing parent: ${parent}`);
    parent = pages.find((candidate) => candidate.path === parent)?.parent || '/';
  }
  for (const link of page.sections.flatMap((section) => section.links || [])) {
    // Preselection query strings (?pick=) are valid; the page itself must be published.
    if (link.path.startsWith('/')) assert.ok(urls.includes(`${origin}${link.path.split('?')[0]}`), `Unpublished link: ${page.path} -> ${link.path}`);
    else assert.match(link.path, /^https:\/\//, 'External references must use HTTPS');
  }
}
const h1s = new Map();
// Duplicate codes are checked before the pairs fold into a map (a map would hide them).
const tagsOf = (source, where, xml = false) => {
  const pairs = hreflangPairs(source, { xml });
  assert.deepEqual(duplicateCodes(pairs), [], `${where}: duplicate hreflang codes`);
  return Object.fromEntries(pairs);
};
const htmlTags = {}, sitemapTags = {};
const linkedFrom = new Set();
const linkGraph = new Map();
const linkOrigins = [origin, new URL(base).origin];
/** Buttons pressed inside the "What do you need?" fieldset only, so a pressed budget never counts. */
const pressedServices = (html) => {
  const start = html.indexOf('What do you need?');
  const fieldset = start < 0 ? '' : html.slice(start, html.indexOf('</fieldset>', start));
  return [...fieldset.matchAll(/<button\b[^>]*aria-pressed="true"[^>]*>([^<]*)</g)].map((m) => m[1]);
};
/** Every first-party contact link with ?service=, counted per anchor (the link graph dedupes per page). */
const serviceAnchors = [];
const CLINIC_WORDS = /clinics?|patient enquir|cosmetic dental|aesthetic clinic/i;
for (const url of urls) {
  assert.ok(url.startsWith(`${origin}/`), `Wrong sitemap origin: ${url}`);
  const path = new URL(url).pathname + new URL(url).search;
  const response = await fetch(`${base}${path}`, { redirect: 'manual' });
  assert.equal(response.status, 200, `${path}: status`);
  check(/^text\/html\b/i.test(response.headers.get('content-type') ?? ''), `${path}: content type ${response.headers.get('content-type')}`);
  const html = await response.text();
  linkGraph.set(url, crawlableLinks(html, url, linkOrigins));
  for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="([^"]*)"/gi)) {
    try {
      const link = new URL(href.replace(/&amp;/g, '&'), url);
      if (link.pathname === '/contact' && link.searchParams.has('service')) serviceAnchors.push({ page: url, slugs: link.searchParams.getAll('service') });
    } catch { /* not a URL */ }
  }
  const directives = googlebotDirectives(html, response.headers.get('x-robots-tag'));
  check(!blocksIndexing(directives), `${path}: Googlebot may not index (${directives.join(', ')})`);
  for (const problem of canonicalProblems(canonicalsOf(html, response.headers.get('link')), url)) check(false, `${path}: ${problem}`);
  const tags = tagsOf(html, path);
  if (Object.keys(tags).length) htmlTags[url] = tags;
  // Font Awesome was removed with the template: no icon classes may depend on it.
  assert.ok(![...html.matchAll(/class="([^"]*)"/g)].some((m) => m[1].split(/\s+/).some((n) => /^fa-/.test(n))), `${path}: Font Awesome class without its stylesheet`);
  assert.doesNotMatch(html, /(?:blog-list-avata-1|user24|user-1|avata-[123]|port-details-2|ab-circle-img|footer-circle-img|contact-flower(?:-text)?|sv-details(?:-[12])?|services-slider-[1-4]|blog-details-big-img|blog-standard-[1-4]|blog-list-[1-7](?:-[12])?|blog-[123](?:-[123]){0,2}|sidebar-[12]|hero-img|logo-black)(?:\.|%2E)/i, `${path}: retired template image reference`);
  for (const [attribute, tag] of [['property', 'og:image'], ['name', 'twitter:image']]) {
    const image = html.match(new RegExp(`<meta ${attribute}="${tag}" content="([^"]+)"`))?.[1];
    const alt = html.match(new RegExp(`<meta ${attribute}="${tag}:alt" content="([^"]+)"`))?.[1];
    assert.ok(alt?.trim(), `${path}: ${tag} needs an image description`);
    assert.ok(image?.startsWith(`${origin}/`), `${path}: ${tag} must use an absolute site image URL`);
    assert.ok(!image.includes('reddystack-proof-first'), `${path}: retired social image`);
    if (path === '/' || path === '/in' || path.startsWith('/community')) {
      const brand = path.startsWith('/community') ? 'builders' : 'studio';
      assert.equal(image, `${origin}/assets/img/social/reddystack-${brand}.png`, `${path}: ${tag} card`);
    }
    assert.ok(!image.includes('/hero/hero-img.png'), `${path}: ${tag} still uses the Diego portrait`);
    assert.doesNotMatch(image, /reddystack-share-v[123]/, `${path}: ${tag} still uses a retired brand card`);
  }
  assert.ok(!html.includes('/assets/img/logo/logo-black.png'), `${path}: outdated Diego logo reference`);
  assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, `${path}: one H1`);
  const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  assert.ok(!h1s.has(h1), `${path}: same H1 as ${h1s.get(h1)}`);
  h1s.set(h1, path);
  // The clinic offer is retired (2026-12-03), and its last pages (/au, /nz, /ie) were removed the same day.
  assert.doesNotMatch(html, CLINIC_WORDS, `${path}: retired clinic offer`);
  const crumbs = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((m) => JSON.parse(m[1])).find((x) => x['@type'] === 'BreadcrumbList');
  if (crumbs) assert.match(html, /<nav aria-label="Breadcrumb"/, `${path}: breadcrumb schema without visible breadcrumbs`);
  // Inbound links from real anchors: the exact target (Builders views stay distinct) and its page without a query.
  for (const target of linkGraph.get(url)) {
    for (const page of [target, target.split('?')[0]]) if (page !== url) linkedFrom.add(page);
  }
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  assert.ok(title, `${path}: title missing`);
  assert.match(title, /ReddyStack/, `${path}: title must identify the brand`);
  assert.ok(!titles.has(title), `${path}: duplicate title with ${titles.get(title)}`);
  titles.set(title, path);
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert.ok(description, `${path}: description missing`);
  assert.ok(!descriptions.has(description), `${path}: duplicate description with ${descriptions.get(description)}`);
  descriptions.set(description, path);
  for (const [attribute, prefix] of [['property', 'og'], ['name', 'twitter']]) {
    assert.equal(html.match(new RegExp(`<meta ${attribute}="${prefix}:title" content="([^"]+)"`))?.[1], title, `${path}: ${prefix} title`);
    assert.equal(html.match(new RegExp(`<meta ${attribute}="${prefix}:description" content="([^"]+)"`))?.[1], description, `${path}: ${prefix} description`);
  }
  assert.match(html, /<meta name="googlebot" content="[^"]*max-image-preview:large/, `${path}: inherit image-preview permission`);
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((match) => JSON.parse(match[1]));
  // Entity graph (Phase 4): ids stay on the canonical host, the founder has one name, and nothing unverified or invented is claimed.
  const ldText = JSON.stringify(schemas);
  assert.doesNotMatch(ldText, /AggregateRating|"@type":"Review"|streetAddress|x\.com\/reddystack|t\.me\/reddy_stack|linkedin\.com\/in\/rahulreddyadelli|github\.com\/AdelliRahulReddy/, `${path}: schema claims something unverified`);
  for (const [, id] of ldText.matchAll(/"@id":"([^"]+)"/g)) assert.ok(id.startsWith(`${origin}/`), `${path}: schema id ${id} is off the canonical host`);
  for (const [, name] of ldText.matchAll(/"@id":"[^"]*#person","name":"([^"]+)"/g)) assert.equal(name, 'Rahul Reddy Adelli', `${path}: the founder keeps one name`);
  if (['/ae', '/us', '/uk', '/ca', '/sg'].includes(path)) {
    for (const suffix of ['#webpage', '#service', '#faq', '#breadcrumb']) assert.ok(ldText.includes(`"@id":"${origin}${path}${suffix}"`), `${path}: hub schema needs ${suffix}`);
  }
  if (servicePaths.includes(path)) {
    const [, code, slug] = path.split('/');
    const { packageKey } = getMarketService(code, slug);
    const page = schemas.find(node => node['@id'] === url + '#webpage');
    const service = schemas.find(node => node['@id'] === url + '#service');
    assert.equal(page?.mainEntity?.['@id'], url + '#service', path);
    assert.equal(page?.breadcrumb?.['@id'], url + '#breadcrumb', path);
    assert.equal(service?.name, h1, path);
    const keys = marketPages[slug].compareLanding ? ['landing', packageKey] : [packageKey];
    const main = html.split('<main').pop().split('</main>')[0].replace(/<[^>]+>/g, '');
    assert.equal(service.offers.length, keys.length, path);
    for (const key of keys) {
      const label = hubPrices[code][key];
      const price = Number(label.replace(/[^\d.]/g, ''));
      const offer = service.offers.find(item => item.price === price);
      assert.equal(offer?.priceCurrency, hubCurrency[code], path);
      if (key === 'seo') assert.equal(offer.priceSpecification?.unitText, 'MONTH', path);
      assert.ok(main.includes(label), path + ' missing visible ' + label);
      const choice = key === 'landing' ? 'landing-page-basic' : key;
      assert.ok(html.includes('href="/contact?source=' + path + '&amp;service=' + choice + '"'), path + ' quote link for ' + choice);
    }
  }
  if (path === '/how-much-does-a-website-cost-in-india') {
    const graph = schemas.flatMap((entry) => entry['@graph'] ?? [entry]);
    const offers = graph.find((entry) => entry['@type'] === 'Service')?.offers;
    assert.equal(offers?.length, 2, 'Both website packages need live offers');
    const visible = html.replace(/<script[^>]*>[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ');
    for (const offer of offers) {
      assert.equal(offer.priceCurrency, 'INR');
      const price = '₹' + Number(offer.price).toLocaleString('en-IN');
      assert.ok(visible.includes(price) && description.includes(price), 'Guide, description and offer prices must agree');
    }
    assert.doesNotMatch(html, /\{price:|our listed price/);
    assert.ok(graph.some((entry) => entry['@type'] === 'FAQPage'), 'Website pricing questions need matching schema');
  }
  const contentPage = pages.find((page) => page.path === path);
  if (contentPage?.kind === 'guide') {
    const article = schemas.find((schema) => schema['@type'] === 'BlogPosting');
    assert.equal(article?.datePublished, contentPage.publishedAt, `${path}: preserve publication date`);
    assert.equal(article?.dateModified, contentPage.updatedAt || contentPage.publishedAt, `${path}: article modification date`);
    assert.equal(html.match(/<meta property="article:modified_time" content="([^"]+)"/)?.[1], contentPage.updatedAt || contentPage.publishedAt, `${path}: social modification date`);
  }
  const organization = schemas.find((schema) => schema['@type'] === 'Organization');
  assert.equal(organization?.['@id'], `${origin}/#organization`, `${path}: publisher identity`);
  assert.equal(organization.logo?.url, `${origin}/assets/img/logo/reddystack-symbol.png`, `${path}: approved organization logo`);
  // The header and footer draw the approved three-piece symbol inline.
  assert.ok(['0', '1', '2'].every((i) => html.includes(`data-piece="${i}"`)), `${path}: approved visible brand symbol`);
  assert.equal(organization.hasOfferCatalog?.['@type'], 'OfferCatalog', `${path}: service catalog schema`);
  assert.ok(!organization.makesOffer, `${path}: OfferCatalog is not an Offer`);
  assert.equal(organization.founder.url, `${origin}/about/rahul-reddy-adelli`, `${path}: founder profile`);
}
for (const path of ['/community', '/community?view=learn', '/community?view=stack']) {
  assert.ok(urls.includes(origin+path), path+' missing from sitemap');
}
for(const path of ['/community?view=wall','/community?view=leaders']) {
  const response = await fetch(base+path);
  assert.equal(response.status, 200);
  assert.ok(blocksIndexing(googlebotDirectives(await response.text(), response.headers.get('x-robots-tag'))), `${path}: must be noindex`);
  assert.ok(!urls.includes(origin+path));
}
// Every sitemap page is reachable through a crawlable link from another page.
for (const url of urls) assert.ok(linkedFrom.has(url), `${new URL(url).pathname}: no internal link points here`);
const summary = await (await fetch(`${base}/llms.txt`)).text();
assert.doesNotMatch(summary, CLINIC_WORDS, 'llms.txt: retired clinic offer');
assert.doesNotMatch(summary, /proof-first/i, 'Retired positioning in llms.txt');
for (const url of urls.filter(url => url.startsWith(origin + '/community'))) {
  assert.ok(summary.includes('(' + url + ')'), `Missing Builders link in llms.txt: ${url}`);
}
for (const brand of ['studio', 'builders']) {
  const response = await fetch(`${base}/assets/img/social/reddystack-${brand}.png`, {redirect:'manual'});
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type') ?? '', /^image\/png/);
  const png = Buffer.from(await response.arrayBuffer());
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630], brand + ' social card size');
}
// Country routing (2026-12-04): every hub is live, unknown country paths are 404.
for (const path of ['/in', '/ae', '/us', '/uk', '/ca', '/sg']) assert.ok(urls.includes(`${origin}${path}`), `${path} must be in the sitemap`);
for (const path of ['/au', '/nz', '/ie']) assert.ok(!urls.includes(`${origin}${path}`), `${path}: removed clinic page must leave the sitemap`);
// hreflang: every page's tags (HTML and sitemap agree) are valid, self-referencing and returned.
const { hreflangProblems } = await import('../src/lib/hreflang.ts');
for (const [, block] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
  const tags = tagsOf(block, `sitemap ${block.match(/<loc>([^<]+)<\/loc>/)[1]}`, true);
  if (Object.keys(tags).length) sitemapTags[block.match(/<loc>([^<]+)<\/loc>/)[1]] = tags;
}
assert.deepEqual(htmlTags, sitemapTags, 'Page hreflang tags must match the sitemap');
assert.deepEqual(hreflangProblems(htmlTags), [], 'hreflang must be valid and reciprocal');
const hubGroup = htmlTags[`${origin}/`];
assert.deepEqual(Object.keys(hubGroup).sort(), ['en-AE', 'en-CA', 'en-GB', 'en-IN', 'en-SG', 'en-US', 'x-default'], 'One group: the global homepage and the published hubs');
for (const p of ['/in', '/ae', '/us', '/uk', '/ca', '/sg']) assert.deepEqual(htmlTags[`${origin}${p}`], hubGroup, `${p}: same group as "/"`);
assert.deepEqual(Object.keys(htmlTags).sort(), [`${origin}/`, ...['/ae', '/ca', '/in', '/sg', '/uk', '/us'].map((p) => `${origin}${p}`)].sort(), 'Only the homepage and country pages carry hreflang');
for (const path of ['/blog/not-a-real-category', '/blog/meta-ads/not-a-real-guide', '/blog/google-ads/facebook-ads-audit-checklist', '/service/meta-ads/not-a-service', '/locations/not-a-market', '/in/not-a-service', '/xx', '/in/seo-services', '/ae/website-development', '/uk/whatsapp-automation', '/sg/seo-services', '/uk/not-a-service', '/us/website-development', '/ca/seo-services', '/au', '/nz', '/ie']) {
  const response = await fetch(`${base}${path}`, { redirect: 'manual' });
  assert.equal(response.status, 404, `${path}: must be 404`);
  check(blocksIndexing(googlebotDirectives(await response.text(), response.headers.get('x-robots-tag'))), `${path}: 404 page must be noindex`);
}

// Click depth from the homepage over real server-rendered anchors. Links to pages
// outside the sitemap (filters, redirects) are followed too before a page counts as unreachable.
const home = `${origin}/`;
const priority = [...servicePaths, '/in', '/ae', '/us', '/uk', '/ca', '/sg', '/service', '/landing-page-development-for-lead-generation', '/website-development', '/seo-services', '/service/meta-ads', '/pricing', '/contact'];
let paths = clickPaths(linkGraph, home);
const extraFetched = new Set();
for (let round = 0; urls.some((url) => !paths.has(url)) && round < 4; round++) {
  const frontier = [...paths.keys()].filter((url) => !linkGraph.has(url) && !extraFetched.has(url)).slice(0, 150);
  if (!frontier.length) break;
  for (const url of frontier) {
    extraFetched.add(url);
    const { pathname, search } = new URL(url);
    if (/^\/(?:api|admin)(?:\/|$)/.test(pathname)) continue;
    const response = await fetch(`${base}${pathname}${search}`, { redirect: 'manual' });
    const location = response.headers.get('location');
    if (location) linkGraph.set(url, crawlableLinks(`<a href="${location}">`, url, linkOrigins));
    else if (response.ok && /^text\/html\b/i.test(response.headers.get('content-type') ?? '')) linkGraph.set(url, crawlableLinks(await response.text(), url, linkOrigins));
    else await response.body?.cancel();
  }
  paths = clickPaths(linkGraph, home);
}
const unreachable = urls.filter((url) => !paths.has(url));
check(!unreachable.length, `Sitemap pages with no crawlable path from the homepage: ${unreachable.map((u) => new URL(u).pathname + new URL(u).search).join(', ')}`);
for (const path of priority) {
  const url = new URL(path, origin).href;
  check(urls.includes(url), `${path}: priority page missing from the sitemap`);
  check(paths.has(url), `${path}: priority page unreachable from the homepage`);
}
const depths = urls.filter((url) => paths.has(url)).map((url) => paths.get(url).length - 1);
console.log(`Click depth: ${urls.length - unreachable.length}/${urls.length} sitemap pages reachable from /, deepest ${Math.max(...depths)} clicks, ${extraFetched.size} non-sitemap links followed.`);
for (const path of priority) {
  const trail = paths.get(new URL(path, origin).href);
  console.log(`  ${path}: ${trail ? trail.map((u) => new URL(u).pathname + new URL(u).search).join(' > ') : 'unreachable'}`);
}

// Query variants: tracking and service selection keep their page but declare the clean canonical.
for (const [path, canonical, keeps] of [
  ['/us?utm_source=phase1', '/us', null],
  ['/contact?service=seo-websites', '/contact', 'Business website'],
  // A package slug the country hubs send arrives pre-selected in the server HTML.
  ['/contact?service=meta-ads&utm_source=phase1', '/contact', 'Meta ads management'],
  ['/community?view=learn&utm_source=phase1', '/community?view=learn', null],
]) {
  const response = await fetch(`${base}${path}`, { redirect: 'manual' });
  check(response.status === 200, `${path}: status ${response.status}, the query must not be redirected away`);
  const html = await response.text();
  for (const problem of canonicalProblems(canonicalsOf(html, response.headers.get('link')), origin + canonical)) check(false, `${path}: ${problem}`);
  check(!blocksIndexing(googlebotDirectives(html, response.headers.get('x-robots-tag'))), `${path}: noindex`);
  if (keeps) check(pressedServices(html).join('|') === keeps, `${path}: expected only "${keeps}" pressed in the service fieldset, got [${pressedServices(html).join(', ')}]`);
}
// Every ?service= slug a first-party page links to must select exactly the intended control in the service fieldset
// (a pressed budget does not count); custom requests show their allowlisted label; unknown links fail.
const packageLabels = { 'landing-page-basic': 'Landing page', website: 'Business website', seo: 'SEO', 'meta-ads': 'Meta ads management', 'seo-websites': 'Business website', 'seo-local-seo': 'SEO' };
const expectedService = (slug) => packageLabels[slug] ?? CUSTOM_INTENTS[slug];
const serviceSlugs = new Map();
for (const { page, slugs } of serviceAnchors) for (const slug of slugs) {
  const entry = serviceSlugs.get(slug) ?? { anchors: 0, pages: new Set() };
  entry.anchors++; entry.pages.add(page);
  serviceSlugs.set(slug, entry);
}
console.log(`Contact service links: ${serviceAnchors.length} anchors on ${new Set(serviceAnchors.map((a) => a.page)).size} distinct sitemap pages, ${serviceSlugs.size} distinct slugs.`);
for (const [slug, { anchors, pages }] of serviceSlugs) {
  const expected = expectedService(slug);
  const pressed = pressedServices(await (await fetch(`${base}/contact?service=${encodeURIComponent(slug)}`)).text());
  check(expected !== undefined, `/contact?service=${slug}: ${anchors} anchor(s) on ${pages.size} page(s) use a slug the contact form does not know`);
  if (expected !== undefined) check(pressed.length === 1 && pressed[0] === expected, `/contact?service=${slug}: expected only "${expected}" pressed in the service fieldset, got [${pressed.join(', ')}] (${anchors} anchor(s) on ${pages.size} page(s))`);
}
for (const selection of [['landing-page-basic', 'seo'], ['website', 'meta-ads'], ['landing-page-basic', 'website', 'seo', 'meta-ads']]) {
  const query = new URLSearchParams(selection.map(slug => ['service', slug]));
  const response = await fetch(`${base}/contact?${query}`, { redirect: 'manual' });
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.deepEqual(pressedServices(html).sort(), selection.map(expectedService).sort(), 'Preserve every calculator choice');
  assert.deepEqual(canonicalProblems(canonicalsOf(html, response.headers.get('link')), origin + '/contact'), []);
}
const unknownHtml = await (await fetch(`${base}/contact?service=zz-unknown-intent`)).text();
// Next's router state repeats the current URL in its own fields; any other copy (a label, a prop) is an echo.
const routerUrl = /\\?"c\\?":\[\\?"\\?",\\?"contact\?service=zz-unknown-intent\\?"\]|\\?"q\\?":\\?"\?service=zz-unknown-intent\\?"/g;
check(pressedServices(unknownHtml).length === 0 && !unknownHtml.replace(routerUrl, '').includes('zz-unknown-intent'), '/contact?service=zz-unknown-intent: unknown input must select nothing and never be echoed');

// Legacy redirects reach a live destination in one permanent hop with the query intact.
const followRedirects = async (path) => {
  const hops = [];
  let url = new URL(path, base);
  for (let i = 0; i < 6; i++) {
    const response = await fetch(url, { redirect: 'manual' });
    await response.body?.cancel();
    hops.push(`${response.status} ${url.pathname}${url.search}`);
    const location = response.headers.get('location');
    if (!location) return { hops, status: response.status, final: url.pathname + url.search };
    const next = new URL(location, url);
    if (next.origin !== new URL(base).origin) return { hops, status: response.status, final: next.href };
    if (hops.some((hop) => hop.endsWith(` ${next.pathname}${next.search}`))) return { hops, loop: true };
    url = next;
  }
  return { hops, loop: true };
};
for (const [from, to] of [
  ['/services', '/service'],
  ['/services?utm_source=phase1', '/service?utm_source=phase1'],
  ['/social-media-marketing', '/service'],
  ['/service-details', '/service'],
  ['/service/mobile-apps', '/service/applications'],
  ['/service/ai-automations', '/service/business-automation'],
  ['/blog/ai-ugc-videos', '/blog/ugc-videos'],
  ['/blog?category=ai-automations', '/blog?category=automations'],
  ['/website-development-services', '/website-development'],
  ['/seo-website-development-for-small-businesses', '/seo-services'],
  ['/website-maintenance-services', '/website-development'],
]) {
  const result = await followRedirects(from);
  check(!result.loop, `${from}: redirect loop ${result.hops.join(' > ')}`);
  check(result.hops.length === 2 && /^30[18] /.test(result.hops[0]), `${from}: expected one permanent hop, got ${result.hops.join(' > ')}`);
  check(result.final === to && result.status === 200, `${from}: ends at ${result.final} (${result.status}), expected ${to} (200)`);
}

// One host, checked at the edge: the local preview answered 200 to a bare-domain Host header,
// so set SEO_CHECK_APEX=https://reddystack.com for this read-only GET against the live domain.
if (process.env.SEO_CHECK_APEX) {
  const response = await fetch(new URL('/in?utm_source=phase1', process.env.SEO_CHECK_APEX), { redirect: 'manual' });
  check(response.status === 308 && response.headers.get('location') === `${origin}/in?utm_source=phase1`, `Bare domain: ${response.status} ${response.headers.get('location')}, expected 308 to ${origin}/in?utm_source=phase1`);
} else console.log('Bare-domain redirect not checked (set SEO_CHECK_APEX to check it at the edge).');

assert.deepEqual(failures, [], `${failures.length} SEO problems`);
console.log(`Verified ${urls.length} sitemap pages: status, Googlebot directives, robots.txt access, one matching canonical, click paths from /, unique branded metadata and H1s, no retired clinic offer, breadcrumbs, social cards, hreflang, query canonicals, legacy redirects, ${process.env.SEO_CHECK_APEX ? 'the www host, ' : ''}publisher schema and unknown-route 404s.`);
