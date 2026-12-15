# Claude Phase 4 final review packet (15 December 2026)

## Codex handoff update, 15 December 2026

The original report below describes the handoff build. The later [Google baseline](STUDIO-PHASE-4-GROWTH-BASELINE.md), [URL inspections](STUDIO-PHASE-4-INDEXING.md) and [GA4 checks](STUDIO-PHASE-4-ANALYTICS.md) supersede its access blockers and earlier recommendations. WhatsApp is already an ordinary event. Market, landing page and form location already exist. No account changes were made. NoxTools required sign-in.

Codex removed a generalised Indian market-price claim, guarded comparison data when either fee is unavailable, restricted reporting parameters, aligned CTA attribution with the intended market and handled delayed analytics on first focus. See PROGRESS.md for the latest test evidence.

Status labels: MEASURED, IMPLEMENTED, VERIFIED LOCALLY, ESTIMATED, PROPOSED, DEFERRED, BLOCKED, REQUIRES FOUNDER APPROVAL.

## 1. Executive summary

- **BLOCKED: live data.** Chrome is signed in to a Google account without access to `sc-domain:reddystack.com` or GA4 `534642510`, and NoxTools showed its sign-in page. The anonymous PageSpeed Insights API returned 429 (quota). No metric in this packet was refreshed on 15 Dec; every figure is the saved evidence with its original date.
- **IMPLEMENTED and VERIFIED LOCALLY:** the India cost guide gained a package comparison, a role split, new FAQs and a labelled project example. Calculator links now preselect the matching package across the pricing cluster and articles. All six hubs got payment, time-zone and honest-proof FAQs, related links and price-led descriptions. The trust pages were reworked: what is real, how to get a written quote, and per-project "shows / does not show" panels. The founder entity was unified and `sameAs` limited to verified profiles. Hub `WebPage` schema was added and five schema/markup defects fixed. Two new GA4 funnel events were added with a PII filter on every event, and the Builders `gtag` call was guarded.
- **Not claimed:** any ranking, CTR, traffic, lead or speed improvement. Every metadata change is a hypothesis, to be re-read in Search Console about 28 days after deployment.
- Nothing was committed, pushed or deployed. No production data, Google setting or external account was touched. No email or enquiry was sent.

## 2. Git baseline and changed files

- Baseline: branch `dev`, HEAD `f3f64a9`, clean apart from untracked `.codex-attachments/` (not part of the candidate, do not stage).
- 41 tracked files modified (`git diff --stat`: about 570 insertions, 165 deletions) plus new files:
  - Code: `src/components/intent-pages/CostCompare.tsx`, `src/data/entitySeo.test.ts`, `src/data/phase4Content.test.ts`
  - Docs: `docs/STUDIO-PHASE-4-*.md` (7), `docs/content-drafts/phase-4/` (2 drafts), `docs/research/phase-4/` (live access log, URL inspection record, performance notes)
- Review the full list with `git status --short` and `git diff`. The areas by owner:
  - Pricing cluster and articles: `src/data/intentLandingPages/websitePlanning.ts`, `websiteBudgets.ts`, `IntentLandingPagesData.ts`, `how-much-does-a-website-cost-in-india/page.tsx`, `calculator/page.tsx`, `seo-pages.json`, `SeoContentPage.tsx`, `BlogPostsData.ts`, `blogPosts/webAndProductPosts.ts`, `BlogPostView.tsx`
  - Hubs, trust, technical SEO, entity: `src/content/countryHubs.ts`, `hubFocus.ts`, `src/components/country/*`, `MarketConfig.ts`, `MarketSeo.ts`, `siteConfig.ts`, `siteMetadata.ts`, `sitemap.ts`, `llms.txt/route.ts`, `in/page.tsx`, `works/page.tsx`, `portfolio/*`, `AboutView.tsx`, `ContactView.tsx`, `Portfolio*View.tsx`, `PortfolioProjectsData.ts`, `SiteFooter.tsx`, `navigation.ts`, `seoContent.ts`, `scripts/check-seo-routes.mjs`
  - Analytics: `gaEvents.ts`, `gaEvents.test.ts`, `GoogleAnalytics.tsx`, `ContactForm.tsx`, `HomeEnquiryForm.tsx`, `CalculatorQuoteForm.tsx`, `src/components/community/events.ts`

