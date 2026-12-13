import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const base = process.env.SEO_CHECK_BASE || 'http://localhost:3187';
const origin = 'https://www.reddystack.com';
const socialRedirect = await fetch(`${base}/social-media-marketing`, { redirect: 'manual' });
assert.equal(socialRedirect.status, 308, 'Legacy social marketing URL must redirect permanently');
assert.equal(new URL(socialRedirect.headers.get('location'), base).pathname, '/service', 'Redirect to the relevant service overview');
const robotsResponse = await fetch(`${base}/robots.txt`, { redirect: 'manual' });
assert.equal(robotsResponse.status, 200, 'Robots must load');
const robots = await robotsResponse.text();
assert.ok(robots.split(/\r?\n/).includes(`Sitemap: ${origin}/sitemap.xml`), 'Robots must point to the canonical sitemap');
assert.doesNotMatch(robots, /^Disallow:\s*\/\s*$/im, 'Robots must allow public crawling');
const sitemapResponse = await fetch(`${base}/sitemap.xml`);
assert.equal(sitemapResponse.status, 200, 'Sitemap must load');
const xml = await sitemapResponse.text();
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
assert.equal(new Set(urls).size, urls.length, 'Duplicate sitemap URLs');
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
    if (link.path.startsWith('/')) assert.ok(urls.includes(`${origin}${link.path}`), `Unpublished link: ${page.path} -> ${link.path}`);
    else assert.match(link.path, /^https:\/\//, 'External references must use HTTPS');
  }
}
const h1s = new Map();
const tagsOf = (block) => Object.fromEntries([...block.matchAll(/<(?:link|xhtml:link) rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/gi)].map((m) => [m[1], new URL(m[2]).href]));
const htmlTags = {}, sitemapTags = {};
const linkedFrom = new Set();
const CLINIC_WORDS = /clinics?|patient enquir|cosmetic dental|aesthetic clinic/i;
for (const url of urls) {
  assert.ok(url.startsWith(`${origin}/`), `Wrong sitemap origin: ${url}`);
  const path = new URL(url).pathname + new URL(url).search;
  const response = await fetch(`${base}${path}`, { redirect: 'manual' });
  assert.equal(response.status, 200, `${path}: status`);
  const html = await response.text();
  const tags = tagsOf(html.split('</head>', 1)[0]);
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
  for (const [, href] of html.matchAll(/<a[^>]+href="(\/[^"#?]*)/g)) {
    const target = `${origin}${href === '/' ? '/' : href.replace(/\/$/, '')}`;
    if (target !== url) linkedFrom.add(target);
  }
  for (const view of ['learn','stack']) {
    const route = '/community?view=' + view;
    if (path !== route && html.includes('href="' + route + '"')) linkedFrom.add(origin + route);
  }
  assert.ok(!/<meta[^>]+name="robots"[^>]+content="[^"]*noindex/.test(html), `${path}: noindex`);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  assert.equal(canonical && new URL(canonical).href, new URL(url).href, `${path}: canonical`);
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
  assert.match(await response.text(), /name="robots" content="noindex/);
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
  const tags = tagsOf(block.replace(/hreflang=/gi, 'hrefLang='));
  if (Object.keys(tags).length) sitemapTags[block.match(/<loc>([^<]+)<\/loc>/)[1]] = tags;
}
assert.deepEqual(htmlTags, sitemapTags, 'Page hreflang tags must match the sitemap');
assert.deepEqual(hreflangProblems(htmlTags), [], 'hreflang must be valid and reciprocal');
const hubGroup = htmlTags[`${origin}/`];
assert.deepEqual(Object.keys(hubGroup).sort(), ['en-AE', 'en-CA', 'en-GB', 'en-IN', 'en-SG', 'en-US', 'x-default'], 'One group: the global homepage and the published hubs');
for (const p of ['/in', '/ae', '/us', '/uk', '/ca', '/sg']) assert.deepEqual(htmlTags[`${origin}${p}`], hubGroup, `${p}: same group as "/"`);
assert.deepEqual(Object.keys(htmlTags).sort(), [`${origin}/`, ...['/ae', '/ca', '/in', '/sg', '/uk', '/us'].map((p) => `${origin}${p}`)].sort(), 'Only the homepage and country pages carry hreflang');
for (const path of ['/blog/not-a-real-category', '/blog/meta-ads/not-a-real-guide', '/blog/google-ads/facebook-ads-audit-checklist', '/service/meta-ads/not-a-service', '/locations/not-a-market', '/in/not-a-service', '/xx', '/in/seo-services', '/ae/website-development', '/uk/whatsapp-automation', '/sg/seo-services', '/uk/not-a-service', '/us/website-development', '/ca/seo-services', '/au', '/nz', '/ie']) {
  assert.equal((await fetch(`${base}${path}`, { redirect: 'manual' })).status, 404, `${path}: must be 404`);
}
console.log(`Verified ${urls.length} sitemap pages: status, canonical, unique branded metadata and H1s, no retired clinic offer, internal links, breadcrumbs, social cards, indexability, publisher schema and unknown-route 404s.`);
