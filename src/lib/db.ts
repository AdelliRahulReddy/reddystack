import { getCloudflareContext } from '@opennextjs/cloudflare';

export type Db = D1Database;

/**
 * The D1 database for this request (or for the build, when pages are
 * prebuilt). Returns null when the binding is missing, so pages fall back to
 * an honest "unavailable" state instead of crashing.
 */
export async function getDb(): Promise<Db | null> {
  try {
    return (await getCloudflareContext({ async: true })).env.DB ?? null;
  } catch (error) {
    // A build without the database would prebuild empty pages into the cache; fail loudly instead.
    if (process.env.NEXT_PHASE === 'phase-production-build') throw error;
    console.error('db_unavailable', { reason: error instanceof Error ? error.message : String(error) });
    return null;
  }
}

/** SQLite stores booleans as 0/1; turn the named columns back into true/false. */
export function withBooleans<T>(rows: Record<string, unknown>[], keys: string[]): T[] {
  return rows.map((row) => {
    const out = { ...row };
    for (const key of keys) if (key in out) out[key] = out[key] === 1 || out[key] === true;
    return out as T;
  });
}

/** Runs a SELECT and returns typed rows, or null on failure (logged). */
export async function selectAll<T>(
  db: Db | null,
  label: string,
  sql: string,
  binds: unknown[] = [],
  booleans: string[] = [],
): Promise<T[] | null> {
  if (!db) return null;
  try {
    const { results } = await db.prepare(sql).bind(...binds).all<Record<string, unknown>>();
    return withBooleans<T>(results ?? [], booleans);
  } catch (error) {
    console.error(`${label}_failed`, { reason: error instanceof Error ? error.message : String(error) });
    return null;
  }
}

/** Runs one write. Returns the number of rows changed, or -1 on failure (logged). */
export async function run(db: Db | null, label: string, sql: string, binds: unknown[] = []): Promise<number> {
  if (!db) return -1;
  try {
    const result = await db.prepare(sql).bind(...binds).run();
    return result.meta.changes ?? 0;
  } catch (error) {
    console.error(`${label}_failed`, { reason: error instanceof Error ? error.message : String(error) });
    return -1;
  }
}

export const now = () => new Date().toISOString();
