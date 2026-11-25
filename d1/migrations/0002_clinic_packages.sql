-- International clinic packages (owner-approved 2026-11-25), priced in USD.
-- Shown on /sg /ae /au /nz /ie /uk only; India pages list INR rows only.
-- Wording and inclusions are editable in Admin > Services.

INSERT INTO services (id, name, slug, description, includes, excludes, delivery_time, billing_type, base_price, currency, sort_order) VALUES
('a1d0c0de-0000-4000-8000-000000000750', 'Enquiry Stack Setup', 'enquiry-stack-setup',
 'Your clinic enquiry page, ad account, tracking and first campaign, built once.',
 'Clinic enquiry page with WhatsApp, call and form buttons | Meta ad account and pixel setup | First Facebook and Instagram campaign | Ad images for two treatments | Tracking for every enquiry',
 'Ad spend (paid by the clinic directly to Meta)', 'Live in 7 days', 'one_time', 750, 'USD', 101),
('a1d0c0de-0000-4000-8000-000000000500', 'Core', 'clinic-core',
 'One treatment campaign run for you every month.',
 'One campaign managed | Fresh ad images every month | Enquiry tracking | Monthly plain report',
 'Ad spend (paid by the clinic directly to Meta) | Lock-in: none, cancel any month', 'Monthly', 'monthly', 500, 'USD', 102),
('a1d0c0de-0000-4000-8000-000000000800', 'Pro', 'clinic-pro',
 'Up to three treatment campaigns, tested and improved every week.',
 'Up to three campaigns managed | Fresh ad images every two weeks | Enquiry tracking by treatment | Weekly written update and monthly report',
 'Ad spend (paid by the clinic directly to Meta) | Lock-in: none, cancel any month', 'Monthly', 'monthly', 800, 'USD', 103);

-- Approximate local currency per 1 USD, shown next to USD prices. Edit in Admin > Settings.
INSERT INTO settings (key, value) VALUES ('fx_rates', 'SGD=1.30,AED=3.67,AUD=1.53,NZD=1.70,EUR=0.86,GBP=0.75');
