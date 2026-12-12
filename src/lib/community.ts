export const reportReasons = ['Spam', 'Harassment', 'Inappropriate sketch', 'Private information', 'Other'];
export const topics = ['Design', 'Development', 'Learning'] as const;
export type Topic = typeof topics[number];
export type Stroke = { ink: number; points: number[] };
export type Entry = { id: string; name: string; topic: Topic; message: string; drawing: string; profile?: string; trusted?: number };
export type Lesson = { slug: string; topic: Topic; title: string; prompt: string; exercise: string; url: string; resource: string };
export const inks = ['#faf8f2', '#b5b6ff', '#96e5cc', '#ffe18c'];
export const maxPoints = 2400;

export function parsePost(body: unknown) {
  if (!body || typeof body !== 'object') return null;
  const { name, message, topic, drawing } = body as Record<string, unknown>;
  if (typeof name !== 'string' || typeof message !== 'string' || !name.trim() || name.length > 32 ||
    !message.trim() || message.length > 240 || !topics.some(t => t === topic) ||
    !Array.isArray(drawing) || drawing.length > 60) return null;
  const strokes: Stroke[] = [];
  let count = 0;
  for (const line of drawing) {
    if (!line || !Number.isInteger(line.ink) || line.ink < 0 || line.ink >= inks.length ||
      !Array.isArray(line.points) || !line.points.length || line.points.length % 2 ||
      line.points.some((n: unknown, i: number) => typeof n !== 'number' || !Number.isInteger(n) || n < 0 || n > (i % 2 ? 240 : 400))) return null;
    count += line.points.length / 2;
    if (count > maxPoints) return null;
    strokes.push({ ink: line.ink, points: line.points });
  }
  return { name: name.trim(), message: message.trim(), topic: topic as Topic, drawing: JSON.stringify(strokes) };
}

export type Update = { title: string; link: string; source: string; date: number };
export function parseUpdates(xml: string, source: string, hosts: string[]): Update[] {
  const items: Update[] = [];
  for (const item of xml.split(/<item(?:\s[^>]*)?>/).slice(1, 25)) {
    const field = (key: string) => item.split('<' + key + '>')[1]?.split('</' + key + '>')[0]
      ?.trim().replace(/^<!\[CDATA\[([\s\S]*)\]\]>$/, '$1').replaceAll('&amp;', '&').replaceAll('&#8217;', '’').replaceAll('&quot;', '"');
    const title = field('title');
    const link = field('link');
    const date = Date.parse(field('pubDate') ?? '');
    if (!title || /\bAI\b/i.test(title) || !link || !Number.isFinite(date) || !URL.canParse(link)) continue;
    const url = new URL(link);
    if (url.protocol !== 'https:' || !hosts.includes(url.hostname) || url.username || url.password) continue;
    items.push({ title: title.slice(0, 180), link, source, date });
  }
  return items.sort((a,b) => b.date - a.date).slice(0, 4);
}

const publishers = new Set(['blog.google','github.blog','blog.github.com','openai.com',
  'smashingmagazine.com','www.smashingmagazine.com','blog.cloudflare.com','developer.chrome.com']);

export function readable(item: Update) {
  if (!item || typeof item.title !== 'string' || typeof item.source !== 'string' ||
    !Number.isFinite(item.date) || typeof item.link !== 'string' || !URL.canParse(item.link)) return false;
  const url = new URL(item.link);
  return url.protocol === 'https:' && !url.username && !url.password && publishers.has(url.host);
}

export function uniqueUpdates(items: Update[]) {
  const titles = new Set<string>();
  const links = new Set<string>();
  return items.sort((a,b) => b.date-a.date).filter(item => {
    if (!readable(item)) return false;
    const title = item.title.toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
    const url = new URL(item.link);
    const path = url.host + url.pathname.replace(/\/$/,'');
    if (!title || titles.has(title) || links.has(path)) return false;
    titles.add(title);
    links.add(path);
    return true;
  });
}

export function subject(item: Update) {
  if (item.source === 'Smashing Magazine') return 'Design';
  if (item.source === 'Google' || item.source === 'OpenAI' || /copilot|gemini|model|agent/i.test(item.title)) return 'Models';
  if (item.source === 'GitHub' || /tools?|debug|extension/i.test(item.title)) return 'Tools';
  return 'Development';
}

export function digest(items: Update[], asOf:number) {
  const chosen: Update[] = [];
  const recent = items.filter(item => item.date <= asOf && asOf - item.date < 86400000);
  for (const item of recent) if (!chosen.some(i => i.source === item.source)) chosen.push(item);
  return [...chosen, ...recent.filter(item => !chosen.includes(item))].slice(0,5);
}

export function recommended(items: Update[], saved: Update[]) {
  const score = (item:Update) => saved.reduce((n,s) =>
    n + Number(s.source === item.source) + Number(subject(s) === subject(item)),0);
  return items.filter(item => !saved.some(s => s.link === item.link)).sort((a,b) => score(b)-score(a) || b.date-a.date);
}
