import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  blocksIndexing, canonicalProblems, canonicalsOf, clickPaths, crawlableLinks, duplicateCodes,
  googlebotDirectives, hreflangPairs, normalizeInternalUrl, parseRobotsTxt, robotsAllows,
} from './seoChecks.ts';

const SITE = 'https://www.reddystack.com';
const ORIGINS = [SITE, 'http://localhost:8787'];

test('normalises internal hrefs and keeps meaningful queries', () => {
  const page = `${SITE}/blog/meta-ads`;
  assert.equal(normalizeInternalUrl('../pricing/', page, ORIGINS), `${SITE}/pricing`);
  assert.equal(normalizeInternalUrl('http://localhost:8787/us?utm_source=x&gclid=1#top', page, ORIGINS), `${SITE}/us`);
  assert.equal(normalizeInternalUrl('/community?view=learn#notes', page, ORIGINS), `${SITE}/community?view=learn`);
  assert.equal(normalizeInternalUrl('/contact?service=seo-websites&utm_medium=cpc', page, ORIGINS), `${SITE}/contact?service=seo-websites`);
  assert.equal(normalizeInternalUrl('/', page, ORIGINS), `${SITE}/`);
  for (const skip of ['#faq', 'mailto:a@b.c', 'tel:+91', 'javascript:void(0)', 'https://wa.me/91', 'https://reddystack.com/in']) {
    assert.equal(normalizeInternalUrl(skip, page, ORIGINS), null, skip);
  }
});

test('reads anchors only, in any attribute order, and ignores scripts and link tags', () => {
  const html = `<head><link rel="canonical" href="/head-only"></head><body>
    <a class="x" href='/in'>In</a><A HREF="/community?view=leaders&amp;period=all">Top</A>
    <script>document.write('<a href="/from-script">')</script><a name="no-href">x</a></body>`;
  assert.deepEqual(crawlableLinks(html, `${SITE}/`, ORIGINS), [`${SITE}/in`, `${SITE}/community?view=leaders&period=all`]);
});

test('a reachable chain passes and a disconnected cycle that links to itself fails', () => {
  const graph = new Map([
    [`${SITE}/`, [`${SITE}/service`]],
    [`${SITE}/service`, [`${SITE}/service/seo`]],
    [`${SITE}/service/seo`, [`${SITE}/`]],
    // Each page in the pair has an inbound link, which the old "linked from somewhere" test accepted.
    [`${SITE}/orphan-a`, [`${SITE}/orphan-b`]],
    [`${SITE}/orphan-b`, [`${SITE}/orphan-a`]],
  ]);
  const paths = clickPaths(graph, `${SITE}/`);
  assert.deepEqual(paths.get(`${SITE}/service/seo`), [`${SITE}/`, `${SITE}/service`, `${SITE}/service/seo`]);
  assert.ok(!paths.has(`${SITE}/orphan-a`) && !paths.has(`${SITE}/orphan-b`));
});

test('Googlebot noindex is found whatever the tag order, case or agent scope', () => {
  const page = (meta: string) => `<html><head>${meta}</head><body></body></html>`;
  assert.ok(!blocksIndexing(googlebotDirectives(page('<meta name="robots" content="index, follow">'), null)));
  assert.ok(blocksIndexing(googlebotDirectives(page('<meta content="NoIndex" name="ROBOTS">'), null)));
  // A later "index" does not cancel an earlier restriction.
  assert.ok(blocksIndexing(googlebotDirectives(page('<meta name="robots" content="index"><meta name="googlebot" content="none">'), null)));
  assert.ok(blocksIndexing(googlebotDirectives(page(''), 'googlebot: noindex')));
  assert.ok(blocksIndexing(googlebotDirectives(page(''), 'noarchive, noindex')));
  // Scoped to other crawlers only.
  assert.ok(!blocksIndexing(googlebotDirectives(page('<meta name="bingbot" content="noindex">'), 'otherbot: noindex, nofollow')));
  assert.ok(!blocksIndexing(googlebotDirectives(page(''), 'max-snippet: -1, max-image-preview: large')));
  assert.ok(blocksIndexing(googlebotDirectives(page(''), 'bingbot: nofollow, googlebot: none')));
});

