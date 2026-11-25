import { SETTING_KEYS, type AppSettings, type Setting, type SettingKey } from '@/types/database';
import { type Db, now, run, selectAll } from './db';

import { DEFAULT_SETTINGS } from './settingsDefaults';

export { DEFAULT_SETTINGS };

export async function getSettings(client: Db | null): Promise<AppSettings | null> {
  const data = await selectAll<Setting>(client, 'settings_fetch', 'SELECT * FROM settings');
  if (!data) return null;
  const map = new Map(data.map((row) => [row.key, row.value]));
  return {
    whatsapp_number: map.get('whatsapp_number') ?? DEFAULT_SETTINGS.whatsapp_number,
    email: map.get('email') ?? DEFAULT_SETTINGS.email,
    advance_percent: Number(map.get('advance_percent') ?? DEFAULT_SETTINGS.advance_percent),
    guarantee_text: map.get('guarantee_text') ?? DEFAULT_SETTINGS.guarantee_text,
    fx_rates: map.get('fx_rates') ?? DEFAULT_SETTINGS.fx_rates,
  };
}

/** Upserts one settings row (key/value). Admin only. */
export async function saveSetting(client: Db | null, key: SettingKey, value: string): Promise<boolean> {
  if (!SETTING_KEYS.includes(key)) return false;
  const changed = await run(
    client,
    'setting_save',
    'INSERT INTO settings (id, key, value) VALUES (?, ?, ?) ON CONFLICT (key) DO UPDATE SET value = excluded.value, updated_at = ?',
    [crypto.randomUUID(), key, value, now()],
  );
  return changed === 1;
}
