# Market SEO plan: keyword map, URL decisions, overlap audit

Written 2026-12-03 (batch 5c) from the code at commit c489a71 and the local
Worker preview. Nothing here is measured from Google: every demand and
competition cell is **MISSING** until the owner exports the data named in it.
Do not fill a cell from memory or general knowledge.

## 1. Keyword-to-URL map (six markets)

How to read it:
- **Candidate queries** are our guesses at how a buyer searches. They are
  hypotheses to test, not data.
- **Intent** is our judgement of the candidate query (commercial = comparing
  providers, transactional = ready to hire).
- **Demand** needs: Google Ads Keyword Planner, location = that country,
  language = English, "Avg. monthly searches" for each candidate query.
- **Competition** needs: Keyword Planner "Top of page bid" range for the same
  queries, plus a look at the first results page on that country's Google
  (google.ae, google.co.uk, google.com.sg, google.com, google.ca, google.co.in)
  from that country (Keyword Planner or a rank tracker; a search from India
  shows Indian results).
- **Our current visibility** needs: Search Console > Performance, filtered by
  country, last 3 months (queries and pages).
- **Owning URL** is the page that should rank. A country hub covers all its
  services until a dedicated `/<country>/<service>` page earns its place
  (demand shown, plus a useful local offer). Turning one on = set
  `page: true` in `src/data/MarketConfig.ts` and write its copy.

| Market | Service | Candidate queries (unverified) | Intent | Demand | Competition | Our visibility | Owning URL (proposed) |
|---|---|---|---|---|---|---|---|
| India | Website development | website development company india, website design for small business india, landing page developer | Commercial / transactional | MISSING (Keyword Planner, India) | MISSING | MISSING (Search Console, India) | `/website-development` (rupee pages); `/in` for brand + "agency" queries |
| India | SEO setup | seo services for small business india, local seo services | Commercial | MISSING | MISSING | MISSING | `/seo-services` |
| India | Enquiry automation | whatsapp automation for business, whatsapp auto reply for business | Commercial | MISSING | MISSING | MISSING | `/service/business-automation` today (slug has "ai"; see section 3) |
| India | Meta ads (India only) | facebook ads agency india, meta ads specialist | Commercial | MISSING | MISSING | MISSING | `/service/meta-ads` |
| UAE | Website development | web design dubai, website development company dubai, web developer abu dhabi | Transactional | MISSING (Keyword Planner, UAE) | MISSING | MISSING (Search Console, UAE) | `/ae` (hub) |
| UAE | SEO setup | seo services dubai, seo company uae | Commercial | MISSING | MISSING | MISSING | `/ae` |
| UAE | Enquiry automation | whatsapp automation dubai, whatsapp business automation uae | Commercial | MISSING | MISSING | MISSING | `/ae` |
| UK | Website development | web design for small business uk, website developer london, freelance web developer uk | Transactional | MISSING (Keyword Planner, UK) | MISSING | MISSING (Search Console, UK) | `/uk` (hub) |
| UK | SEO setup | seo services uk small business, local seo uk | Commercial | MISSING | MISSING | MISSING | `/uk` |
| UK | Enquiry automation | lead capture automation, whatsapp business automation uk | Commercial | MISSING | MISSING | MISSING | `/uk` |
| Singapore | Website development | web design singapore, website development singapore sme | Transactional | MISSING (Keyword Planner, Singapore) | MISSING | MISSING (Search Console, Singapore) | `/sg` (hub) |
| Singapore | SEO setup | seo agency singapore, seo services singapore | Commercial | MISSING | MISSING | MISSING | `/sg` |
| Singapore | Enquiry automation | whatsapp automation singapore, whatsapp business api singapore | Commercial | MISSING | MISSING | MISSING | `/sg` |
| US | Website development | web design for small business, small business website developer | Transactional | MISSING (Keyword Planner, US) | MISSING | MISSING (Search Console, US) | none: `/us` redirects to `/` until a hub is ready |
| US | SEO setup | seo services for small business | Commercial | MISSING | MISSING | MISSING | none yet |
| US | Enquiry automation | lead follow up automation small business | Commercial | MISSING | MISSING | MISSING | none yet |
| Canada | Website development | web design toronto, small business website canada | Transactional | MISSING (Keyword Planner, Canada) | MISSING | MISSING (Search Console, Canada) | none: `/ca` redirects to `/` until a hub is ready |
| Canada | SEO setup | seo services canada small business | Commercial | MISSING | MISSING | MISSING | none yet |
| Canada | Enquiry automation | whatsapp automation canada | Commercial | MISSING | MISSING | MISSING | none yet |

