import 'server-only';
import { getDb, selectAll } from './db';
import { uniqueUpdates, parseUpdates, type Entry, type Lesson } from './community';

export const localCommunity = process.env.NODE_ENV === 'development' &&
  !!process.env.REDDYSTACK_LOCAL_PREVIEW_CONFIG;

// India midnight for daily picks and Monday midnight for weekly briefs.
export function builderCalendar() {
  const day = Math.floor((Date.now() + 330 * 60000) / 86400000);
  return {day, week: Math.floor((day + 3) / 7)};
}

export async function lessons() {
  return selectAll<Lesson>(await getDb(), 'lessons', 'SELECT * FROM community_lessons ORDER BY rowid');
}

export async function entries(page: number, profile = '') {
  return selectAll<Entry>(await getDb(), 'community',
    "SELECT id,name,topic,message,drawing,profile,trusted FROM community_visible WHERE (?='' OR profile=?) ORDER BY approved_at DESC,id LIMIT 13 OFFSET ?", [profile,profile,page * 12]);
}

export async function leaders(month: boolean) {
  const since = month ? new Date(Date.now() - 30 * 86400000).toISOString() : '';
  return selectAll<{ name: string; profile: string; trusted: number; total: number; place: number }>(await getDb(), 'ranks', `
    WITH ranked AS (
      SELECT name, profile, trusted, author_key, approved_at,
        row_number() OVER (PARTITION BY author_key ORDER BY approved_at DESC, id) AS latest,
        count(*) OVER (PARTITION BY author_key) AS total
      FROM community_visible WHERE approved_at >= ?
    )
    SELECT name,profile,trusted,total,rank() OVER (ORDER BY total DESC) AS place FROM ranked WHERE latest=1
    ORDER BY total DESC,approved_at,name LIMIT 25`, [since]);
}

async function readFeed(source: string, url: string, hosts: string[]) {
  try {
    const response = await fetch(url, { next: { revalidate: 1800 }, signal: AbortSignal.timeout(3500) });
    if (response.ok) return parseUpdates(await response.text(), source, hosts);
  } catch { /* A missing feed must not block the studio lessons. */ }
  return [];
}

export async function updates() {
  const feeds = await Promise.all([
    readFeed('OpenAI', 'https://openai.com/news/rss.xml', ['openai.com']),
    readFeed('Smashing Magazine', 'https://www.smashingmagazine.com/feed/', ['smashingmagazine.com','www.smashingmagazine.com']),
    readFeed('Cloudflare', 'https://blog.cloudflare.com/rss/', ['blog.cloudflare.com']),
    readFeed('Chrome', 'https://developer.chrome.com/blog/feed.xml', ['developer.chrome.com']),
    readFeed('Google', 'https://blog.google/technology/ai/rss/', ['blog.google']),
    readFeed('GitHub', 'https://github.blog/changelog/feed/', ['github.blog', 'blog.github.com']),
  ]);
  return { news: uniqueUpdates(feeds.flat()), asOf: Date.now() };
}