test('robots.txt: a blocked public prefix fails and private paths stay blocked', () => {
  const robots = parseRobotsTxt(`User-Agent: *
Allow: /
Disallow: /admin
Disallow: /api/

User-Agent: Googlebot
User-Agent: GPTBot
Allow: /
Disallow: /admin
Disallow: /api/
Disallow: /in

Sitemap: ${SITE}/sitemap.xml`);
  assert.deepEqual(robots.sitemaps, [`${SITE}/sitemap.xml`]);
  assert.ok(robotsAllows(robots, 'Googlebot', '/pricing'));
  assert.ok(robotsAllows(robots, 'Googlebot', '/community?view=learn'));
  assert.ok(!robotsAllows(robots, 'Googlebot', '/in'), 'blocked public prefix');
  assert.ok(!robotsAllows(robots, 'Googlebot', '/industries'), 'prefix rules match longer paths');
  assert.ok(robotsAllows(robots, 'Bingbot', '/in'), 'the generic group still allows it');
  for (const agent of ['Googlebot', 'Bingbot']) {
    assert.ok(!robotsAllows(robots, agent, '/admin/community'));
    assert.ok(!robotsAllows(robots, agent, '/api/contact'));
  }
  assert.ok(robotsAllows(parseRobotsTxt('User-agent: *\nDisallow: /*.pdf$\nAllow: /a'), 'Googlebot', '/a.pdf?x=1'));
});

test('canonical: one absolute head tag that matches; a second conflicting tag fails', () => {
  const ok = canonicalsOf(`<head><link rel="canonical" href="${SITE}"></head>`, null);
  assert.deepEqual(canonicalProblems(ok, `${SITE}/`), [], 'equivalent root syntax');
  const twice = canonicalsOf(`<head><link rel="canonical" href="${SITE}/us"><link href="${SITE}/in" rel="Canonical"></head>`, null);
  assert.equal(canonicalProblems(twice, `${SITE}/us`).length, 2);
  assert.ok(canonicalProblems(canonicalsOf('<head><link rel="canonical" href="/us"></head>', null), `${SITE}/us`).length);
  assert.ok(canonicalProblems(canonicalsOf('<head></head><body><link rel="canonical" href="x"></body>', null), `${SITE}/us`).length);
  const header = canonicalsOf(`<head><link rel="canonical" href="${SITE}/us"></head>`, `<${SITE}/>; rel="canonical"`);
  assert.deepEqual(header.header, [`${SITE}/`]);
  assert.ok(canonicalProblems(header, `${SITE}/us`).length, 'HTTP Link header conflict');
  assert.deepEqual(canonicalProblems(canonicalsOf(`<head><link rel="canonical" href="${SITE}/community?view=learn"></head>`, null), `${SITE}/community?view=learn`), []);
});

test('hreflang pairs keep duplicates visible', () => {
  const pairs = hreflangPairs(`<head><link rel="alternate" hrefLang="en-GB" href="${SITE}/uk"><link rel="alternate" hreflang="en-GB" href="${SITE}/ie"><link rel="alternate" hreflang="x-default" href="${SITE}/"/></head>`);
  assert.equal(pairs.length, 3);
  assert.deepEqual(duplicateCodes(pairs), ['en-GB']);
  const xml = hreflangPairs(`<url><loc>${SITE}/uk</loc><!-- <xhtml:link rel="alternate" hreflang="en-IN" href="${SITE}/in"/> --><xhtml:link rel="alternate" hreflang="en-GB" href="${SITE}/uk"/><xhtml:link rel="alternate" hreflang="en-GB" href="${SITE}/ie"/></url>`, { xml: true });
  assert.deepEqual(xml.map(([code]) => code), ['en-GB', 'en-GB'], 'sitemap pairs, commented entry ignored');
  assert.deepEqual(duplicateCodes(xml), ['en-GB']);
});

