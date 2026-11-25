-- Paste into Supabase > SQL editor and Run. Copy the one cell it returns into
-- supabase-export.json, then follow scripts/supabase-to-d1.mjs.
-- Includes the 7 unused tables only so the import can warn if any hold data.
select json_build_object(
  'services',        (select coalesce(json_agg(t), '[]') from services t),
  'service_options', (select coalesce(json_agg(t), '[]') from service_options t),
  'bundles',         (select coalesce(json_agg(t), '[]') from bundles t),
  'quotes',          (select coalesce(json_agg(t), '[]') from quotes t),
  'enquiries',       (select coalesce(json_agg(t), '[]') from enquiries t),
  'quote_items',     (select coalesce(json_agg(t), '[]') from quote_items t),
  'works',           (select coalesce(json_agg(t), '[]') from works t),
  'faqs',            (select coalesce(json_agg(t), '[]') from faqs t),
  'site_content',    (select coalesce(json_agg(t), '[]') from site_content t),
  'settings',        (select coalesce(json_agg(t), '[]') from settings t),
  'clients',         (select coalesce(json_agg(t), '[]') from clients t),
  'orders',          (select coalesce(json_agg(t), '[]') from orders t),
  'client_reports',  (select coalesce(json_agg(t), '[]') from client_reports t),
  'testimonials',    (select coalesce(json_agg(t), '[]') from testimonials t),
  'pages_seo',       (select coalesce(json_agg(t), '[]') from pages_seo t),
  'keywords',        (select coalesce(json_agg(t), '[]') from keywords t),
  'stats_daily',     (select coalesce(json_agg(t), '[]') from stats_daily t)
) as export;
