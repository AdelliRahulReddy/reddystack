-- One simple price list (owner's word 2026-12-04): landing page ₹5,999,
-- business website ₹19,999, SEO ₹9,999 a month, Meta ads ₹14,999 a month.
-- Automations, the content dashboard and anything else are a custom quote.
-- Nothing is deleted: rows are switched off, so old quotes keep their links.
-- Country hub prices (AED, GBP, SGD, USD, CAD) live in src/content/countryHubs.ts,
-- because the currency column only allows INR and USD.

-- The two landing pages become one; the slug stays so old links and quotes still match.
UPDATE services SET name = 'Landing page', base_price = 5999, delivery_time = '5-7 days',
  description = 'One fast page with one job: turn visitors into enquiries.',
  includes = 'Headline + offer + WhatsApp/call/form buttons + every enquiry sent to your phone + SEO basics + speed optimisation + one round of small text changes within 7 days',
  excludes = 'Content dashboard (custom quote); multi-page site',
  updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
  WHERE slug = 'landing-page-basic';
UPDATE services SET name = 'Business website',
  description = 'A full website for your business: home, services, about, contact and more.',
  includes = 'Up to 5 pages + enquiry form + WhatsApp and call buttons + every enquiry sent to your phone + basic SEO',
  excludes = 'Content dashboard and booking system (custom quote)',
  updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
  WHERE slug = 'website';
UPDATE services SET base_price = 9999, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE slug = 'seo';
UPDATE services SET base_price = 14999,
  includes = 'Campaign setup + ad images + weekly optimisation + weekly written report',
  updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
  WHERE slug = 'meta-ads';

-- Switched off: the second landing page, the admin panel (now a custom quote),
-- the retired clinic packages and the 7 day enquiry plan.
UPDATE services SET is_active = 0, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
  WHERE slug IN ('landing-page-nextjs', 'admin-panel', 'enquiry-stack-setup', 'clinic-core', 'clinic-pro');
UPDATE bundles SET is_active = 0, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE slug = 'enquiry-sprint';

-- service_options has no on/off switch: the landing page's dashboard add-on moves under
-- the switched-off Next.js row, so the calculator stops showing it and old quotes keep it.
UPDATE service_options SET service_id = '838d6d33-4340-4071-b2dc-53298150c61f'
  WHERE id = 'c6f458d9-3b9d-45c7-a8cc-018a0d853419';

-- Rollback (run by hand to restore the 2026-12-04 morning values):
-- UPDATE services SET name = 'Landing page (Basic)', base_price = 3999, delivery_time = '3-5 days', description = 'One page, one job: turn visitors into enquiries.', includes = 'Headline + offer + WhatsApp/call/form buttons + tracking setup + Google Business Profile link + one round of small text changes within 7 days', excludes = 'Dashboard; multi-page site' WHERE slug = 'landing-page-basic';
-- UPDATE services SET name = 'Website (multi-page)', description = 'Full website for your business: home, services, about, contact and more.', includes = 'Up to 6 pages + enquiry form + WhatsApp buttons + basic SEO', excludes = 'Admin panel; booking system' WHERE slug = 'website';
-- UPDATE services SET base_price = 8999 WHERE slug = 'seo';
-- UPDATE services SET base_price = 9999, includes = 'Campaign setup + image creatives + weekly async optimisation + plain report' WHERE slug = 'meta-ads';
-- UPDATE services SET is_active = 1 WHERE slug IN ('landing-page-nextjs', 'admin-panel', 'enquiry-stack-setup', 'clinic-core', 'clinic-pro');
-- UPDATE bundles SET is_active = 1 WHERE slug = 'enquiry-sprint';
-- UPDATE service_options SET service_id = '62ec7aef-b8a3-4fb4-b5f9-dc055a43323d' WHERE id = 'c6f458d9-3b9d-45c7-a8cc-018a0d853419';