Choosing the order of markets (no market is first by default): once the data
is in, rank each market by (demand for the candidate queries) × (how well we
can serve it: time zone, payment, proof) ÷ (competition), then compare with
the enquiries the new tracking records per market (`enquiries.market`,
`channel`). Build or deepen hubs in that order.

## 2. /au, /nz and /ie (outside the six markets)

**Done 2026-12-03 (owner said yes, batch 5e):** the three pages were removed
and return 404; they left the sitemap and hreflang, and `MarketLandingPage`,
`ClinicMarkets.ts` and `marketServiceSchema` were deleted. The USD clinic
package rows stay in D1. The /au traffic and backlink check below was not
done (no Search Console export).

What the repository shows (Git history):

| URL | Live since | What it was | Internal links now | Traffic | Backlinks |
|---|---|---|---|---|---|
| `/au` | 2026-09-25 (old Vercel site) | General Australia market page until 2026-11-26, clinic page since | None (removed in batch 5b); still in sitemap and its own hreflang group | MISSING: Search Console (page = /au, 16 months) and Cloudflare Web Analytics | MISSING: Search Console > Links, top linked pages |
| `/nz` | 2026-11-26 | Clinic page only | None; in sitemap | MISSING (about one week live, so little is expected) | MISSING |
| `/ie` | 2026-11-26 | Clinic page only | None; in sitemap | MISSING (about one week live) | MISSING |

There is no equivalent replacement: we have no Australia, New Zealand or
Ireland offer, and redirecting a country page to the homepage is treated by
Google as a soft 404 anyway.

**Proposal (needs the owner's yes before any change):** remove the three pages
so they return 404 (or 410 through a small proxy rule), and in the same
release drop them from the sitemap, from `marketPlan`, and from hreflang;
then delete `MarketLandingPage`, `ClinicMarkets.ts` and `marketServiceSchema`
(their last consumers). Keep the USD clinic package rows in D1 (history; no
destructive change). Exception: if Search Console shows `/au` has real clicks
or links from other sites, decide on `/au` separately before removing it.

## 3. Overlapping and inconsistent service URLs

Measured on the local preview (status, canonical, sitemap). Merges are
proposals only: none has Search Console evidence yet.

| Group | URLs | What we see | Proposal | Evidence needed |
|---|---|---|---|---|
| Services overview | `/service` (in sitemap, parent of `/service/*`), `/services` (header nav, rupee prices, **not in sitemap**) | Two indexable overview pages with self canonicals | Keep one as the overview, 301 the other to it | Search Console clicks and impressions for each |
| Work | `/portfolio` (in sitemap), `/works` (header nav, **not in sitemap**) | Both titled "Work & Proof" | Keep one, 301 the other | Same |
| Cheap website | `/affordable-website-development`, `/affordable-website-development-for-startups`, `/website-development-under-10000` | Same buyer intent (low budget, India) | Merge into one page if queries overlap | Queries each page gets in Search Console |
| Website | `/website-development`, `/service/seo-websites`, `/landing-page-development-for-lead-generation`, `/website-redesign-services` | Related but distinct intents | Keep unless Search Console shows them competing for the same queries | Same |
| Apps and MVPs | `/app-development`, `/service/applications`, `/custom-web-application-development-services`, `/mvp-development-for-startup-founders`, `/service/mvp-builds` | Two pairs with near-identical intent; not among the main services | Owner to confirm these are still offered; if yes, one page per intent | Owner decision, then Search Console |
| Words in URLs | 14 sitemap URLs: `/service/business-automation`, `/service/ugc-videos`, `/blog/automations-small-teams-can-actually-use`, `/blog/ugc-videos` and its 10 guides | The visible text never says "AI" (checked on the preview), but these URLs do | Rename with 301s (e.g. `/service/whatsapp-automation`) | None needed for the rule; check Search Console before moving pages that rank |
| Sitemap gaps | `/services`, `/works`, `/process`, `/faq`, `/calculator` | Indexable, linked from the header, missing from the sitemap | Add `/process`, `/faq`, `/calculator` now; add `/services` and `/works` after the two merges above | None for the three; merges first for the other two |

## Owner exports that unblock all of the above

1. Google Ads Keyword Planner, for each of the six countries, the candidate
   queries in section 1 (CSV).
2. Search Console > Performance, last 16 months: queries and pages, split by
   country (CSV), and > Links: top linked pages.
3. Cloudflare dashboard > Web Analytics (or Workers analytics): visits to
   `/au`, `/nz`, `/ie` since 2026-11-26.
No passwords or account access needed: exported files are enough.