## 3. Live data accessed

None on 15 Dec. See `docs/research/phase-4/live/access-log.md`.

## 4. Live data unavailable (BLOCKED)

- Search Console: 7/28/90-day comparisons, query, page, country, device, appearance, query+page pairs, the Pages report, Sitemaps status and URL Inspection.
- GA4: users, engagement, channels, landing pages, events, and the key-event and created-event configuration.
- Semrush (NoxTools): no session.
- PageSpeed Insights: API quota (429 four times). curl to the live site timed out from this machine.
- **To unblock:** sign the ReddyStack Chrome profile into the owner's Google account and the NoxTools session, then rerun section 5 of the brief. Reading reports needs no approval; only account sign-in does.

## 5. Problems identified

See `docs/STUDIO-PHASE-4-GROWTH-BASELINE.md` (opportunities from saved data), `docs/STUDIO-PHASE-4-INDEXING.md` §1 (technical and entity defects) and `docs/STUDIO-PHASE-4-ANALYTICS.md` (measurement). The main ones:
1. The cost guide (188 impressions, position 12.1, 0 clicks; MEASURED 14 Dec, 3 months) had no direct one-page vs five-page comparison, no delivery row and no "what you provide" split.
2. The founder profile page still described the retired six-package offer.
3. The founder entity was built five different ways, and `sameAs` listed four unverified profiles.
4. The hubs had no `WebPage` node. `/in` had the wrong `og:locale` and unescaped JSON-LD.
5. `generate_lead` is created in GA4 from `contact_form_submit`, so one enquiry is two events (founder-approved inspection on 15 Dec, recorded in the launch doc; not rechecked today). WhatsApp taps are marked as key events.
6. The `/service` title said "Digital Marketing", which is not approved wording, and it did not name the four packages.
7. The public `/blog/ugc-videos` description contained "ai".

## 6. Problems fixed (IMPLEMENTED, VERIFIED LOCALLY)

All seven above, except the GA4-side configuration (item 5), which REQUIRES FOUNDER APPROVAL (section 22). Also:
- The Builders `builderAction` gtag call is now wrapped so analytics cannot break a Builders action.
- `check-seo-routes.mjs`: section links with a `?pick=` preselection are checked by path. This was a checker defect: the page was published but the query string failed the sitemap match. Preselection slugs are separately asserted against real packages in `phase4Content.test.ts`.
- Found during my own review and fixed:
  - The new comparison table's heading nearly duplicated the existing "One page or five?" section, so it is renamed "Landing page vs five-page website: cost and delivery".
  - The table forced a 560 px minimum width, which made it scroll sideways on mobile inside a region a keyboard could not reach. It now fits the column.
  - A role-card heading used `text-xl`; it now uses the `text-title` token.

## 7. Pages improved

