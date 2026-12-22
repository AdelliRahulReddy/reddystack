# ReddyStack — PRD (Product Requirements Document)

## What this is
The rebuilt reddystack.com: a founder-led growth-marketing studio website for
Indian businesses, plus its admin panel. One product, two faces: the public
site that sells, and the admin panel that controls it. Both read ONE database
(Cloudflare D1) — the site never stores its own copy of prices, services or works.

## Who it is for
- Buyer: an Indian local/service business owner who wants enquiries
  (WhatsApp chats, calls, Instagram DMs, form fills — whichever door their
  customers use). India-wide; Hyderabad is home ground, not a limit.
- Owner: Adelli Rahul Reddy, one person, night-shift job, a few async hours
  a day. Everything must be runnable by him alone.

## The offer (locked by Founder Skill steps 1–2 + owner decisions)
- Positioning (owner's word 2026-12-03): "Websites, SEO, Meta ads and
  automation that bring you enquiries", for B2B and D2C businesses in India.
  (Was: "Enquiry stack for Indian businesses".) The clinic offer abroad was
  retired on 2026-12-03: /ae, /us, /uk, /ca and /sg are country hubs selling the same four
  packages as India, priced in each local currency (owner's list 2026-12-23). Since batch 4 (2026-12-03) the India offer with rupee
  prices lives on /in; "/" is the global homepage with no single-country
  prices ("Fixed quote before we start") and links to each published country.
- Service order everywhere (owner's word 2026-12-23): SEO first, then
  development (landing page, business website), then Meta ads.
- Price list (owner's word 2026-12-23; the Enquiry Sprint lead box stays
  switched off in D1): SEO ₹12,999/month; Landing page ₹7,999 one time (keep
  it under ₹10,000, /website-development-under-10000 depends on it); Business
  website (up to 5 pages) ₹24,999 one time; Meta ads management ₹14,999/month (ad images and weekly report included; ad spend paid directly
  to Meta). WhatsApp, call and form buttons with every enquiry sent to the
  phone come free with every website. Automations, the content dashboard and
  anything else are a custom quote.
- Country hub prices (SEO a month / landing page / website / Meta ads a
  month): US $349, $249, $699, $349; Canada C$479, C$349, C$899, C$479; UK
  £249, £199, £499, £279; UAE AED 1,299, AED 899, AED 2,499, AED 1,299;
  Singapore S$449, S$329, S$799, S$449 (src/content/countryHubs.ts).
- Prices rise after 3–5 real client works with showable results.
- No AI video (no budget for paid AI video tools).

## Public site (live)
Home, Services (public prices), Calculator, Works, Process, FAQ, Contact.
Enquiry form + WhatsApp button on every page. Calculator creates a quote +
enquiry in the database and offers WhatsApp send. Works are split into
"Client work" (ReelsXpress, Manamantha) and "Portfolio" (Asli, demos) —
never mixed, never relabelled.

## ReddyStack Builders
Builders at /community helps developers and designers learn, try tools and share
work. Discover, Learn, Tools and Wall have distinct purposes. Keep the Studio
sales journey separate. Visitors can return to Studio through a clear link.

## Admin panel (live, /admin, owner only)
Dashboard counts; services + options + prices editing; enquiries pipeline
(new → contacted → quoted → won → lost) with notes + follow-up date; works
manager; site content + FAQ editing (CMS inside admin); settings editing.
Admin edits appear on the public site + calculator with no code change.

## Possible future builds (verify D1 schema before planning)
Client report portal UI, rank-tracking UI, visitor-analytics UI, payments /
invoices UI, blog engine.

## Success test (owner's word, not a feeling)
1. Change a price in admin → public site + calculator show the new price.
2. Submit a test enquiry + a test calculator quote → both appear in admin.
3. A stranger can read the site and answer: what it costs, what they get,
   and what happens after they pay — without calling anyone.
