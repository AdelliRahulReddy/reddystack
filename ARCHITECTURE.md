# ReddyStack — ARCHITECTURE

## Stack (Cloudflare migration, branch cloudflare-migration, 2026-11-25)
- Next.js 16.4 (App Router) + TypeScript, built for Cloudflare Workers with
  OpenNext (@opennextjs/cloudflare). One Worker serves public site + /admin.
- Database: Cloudflare D1 (SQLite) "reddystack", schema in d1/migrations.
  Binding `DB`. Builds read the real (remote) D1 so prebuilt pages carry live prices.
- Public pages are prebuilt HTML kept in R2 (bucket reddystack-cache). Every
  admin save calls revalidatePath('/', 'layout'): pages are marked stale in D1
  (table revalidations) and rebuilt by a Durable Object queue on the next visit.
- Admin login: Cloudflare Zero Trust Access in front of /admin and /api/admin/*
  (owner email only). Every admin page and API call also verifies the
  Cf-Access-Jwt-Assertion token itself (src/lib/access.ts), so skipping Access fails.
- Forms: Cloudflare rate limiter binding FORM_LIMITER (5 posts/min per IP).
- Business Check: `/api/business-check` sends only the public homepage URL to Google PageSpeed Insights using the server-only `PAGESPEED_API_KEY`. It uses the form rate limiter, keeps successful reports in a bounded per-instance cache for 30 minutes, and does not write to D1.
- Email: Cloudflare Email Sending through the ENQUIRY_EMAIL Worker binding. Images: served as uploaded (no resizer).
- Both domains have served the Cloudflare Worker since 2026-11-26. The
  Vercel and Supabase environment is retained for rollback only.
- Setup and dashboard steps: docs/CLOUDFLARE.md.

## Data flow (the sync rule)
Public pages and admin both read/write the same D1 tables. There is no second
copy of prices, services, works or content in code (country hub wording lives
in src/content/countryHubs.ts, with the hub prices in local currency: the D1
currency column allows only INR and USD). Intent pages that quote rupee prices
write `{price:<slug>}` in their text and load through src/lib/pricedIntentPage.ts,
so the figure always comes from D1.
Guides in src/data/seo-pages.json and the /service/[slug] pages fill the same tokens
from D1 (metadata stays token-free). Each hub's buyer answer (one priced example per
market) lives in src/content/hubFocus.ts, using the hub prices or, for /in, D1.
- Public reads: services, service_options, bundles, works, faqs, site_content, settings.
- Public writes: enquiries, quotes, quote_items (through /api/contact and /api/calculator only).
- Admin writes: /api/admin/<action> (src/app/api/admin/[action]/route.ts), Access-verified.

## Tables (10, d1/migrations/0001_init.sql)
services, service_options, bundles, quotes, enquiries, quote_items, works,
faqs, site_content, settings. Booleans are 0/1. Money is a whole number in the
row's currency: `currency` is INR (India pages, calculator) or USD (the old
clinic packages, kept as history; no public page shows them since the /au /nz
/ie pages were removed on 2026-12-03). settings.fx_rates holds approximate
local currency per 1 USD (now unused by public pages). The 7 unused Supabase tables and
admin_users were not moved (Access replaces admin_users).

Enquiry attribution (d1/migrations/0003_enquiry_attribution.sql, additive):
enquiries also store landing_page, source_page, market, channel and
utm_source/medium/campaign. The browser keeps the first page, a channel name
and UTM tags in sessionStorage (src/lib/attribution.ts, captured by
AttributionCapture in SiteChrome); /api/contact and /api/calculator re-check
every value with sanitizeAttribution. /api/contact also accepts `customIntents` (requests
with a page but no package, such as Google Ads) only from the allowlist in
src/lib/customIntents.ts, which sets the stored and emailed label on the server;
`?service=` links resolve there too (old seo-websites and seo-local-seo slugs map
to the website and SEO packages). The package calculator sends repeated
`service` keys. The form deduplicates resolved slugs and clears an untouched
generated estimate when its selection changes. A buyer's edited brief is retained.
For contact enquiries, `market` follows the explicit market, then the originating
offer's market, then the landing market. The original landing page, channel
and campaign remain available for acquisition reporting. The separate quote
endpoint retains its existing attribution order. Analytics:
only server-confirmed form sends (contact_form_submit, quote_form_submit) carry
event_category "lead"; WhatsApp, call and email taps are "contact_click".
Apply 0003 to the remote D1 before deploying code that writes these columns.

Markets (src/data/MarketConfig.ts, the one list for routes, sitemap and
hreflang): `marketPlan` holds the six hubs (in, ae, us, uk, ca, sg). The old
clinic pages /au, /nz, /ie were removed on 2026-12-03 and return 404. A hub renders only when `published`
(all six since 2026-12-04); a test fails if a published hub is redirected. hreflang groups are
built in src/data/MarketSeo.ts with src/lib/hreflang.ts: "/" + published hubs
(x-default "/"), the only hreflang group. Each published
hub has /<code>/[service] (shared src/components/country/MarketServicePage.tsx,
dynamicParams = false): only pairs with `page: true` build, every other pair
is a 404. The optional `pageSlugs` list lets several pages share one package.
The US routes cover home services, contractors and plumbers. The UAE routes
cover Dubai local SEO, Abu Dhabi website design and Dubai website costs. Their copy lives in
`src/content/marketPages.ts`. Each has a self-canonical URL and its own
service offer drawn from the hub prices. These distinct offers are outside
the country homepage hreflang group.

## Environments
- wrangler.jsonc: bindings and the Access vars (ACCESS_TEAM_DOMAIN, ACCESS_AUD, ADMIN_EMAIL).
- Studio contact validates and checks Turnstile before saving to D1. The
  enquiry ID doubles as the public reference and owner email reference.
  ENQUIRY_EMAIL sends the owner alert. CONTACT_TO_EMAIL overrides the inbox.
  A validated enquiry succeeds if D1 stores it or the email provider accepts
  the alert. Check contact_enquiry_insert_failed and contact_send_failed
  logs for partial failures by reference. A receipt is optional and requires
  both channels. No automatic email retry. Calculator saves use a single D1
  batch with links in both directions and no automatic owner email.
- Count unique website enquiry IDs and calculator quote IDs separately.
  The quote has a corresponding enquiry and counts once. Browser analytics
  deduplicate a repeated reference within a page session. Keep contact taps
  separate and exclude internal test records when calculating lead totals.
- Bare dev and build commands use remote D1. For isolated development set
  REDDYSTACK_LOCAL_PREVIEW_CONFIG to the absolute path of the ignored
  .wrangler/home-layout.json. For packaged tests follow the isolated
  build instructions in docs/HANDOVER-2026-12-13.md. A local Worker address
  alone does not establish that a build used local data.

## Folder map (checked against the real tree 2026-10-25)
- src/app: routes (public + admin). src/components: reusable UI.
  src/data: legacy hardcoded content for the old pages (new pages read
  the database, not this).
- src/lib: db.ts (D1 helper), access.ts (Access token check) + one query module per table group, with tests
  next to the code (src/lib/*.test.ts).
- src/types: shared types. src/styles, src/utils: styles + helpers.
- d1/migrations: the D1 schema (0001) and the USD clinic packages (0002).
  supabase/migrations: the old Postgres record, removed 2026-12-03 (still in Git history).
- scripts/supabase-export.sql + scripts/supabase-to-d1.mjs: the one-time data move.

## ReddyStack Builders (2026-12-13)

Discover lives at /community, Learn at ?view=learn and Tools at ?view=stack.
They have distinct canonical URLs in the sitemap. Wall and contributor rankings
use ?view=wall and ?view=leaders with noindex. Studio and Builders use separate
social cards generated by scripts/build-social-card.mjs.

The public /community page combines D1 practice briefs and six publisher feeds.
RSS is revalidated on demand every 30 minutes. An open, visible feed refreshes
on that interval. The Daily view covers 24 hours. Reading lists and preferences
stay on the device. No paid feed or external scheduler is configured.

The production release log records migrations 0006 through 0008 as applied.
Check actual schema and migration history before any future migration.
Never publish a local preview build.

The /api/community endpoint validates numeric stroke data, checks the alias
and note for spam, detects duplicate text and rendered sketches, and limits posts.
Low-risk text can publish automatically. Optional OPENAI_API_KEY enables
server-side text and PNG screening. Without the key, sketches remain private.
Provider failures and flags go to review. The loopback preview skips Turnstile.
Live deployment needs the existing Turnstile settings and rate limiter.
The wall supports guest cookies. Optional GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET
enable Google login with /api/community/account as the redirect path. Register
the full callback URL on each origin. New signed-in posts earn points separately
from guest activity. Sessions last 30 days. No Google email or token is stored.

The /admin/community page uses Access checks on reads and writes. Admins can
approve, hide, block, unblock, dismiss reports and award or remove badges.
Blocking excludes all posts and points for that identity. Guest blocks are
browser-specific and can be evaded by clearing cookies. Admin panels check
counts every minute while visible. Notifications and the digest stay on-site.
