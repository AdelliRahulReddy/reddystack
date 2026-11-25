import type { SiteContent } from '@/types/database';
import { type Db, now, run, selectAll } from './db';

// site_content holds one row per section (section is UNIQUE): title + body.
export const SITE_CONTENT_SECTIONS = ['hero', 'positioning'] as const;
export type SiteContentSection = (typeof SITE_CONTENT_SECTIONS)[number];

export async function getSiteContent(client: Db | null, section: SiteContentSection): Promise<SiteContent | null> {
  const rows = await selectAll<SiteContent>(
    client,
    'site_content_fetch',
    'SELECT * FROM site_content WHERE section = ? AND is_shown = 1',
    [section],
    ['is_shown'],
  );
  return rows?.[0] ?? null;
}

/** Admin: every section row, including hidden ones. */
export async function listAllSiteContent(client: Db | null): Promise<SiteContent[] | null> {
  return selectAll<SiteContent>(client, 'site_content_list', 'SELECT * FROM site_content ORDER BY section', [], ['is_shown']);
}

export type HeroContent = {
  title: string;
  body: string;
};

/** The two fields the home hero renders, from the 'hero' section row. */
export function buildHeroContent(row: SiteContent | null): HeroContent {
  return {
    title: row?.title ?? '',
    body: row?.body ?? '',
  };
}

export type SiteContentInput = {
  title: string;
  body: string;
  is_shown?: boolean;
};

/** Upserts one section row by its UNIQUE section. Admin only. */
export async function saveSiteContent(client: Db | null, section: SiteContentSection, input: SiteContentInput): Promise<boolean> {
  if (!SITE_CONTENT_SECTIONS.includes(section)) return false;
  const changed = await run(
    client,
    'site_content_save',
    `INSERT INTO site_content (id, section, title, body, is_shown) VALUES (?, ?, ?, ?, ?)
     ON CONFLICT (section) DO UPDATE SET title = excluded.title, body = excluded.body, is_shown = excluded.is_shown, updated_at = ?`,
    [crypto.randomUUID(), section, input.title, input.body, input.is_shown === false ? 0 : 1, now()],
  );
  return changed === 1;
}