test('Phase 1A: a Googlebot noindex in the body still blocks indexing', () => {
  const html = `<html><head><meta name="robots" content="index, follow"></head><body><main>Prices</main><meta content="noindex" name="googlebot"></body></html>`;
  assert.ok(blocksIndexing(googlebotDirectives(html, null)));
});

test('Phase 1A: comments, raw text and templates are not links or directives', () => {
  const html = `<html><head><!-- <meta name="robots" content="noindex"> --><title>a <a href="/t"></title></head><body>
    <!-- <a href="/ghost">comment</a> --><textarea><a href="/fake">example</a></textarea>
    <style>a::after{content:'<a href="/css">'}</style><template><a href="/inert">x</a></template>
    <a href='/real'>real</a><a data-x="1" href="https://www.reddystack.com/abs">abs</a></body></html>`;
  assert.deepEqual(crawlableLinks(html, `${SITE}/`, ORIGINS), [`${SITE}/real`, `${SITE}/abs`]);
  assert.ok(!blocksIndexing(googlebotDirectives(html, null)), 'a commented noindex is not a directive');
  // A disconnected pair whose only inbound link is commented out stays unreachable.
  const graph = new Map([
    [`${SITE}/`, crawlableLinks('<a href="/service">s</a><!-- <a href="/orphan-a">a</a> -->', `${SITE}/`, ORIGINS)],
    [`${SITE}/orphan-a`, [`${SITE}/orphan-b`]],
    [`${SITE}/orphan-b`, [`${SITE}/orphan-a`]],
  ]);
  assert.ok(!clickPaths(graph, `${SITE}/`).has(`${SITE}/orphan-a`));
});

test('Phase 1A: canonical and hreflang read real head elements only', () => {
  const html = `<head><!-- <link rel="canonical" href="${SITE}/old"> --><link href='${SITE}/us' rel='canonical'>
    <link hreflang="en-US" rel="alternate" href="${SITE}/us"></head><body><template><link rel="canonical" href="${SITE}/x"></template></body>`;
  assert.deepEqual(canonicalProblems(canonicalsOf(html, null), `${SITE}/us`), []);
  assert.deepEqual(hreflangPairs(html), [['en-US', `${SITE}/us`]]);
});

test('Phase 1A: robots.txt group matching follows Google (wildcards, versions, merging, fallback)', () => {
  const generic = 'User-agent: *\nAllow: /\nDisallow: /admin\n\n';
  for (const agentLine of ['Googlebot*', 'Googlebot/1.2', 'googlebot', 'GoogleBot']) {
    const robots = parseRobotsTxt(`${generic}User-agent: ${agentLine}\nDisallow: /in\n`);
    assert.ok(!robotsAllows(robots, 'Googlebot', '/in'), agentLine);
    // The specific group replaces the generic one entirely.
    assert.ok(robotsAllows(robots, 'Googlebot', '/admin'), `${agentLine}: generic rules do not apply`);
    assert.ok(robotsAllows(robots, 'Bingbot', '/in') && !robotsAllows(robots, 'Bingbot', '/admin'), `${agentLine}: others use the generic group`);
  }
  const repeated = parseRobotsTxt(`${generic}User-agent: Googlebot\nDisallow: /in\n\nUser-agent: Googlebot\nDisallow: /uk\n`);
  assert.ok(!robotsAllows(repeated, 'Googlebot', '/in') && !robotsAllows(repeated, 'Googlebot', '/uk'), 'repeated groups merge');
  const unrelated = parseRobotsTxt(`${generic}User-agent: Googlebot-News\nDisallow: /\n\nUser-agent: Googlebotnews\nDisallow: /\n`);
  assert.ok(robotsAllows(unrelated, 'Googlebot', '/in'), 'Googlebot-News and look-alikes are not Googlebot');
});
