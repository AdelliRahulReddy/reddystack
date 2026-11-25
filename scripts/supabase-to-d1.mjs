// One-time move of the live data from Supabase into Cloudflare D1.
//
// 1. In Supabase > SQL editor, run scripts/supabase-export.sql and copy the
//    single result cell into a file, e.g. supabase-export.json (keep it out of Git).
// 2. node scripts/supabase-to-d1.mjs supabase-export.json d1-import.sql
// 3. npx wrangler d1 execute reddystack --remote --file d1-import.sql
//
// Run after the D1 migrations (npx wrangler d1 migrations apply reddystack --remote).

import { readFileSync, writeFileSync } from 'node:fs';

const TABLES = {
  services: ['id', 'name', 'slug', 'description', 'includes', 'excludes', 'delivery_time', 'billing_type', 'base_price', 'is_active', 'sort_order', 'created_at', 'updated_at'],
  service_options: ['id', 'service_id', 'option_name', 'extra_price', 'description', 'created_at', 'updated_at'],
  bundles: ['id', 'name', 'slug', 'description', 'fixed_price', 'guarantee_text', 'is_active', 'created_at', 'updated_at'],
  quotes: ['id', 'enquiry_id', 'total_one_time', 'total_monthly', 'ad_spend_estimate', 'items_summary', 'whatsapp_sent', 'created_at', 'updated_at'],
  enquiries: ['id', 'name', 'business_name', 'phone', 'email', 'service_interest', 'message', 'source', 'quote_id', 'status', 'notes', 'follow_up_date', 'created_at', 'updated_at'],
  quote_items: ['id', 'quote_id', 'service_id', 'option_id', 'price', 'created_at'],
  works: ['id', 'title', 'work_type', 'client_name', 'description', 'image_url', 'link', 'is_shown', 'sort_order', 'created_at', 'updated_at'],
  faqs: ['id', 'question', 'answer', 'is_shown', 'sort_order', 'created_at', 'updated_at'],
  site_content: ['id', 'section', 'title', 'body', 'is_shown', 'created_at', 'updated_at'],
  settings: ['id', 'key', 'value', 'created_at', 'updated_at'],
};
const TIMESTAMPS = new Set(['created_at', 'updated_at']);

export function sqlValue(value, column) {
  if (value === null || value === undefined) return 'NULL';
  if (typeof value === 'boolean') return value ? '1' : '0';
  if (typeof value === 'number') return Number.isFinite(value) ? String(value) : 'NULL';
  // Same ISO shape as rows D1 writes itself, so date sorting stays correct.
  const text = TIMESTAMPS.has(column) && !Number.isNaN(Date.parse(value)) ? new Date(value).toISOString() : String(value);
  return `'${text.replace(/'/g, "''")}'`;
}

export function toSql(data) {
  const lines = ['PRAGMA defer_foreign_keys = true;'];
  for (const [table, columns] of Object.entries(TABLES)) {
    const rows = data[table] ?? [];
    for (const row of rows) {
      const values = columns.map((c) => sqlValue(row[c], c)).join(', ');
      const conflict = table === 'settings' ? ' ON CONFLICT (key) DO UPDATE SET value = excluded.value' : '';
      lines.push(`INSERT INTO ${table} (${columns.join(', ')}) VALUES (${values})${conflict};`);
    }
    lines.push(`-- ${table}: ${rows.length} rows`);
  }
  // Owner decisions 2026-11-25: no "Sprint" label and no "AI" wording on the public site.
  lines.push("UPDATE bundles SET name = '7 day enquiry plan' WHERE slug = 'enquiry-sprint';");
  lines.push("UPDATE works SET description = replace(description, ' built with AI', '') WHERE description LIKE '%built with AI%';");
  const skipped = Object.keys(data).filter((t) => !(t in TABLES) && (data[t] ?? []).length > 0);
  if (skipped.length) lines.push(`-- NOT MOVED (no table in D1): ${skipped.map((t) => `${t} (${data[t].length})`).join(', ')}`);
  return lines.join('\n') + '\n';
}

if (process.argv[1]?.endsWith('supabase-to-d1.mjs')) {
  const [file, out = 'd1-import.sql'] = process.argv.slice(2);
  if (!file) {
    console.error('Usage: node scripts/supabase-to-d1.mjs supabase-export.json d1-import.sql');
    process.exit(1);
  }
  // Written as UTF-8 by Node (PowerShell's > would write UTF-16, which wrangler cannot read).
  writeFileSync(out, toSql(JSON.parse(readFileSync(file, 'utf8'))));
  console.log(`Wrote ${out}`);
}
