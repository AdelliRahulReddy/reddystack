/**
 * Pure helpers for scripts/check-seo-routes.mjs (claude-seo seo-technical rules):
 * crawlable links and click depth, Googlebot indexing directives, robots.txt
 * matching, canonical tags and hreflang pairs. No I/O, so each rule has a fixture test.
 */

const TRACKING = /^(?:utm_[a-z]+|gclid|gbraid|wbraid|fbclid|msclkid)$/i;
const DIRECTIVE_WITH_VALUE = /^(?:max-snippet|max-image-preview|max-video-preview|unavailable_after)$/i;

const decode = (value: string) =>
  value.replace(/&amp;|&#38;|&#x26;/gi, '&').replace(/&quot;|&#34;/gi, '"').replace(/&#39;|&#x27;/gi, "'");

/** Attributes of one start tag, names lower-cased, entity-decoded values. */
export function attributesOf(tag: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [, name, a, b, c] of tag.replace(/^<[^\s/>]+/, '').replace(/\/?>$/, '').matchAll(/([^\s=/>"']+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>"']+)))?/g)) {
    const key = name.toLowerCase();
    if (!(key in out)) out[key] = decode(a ?? b ?? c ?? '');
  }
  return out;
}

export type Element = { name: string; attrs: Record<string, string>; inHead: boolean };

// HTML spec: these elements hold raw text (or escapable raw text), never child elements.
const RAW_TEXT = new Set(['script', 'style', 'textarea', 'title', 'xmp', 'iframe', 'noembed', 'noframes', 'plaintext']);
const HEAD_CONTENT = new Set(['html', 'head', 'meta', 'link', 'title', 'style', 'script', 'noscript', 'base', 'template']);

/**
 * Real start tags in document order, skipping comments, doctype, raw-text content and
 * inert <template> content. `inHead` ends at </head>, <body> or the first body element.
 * With `xml`, only comments are skipped (sitemaps have no raw-text or template elements).
 */
export function elementsOf(source: string, { xml = false } = {}): Element[] {
  const out: Element[] = [];
  let i = 0, inHead = !xml, templates = 0;
  while ((i = source.indexOf('<', i)) !== -1) {
    if (source.startsWith('<!--', i)) { const end = source.indexOf('-->', i + 4); i = end === -1 ? source.length : end + 3; continue; }
    if (source[i + 1] === '!' || source[i + 1] === '?') { const end = source.indexOf('>', i); i = end === -1 ? source.length : end + 1; continue; }
    const closing = source[i + 1] === '/';
    const name = source.slice(i + (closing ? 2 : 1)).match(/^[a-z][^\s/>]*/i)?.[0].toLowerCase();
    if (!name) { i++; continue; }
    let end = i + name.length + 1, quote = '';
    for (; end < source.length; end++) {
      const c = source[end];
      if (quote) { if (c === quote) quote = ''; } else if (c === '"' || c === "'") quote = c; else if (c === '>') break;
    }
    const tag = source.slice(i, end + 1);
    i = end + 1;
    if (xml) { if (!closing) out.push({ name, attrs: attributesOf(tag), inHead: false }); continue; }
    if (closing) {
      if (name === 'head') inHead = false;
      if (name === 'template' && templates) templates--;
      continue;
    }
    if (name === 'body' || !HEAD_CONTENT.has(name)) inHead = false;
    if (!templates) out.push({ name, attrs: attributesOf(tag), inHead });
    if (name === 'template') templates++;
    else if (RAW_TEXT.has(name) && !tag.endsWith('/>')) {
      const close = source.slice(i).search(new RegExp(`</${name}[\\s/>]`, 'i'));
      i = close === -1 ? source.length : i + close;
    }
  }
  return out;
}

const named = (elements: Element[], ...names: string[]) => elements.filter((e) => names.includes(e.name));
const relHas = (e: Element, value: string) => (e.attrs.rel ?? '').toLowerCase().split(/\s+/).includes(value);

/**
 * The URL a crawler lands on for an internal href, or null for external, script,
 * mail and fragment-only links. Fragments and known ad/campaign tracking keys are
 * dropped; every other query parameter is kept (it can select real content).
 */
export function normalizeInternalUrl(href: string, pageUrl: string, origins: string[]): string | null {
  const raw = href.trim();
  if (!raw || raw.startsWith('#')) return null;
  let url: URL;
  try { url = new URL(raw, pageUrl); } catch { return null; }
  if (!/^https?:$/.test(url.protocol) || !origins.includes(url.origin)) return null;
  for (const key of [...url.searchParams.keys()]) if (TRACKING.test(key)) url.searchParams.delete(key);
  const path = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, '') : '/';
  return origins[0] + path + (url.searchParams.size ? `?${url.searchParams}` : '');
}

/** Internal anchor targets in server-rendered HTML (comments, raw text, templates and <link> tags ignored). */
export function crawlableLinks(html: string, pageUrl: string, origins: string[]): string[] {
  const out = new Set<string>();
  for (const { attrs } of named(elementsOf(html), 'a')) {
    const target = 'href' in attrs ? normalizeInternalUrl(attrs.href, pageUrl, origins) : null;
    if (target) out.add(target);
  }
  return [...out];
}

/** Shortest click path from `start` to every reachable node (breadth first, insertion-ordered so results are stable). */
export function clickPaths(graph: Map<string, string[]>, start: string): Map<string, string[]> {
  const paths = new Map([[start, [start]]]);
  const queue = [start];
  for (let i = 0; i < queue.length; i++) {
    for (const next of graph.get(queue[i]) ?? []) {
      if (paths.has(next)) continue;
      paths.set(next, [...paths.get(queue[i])!, next]);
      queue.push(next);
    }
  }
  return paths;
}

/**
 * Directives that apply to Googlebot's web search crawl, from robots/googlebot meta
 * elements anywhere in the document and X-Robots-Tag, lower-cased. Other crawlers' tags are ignored.
 */
export function googlebotDirectives(html: string, xRobotsTag: string | null): string[] {
  const out: string[] = [];
  for (const { attrs: meta } of named(elementsOf(html), 'meta')) {
    const name = (meta.name ?? '').trim().toLowerCase();
    if (name === 'robots' || name === 'googlebot') out.push(...splitDirectives(meta.content ?? ''));
  }
  // "noindex", "googlebot: noindex" or "bingbot: noindex, nofollow": an agent prefix scopes the tokens after it.
  let agent: string | null = null;
  for (const token of (xRobotsTag ?? '').split(',')) {
    const scoped = token.match(/^\s*([a-z0-9_-]+)\s*:\s*(.*)$/i);
    let value = token;
    if (scoped && !DIRECTIVE_WITH_VALUE.test(scoped[1])) { agent = scoped[1].toLowerCase(); value = scoped[2]; }
    if (agent === null || agent === 'googlebot') out.push(...splitDirectives(value));
  }
  return out;
}

const splitDirectives = (value: string) => value.split(',').map((d) => d.trim().toLowerCase()).filter(Boolean);

/** True when Google may not index the page: any applicable noindex or none wins over index. */
export const blocksIndexing = (directives: string[]) => directives.some((d) => d === 'noindex' || d === 'none');

type RobotsGroup = { agents: string[]; rules: { allow: boolean; pattern: string }[] };

/** robots.txt groups (consecutive user-agent lines share the rules after them). */
export function parseRobotsTxt(text: string): { groups: RobotsGroup[]; sitemaps: string[] } {
  const groups: RobotsGroup[] = [];
  const sitemaps: string[] = [];
  let current: RobotsGroup | null = null;
  let lastWasAgent = false;
  for (const line of text.split(/\r?\n/)) {
    const match = line.replace(/#.*/, '').match(/^\s*([a-z-]+)\s*:\s*(.*?)\s*$/i);
    if (!match) continue;
    const [, field, value] = [match[0], match[1].toLowerCase(), match[2]];
    if (field === 'user-agent') {
      if (!lastWasAgent || !current) groups.push(current = { agents: [], rules: [] });
      // Google keeps the product token only: "Googlebot/1.2" and "Googlebot*" both mean googlebot.
      current.agents.push(value.trim() === '*' ? '*' : (value.match(/^[a-z_-]+/i)?.[0] ?? '').toLowerCase());
      lastWasAgent = true;
      continue;
    }
    lastWasAgent = false;
    if (field === 'sitemap') sitemaps.push(value);
    else if ((field === 'allow' || field === 'disallow') && current) current.rules.push({ allow: field === 'allow', pattern: value });
  }
  return { groups, sitemaps };
}

const patternMatches = (pattern: string, path: string) => {
  const anchored = pattern.endsWith('$');
  const body = (anchored ? pattern.slice(0, -1) : pattern).split('*').map((s) => s.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('.*');
  return new RegExp(`^${body}${anchored ? '$' : ''}`).test(path);
};

/**
 * Google's robots.txt rule: the groups naming this crawler's product token apply (merged),
 * else the * groups;
 * within them the longest matching rule wins, allow on a tie; no match means allowed.
 */
export function robotsAllows(robots: { groups: RobotsGroup[] }, agent: string, pathWithQuery: string): boolean {
  const name = agent.toLowerCase();
  const specific = robots.groups.filter((g) => g.agents.includes(name));
  const groups = specific.length ? specific : robots.groups.filter((g) => g.agents.includes('*'));
  let best: { allow: boolean; length: number } | null = null;
  for (const rule of groups.flatMap((g) => g.rules)) {
    if (!rule.pattern || !patternMatches(rule.pattern, pathWithQuery)) continue;
    if (!best || rule.pattern.length > best.length || (rule.pattern.length === best.length && rule.allow)) best = { allow: rule.allow, length: rule.pattern.length };
  }
  return best?.allow ?? true;
}

/** Every canonical a page declares: <link rel="canonical"> in head and body, and HTTP Link headers. */
export function canonicalsOf(html: string, linkHeader: string | null) {
  const links = named(elementsOf(html), 'link').filter((e) => relHas(e, 'canonical'));
  const head = links.filter((e) => e.inHead).map((e) => e.attrs.href ?? '');
  const body = links.filter((e) => !e.inHead).map((e) => e.attrs.href ?? '');
  const header = [...(linkHeader ?? '').matchAll(/<([^>]+)>\s*;[^,]*\brel\s*=\s*"?canonical"?/gi)].map((m) => m[1]);
  return { head, body, header };
}

/** Problems with a page's canonical against the URL it should declare (an absolute https URL). */
export function canonicalProblems(found: ReturnType<typeof canonicalsOf>, expected: string): string[] {
  const problems: string[] = [];
  if (found.head.length !== 1) problems.push(`expected one canonical in <head>, found ${found.head.length}`);
  if (found.body.length) problems.push(`canonical outside <head>: ${found.body.join(', ')}`);
  for (const href of [...found.head, ...found.header]) {
    if (!/^https:\/\//i.test(href)) problems.push(`canonical is not absolute https: ${href}`);
    else if (new URL(href).href !== new URL(expected).href) problems.push(`canonical ${href} differs from ${expected}`);
  }
  return problems;
}

/** hreflang pairs in order (HTML: <head> links; sitemap XML: xhtml:link), so duplicates stay visible. */
export function hreflangPairs(source: string, { xml = false } = {}): [string, string][] {
  return named(elementsOf(source, { xml }), xml ? 'xhtml:link' : 'link')
    .filter((e) => (xml || e.inHead) && relHas(e, 'alternate') && e.attrs.hreflang)
    .map((e) => [e.attrs.hreflang, new URL(e.attrs.href).href]);
}

export const duplicateCodes = (pairs: [string, string][]) =>
  pairs.map(([code]) => code).filter((code, i, all) => all.indexOf(code) !== i);