| Page | Change |
|---|---|
| /how-much-does-a-website-cost-in-india | Comparison table (prices and delivery from the price list), Meta ads row in the first-year table, "what Rahul handles / you provide / quoted separately", 2 FAQs, KalyamRam example labelled personal/demo, calculator link with the website package preselected, H2 "Website price in India: compare the two packages" |
| /website-development, /affordable-website-development, /website-development-under-10000 | Calculator links preselect the matching package; cross-links point to each page's own intent |
| /calculator | Intro names it a website price calculator and links the guide and pricing |
| Guides in `seo-pages.json`, 2 blog posts | Specific next steps (calculator package, Meta ads enquiry on "ads not converting"); landing page delivery now read from the price list, no hard-coded "5 to 7 days" |
| /in /us /uk /ae /ca /sg | Payment and time-zone FAQ, honest "clients in X?" FAQ, related links, price-led descriptions; /us landing page vs website FAQ; /ae Google Business Profile eligibility FAQ; /us title |
| /about, /about/rahul-reddy-adelli | "Client work, personal builds and demos" and "How to get a written quote"; founder profile rewritten to the four-service offer |
| /works, /portfolio, /portfolio/* | Descriptions; per-project "what this page shows, and what it does not" with a related service link; breadcrumb schema names |
| /contact | Written-quote wording and snippet |
| /service | Title |
| Footer | Founder profile link |

Every new claim was checked against published copy: the advance and delivery payment terms, the ReelsXpress freelancer work, the past-client call offer, accounts in the client's name and remote work from Hyderabad already appear on the live site.

## 8. Original content implemented

No new public URLs. The new copy is on existing pages only (section 7).

## 9. Publication-ready drafts (REQUIRES FOUNDER APPROVAL)

- `docs/content-drafts/phase-4/website-cost-small-business-six-markets.md`
- `docs/content-drafts/phase-4/uk-independent-seo-consultant-monthly.md` (only after the 28-day recrawl)
A third, a pricing study, was not written: it would need competitor price ranges, which the no-market-claims rule blocks.

## 10. Keyword adoption

- Frozen Phase 3 measurement, rerun on the Phase 4 build with the same scripts: **39 / 48** measured phrases on their owner page (unchanged from launch). The 9 excluded phrases stay out.
- Phase 4 additions are natural-language coverage on existing owners ("website price in India", "5 page website cost", "website price calculator"). See `docs/STUDIO-PHASE-4-KEYWORD-MAP.md` §3. No new artificial volume totals.
- `check-studio-keywords`: 90 records, 11 destinations, 90 service and source pairs, pass.

## 11. Metadata before and after

| Page | Before | After |
|---|---|---|
| /service title | Digital Marketing Services for Small Businesses \| ReddyStack | Websites, Local SEO and Meta Ads Services \| ReddyStack |
| /us title | Web Design & Local SEO for US Service Businesses \| ReddyStack | Web Design, Local SEO & Facebook Ads for US Business \| ReddyStack |
| Hub descriptions (6), /portfolio, /contact, /works | see `STUDIO-PHASE-4-INDEXING.md` §2 table | now lead with the hub's own prices or with what a visitor gets |
| /blog/ugc-videos description | "Practical ai ugc-style video guides…" | "Practical UGC-style video guides…" |
| Cost guide, /website-development, /pricing, /calculator, /service/meta-ads titles | unchanged | Phase 3A.1 edits have not had a recrawl window yet |

Each change is a hypothesis, to be re-read in Search Console from about 11 Jan 2027. Unique-title and unique-description tests pass.

## 12. Indexing status and remaining requests

- MEASURED (saved, 11 Dec Pages report): 84 indexed, 35 excluded (30 discovered, 2 crawled, 3 redirects). 126-URL sitemap last read 14 Dec. Hubs, /pricing and the landing page offer were indexed when checked 14 to 15 Dec.
- Last crawl and Google-selected canonicals were never saved: "not captured" in `docs/research/phase-4/live/url-inspection.md`.
- PROPOSED submission list, after deployment, founder only (nothing submitted): /about/rahul-reddy-adelli (real content change), /how-much-does-a-website-cost-in-india, then the hubs if still unrefreshed after 7 days. See `url-inspection.md`.

## 13. Conversion improvements

Calculator preselection on cost-cluster pages and guides; Meta ads enquiry on the troubleshooting guide; written-quote steps on /about and /contact; honest proof FAQs on hubs; each project page links its related service. No urgency, scarcity, popups or response-time promises were added.

### Primary CTA wording (reviewed, no change: DEFERRED)

"Free plan" (header and phone bar), "Get a written quote" (guides, About, Contact), "See pricing", "See our work", "WhatsApp" and "work out your price" were reviewed. The site now mixes "Free plan" with the newer "written quote" wording. Changing the header label would touch every page and the CTA tests, and without live click data there is no evidence for which label performs better. PROPOSED: once GA4 is readable, compare `cta_click` and `enquiry_form_start` by label for 28 days, then decide on one primary label.

## 14. Analytics implementation

`docs/STUDIO-PHASE-4-ANALYTICS.md`. New `enquiry_form_start` (first focus, once per mounted form) and `cta_click` (delegated, internal links to /contact, /calculator, /pricing, path only). Every event passes a parameter filter that drops values containing "@", non-strings and anything over 200 characters. `quote_form_submit` now uses the intended market. Leads fire only after the API confirms success, deduped by a server `lead_id`. GA4 receipt of the new events is unverified until deployment (production analytics are not fired locally).

## 15. Lead deduplication findings

- Report `generate_lead` or `contact_form_submit`, never the sum. Calculator quotes (`quote_form_submit`) are separate.
- Gap: if the owner email sends but the D1 insert fails, the API still returns success. GA4 then counts a lead that D1 lacks. DEFERRED: a behaviour change to enquiry delivery needs its own review.

## 16. Authority and backlinks

`docs/STUDIO-PHASE-4-AUTHORITY.md`: opportunity table, GoodFirms and Clutch discrepancies (Clutch carries "AI" wording and the old name), outreach drafts (not sent). Only domain totals were saved (224 referring domains), so no spam domains are named.

## 17. Performance

No code change. There was no fresh PSI evidence, and the earlier live run named server-rendered intro text, not an image, as the LCP element. Candidates are ranked in `docs/research/phase-4/performance/README.md`: GA `lazyOnload`, the settings read on every request (TTFB), and the 2.75 s opening `inset` animation. Each needs a phase breakdown from a live PSI run before acting. The mobile LCP target (< 2.5 s) is unproven either way.

## 18. Screenshots (VERIFIED LOCALLY, run-2 build on port 8797)

- Changed pages: `.wrangler/phase4/shots-changed/`. 102 images from `.wrangler/phase4/shots-changed.mjs`, log in `shots-changed.log`. They cover 17 views: the six hubs at the hub focus or FAQ; /about "what is real" and "written quote"; /about/rahul-reddy-adelli; /works; /portfolio; /portfolio/reelsxpress; the cost guide comparison table and role split; /contact; and the footer and CTA of two guides. Each was taken at 320, 390 and 1440 px, with motion on and reduced. No horizontal overflow in any of them. I inspected by eye: the 320 px comparison table, /about at 1440, the /uk FAQ at 390 and the /in hub focus with its related-links row at 1440.
- Standing set: `.wrangler/phase3b/shots-final/`. Same build, 360, 390 and 1440 px, both motion settings, mostly unchanged routes, no overflow.
- In-app browser at 375 px: the comparison table width equals its 338 px column, and the /about and project page sections render cleanly.
- Not captured: 768 and 1024 px (no layout breakpoint changed between 390 and 1440 in this sprint), and the opening animation (unchanged code).

## 19 to 20. Testing results and timings

See section 25 (final gate, filled from `.wrangler/phase4/final-gate.log`).

## 21. Remaining risks

- No live data, so prioritisation rests on the 14 Dec snapshot.
- New funnel events are unconfirmed in GA4 until deployment.
- The /us title now differs from its h1; this is intentional, and the h1 is pinned by UI contracts.
- `sameAs` dropped X, Telegram, LinkedIn and GitHub until the founder confirms them. The visible blog sidebar links are unchanged. The new `check-seo-routes` assertion rejects those four URLs, so re-adding any of them means removing it from that regex in the same change.
- The D1-insert-failure gap in section 15.
- A sitemap `lastmod` of 2026-12-15 was set only on pages with real content changes.

## 22. Founder decisions (REQUIRES FOUNDER APPROVAL)

1. Sign Chrome into the owner Google account and NoxTools so the live refresh can run.
2. GA4:
   - Keep only `generate_lead` and `quote_form_submit` as key events.
   - Unmark the WhatsApp, phone and email clicks.
   - Register `cta_target` and `form_location`.
   - Add an internal-traffic filter.
   - If approved, update `docs/CODEBASE.md:78`.
3. Confirm the X, Telegram, LinkedIn and GitHub profiles before they go back into `sameAs`.
4. Approve or reject the two content drafts.
5. Authority: Clutch and GoodFirms corrections, free directory profiles, and the outreach drafts with named recipients.
6. Customer acquisition: approve posts, scripts and outreach; decide whether ReelsXpress may be shown more prominently.
7. Approve commit, push and deployment of this candidate.

## 23. Recommended release procedure

1. Codex review of this packet and the diff.
2. Founder approval for commit and push to `dev`, then main.
3. Clean production build per AGENTS.md: `.env.local` held outside the tree, `NEXT_PUBLIC_GA_MEASUREMENT_ID` in the shell, empty `next-env.mjs`, never the isolated bundle. Deploy only on the founder's word.

## 24. Production verification checklist

- `SEO_CHECK_BASE=https://www.reddystack.com` with `SEO_CHECK_APEX=https://reddystack.com`: `check-seo-routes` and `check-ui-contracts`.
- View source on /in, /us and /about/rahul-reddy-adelli: one founder `@id`, Instagram-only `sameAs`, hub `#webpage`, `og:locale` `en_IN` on /in.
- GA4 DebugView with one founder-approved real visit: `cta_click` and `enquiry_form_start` arrive with path-only parameters. No test enquiry without separate approval.
- PSI median of 3, mobile and desktop, on / and the cost guide. Record the LCP element and phases.
- Search Console: resubmit the sitemap only if the founder approves; re-read the section 11 pages from about 11 Jan 2027.

## 25. Final gate (isolated build, local D1 `reddystack-layout-preview`, remote off, port 8797)

Script: `.wrangler/phase4/final-gate.ps1` (a copy of the Phase 3B gate). It syncs `src`, `public`, `d1` and `scripts` into `.wrangler/release-check-15` and builds with `worker.json` (D1 `remote: false` in the default bindings and in `env.build`). Log: `.wrangler/phase4/final-gate.log`. Total 2,652 s.

| Stage | Result | Time |
|---|---|---|
| npm run lint | exit 0 | 38.4 s |
| node scripts/check-contact.mjs | exit 0, no email | 1.8 s |
| npm test | 118 / 118 pass (98 at launch + 20 new) | 2.4 s |
| npm run typecheck | exit 0 | 9.1 s |
| npm run check:size | exit 0, 287 files | 1.3 s |
| npm audit | 0 vulnerabilities | 7.5 s |
| git diff --check | exit 0 | 0.3 s |
| Isolated OpenNext build | exit 0, `next-env.mjs` empty objects only | 184 s |
| Preview | 200 on port 8797 after 50 s, `env.DB (reddystack-layout-preview) local` | |
| check-seo-routes | 126 sitemap pages, 175 contact anchors on 92 pages, 10 slugs | 18.2 s |
| check-ui-contracts | pass | 2.1 s |
| check-studio-keywords | 90 records, 11 destinations | 1.2 s |
| Frozen Phase 3 extract + measure | 39 / 48 | 2.0 s |
| check-browser | pass (journeys incl. intended market, mocked contact and quote, mobile FAQ and pricing jumps, Builders, reduced motion) | 1,419.6 s |
| Screenshots 360/390/1440, motion and reduced | no horizontal overflow | 912.3 s |

Retries and corrections:
- Run 1 (same inputs except the fixes below): `check-seo-routes` failed on `Unpublished link: /blog/meta-ads/facebook-ads-cost-india -> /calculator?pick=meta-ads`. This was a checker defect (see section 6). After the checker fix it passed on the same build (26 s); no assertion was removed. All other run-1 steps passed.
- After run 1, my rendered-page review found the duplicate heading, the 560 px table and the `text-xl` size, plus the `/service` title handoff. All were fixed. The candidate was then rebuilt and run 2 (the table above) passed end to end.
- Contact anchors: 175 on 92 pages (176 on 93 at launch). Cause found by crawling the preview and production: `/blog/website-development/ecommerce-website-cost-india` had `/contact?service=website` live and has no preselected service now. Its new CTA ("Ask for an online store quote") sets `service: ""` on purpose. The form has no store option, a store is a custom quote, and the page now says a store is not part of the five-page website, so preselecting `website` would contradict it. Kept as is. Adding an "Online store" custom intent would add a service type and REQUIRES FOUNDER APPROVAL.
- After run 2, the fixed table was checked by hand at 375 px on the run-2 build: the table width equals its 338 px column, with no page overflow.
