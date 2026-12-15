# Studio Phase 4 growth baseline

## Verified baseline before the Phase 4 release

Codex read the ReddyStack Chrome profile on 15 December 2026 after the initial access failure. These are property-wide figures. They include unclassified traffic and may include tests. The windows precede Phase 4. All reports were read-only.

### Google Search Console

[Web search results](https://search.google.com/search-console/performance/search-analytics?resource_id=sc-domain%3Areddystack.com) through 13 December, compared with the immediately preceding period.

| Period | Clicks | Impressions | CTR | Average position |
|---|---:|---:|---:|---:|
| 7–13 Dec | 2 | 243 | 0.8% | 14.7 |
| 30 Nov–6 Dec | 3 | 95 | 3.2% | 12.0 |
| 16 Nov–13 Dec | 5 | 406 | 1.2% | 13.5 |
| 19 Oct–15 Nov | 4 | 167 | 2.4% | 9.4 |
| 14 Sep–13 Dec | 14 | ~1,060 | 1.3% | 23.1 |

Impressions increased by 239 over 28 days, while clicks increased by one. Average position worsened as the mix of searches changed. The latest week had one fewer click. These small samples cannot establish sustained growth.

- [India website cost guide](https://search.google.com/search-console/performance/search-analytics?resource_id=sc-domain%3Areddystack.com&num_of_days=28&breakdown=query&page=!https%3A%2F%2Fwww.reddystack.com%2Fhow-much-does-a-website-cost-in-india) had 228 impressions versus zero, no clicks and average position 12.5. Its last seven days rose from 42 to 186 impressions. The page filter confirmed “website prices” (25 impressions), “website price in india” (18), “5 page static website cost in india” (10) and “website price list” (9). Keep this page as the owner. Compare clicks and written-quote activity after the refreshed copy is crawled.
- Homepage 3 clicks from 36 impressions. The ad-hooks and digital-presenter guides earned one click each. The other leading page rows included Works (25 impressions) and founder profile (19), both with zero clicks.
- India 4 clicks from 285 impressions. US 0/31, UAE 0/4 and Canada 0/3. UK and Singapore were outside the visible top ten country rows. Do not infer zero. Mobile 3/228, desktop 2/175, tablet 0/3.
- See [direct URL inspections](STUDIO-PHASE-4-INDEXING.md) for the difference between the Pages report and current status.

### GA4, 17 November–14 December 2026

[Traffic acquisition](https://analytics.google.com/analytics/web/#/a373213874p534642510/reports/explorer?r=lifecycle-traffic-acquisition-v2) recorded 175 sessions, 29 engaged sessions (16.57%) and 681 events. The Events report recorded 176 session_start events. Use the Sessions metric for traffic.

| Channel | Sessions | Engaged | Engagement rate | Average engagement | Historical key events |
|---|---:|---:|---:|---:|---:|
| Organic Search | 19 | 12 | 63.16% | 32s | 3 |
| Direct | 154 | 16 | 10.39% | 2s | 3 |
| Referral | 1 | 1 | 100% | 16s | 1 |
| Organic Social | 1 | 0 | 0% | 0s | 0 |

Landing page report across all channels: home 89 sessions and 6 key events, contact 34 and 0, India 4 and 1. Contact entries averaged zero seconds. Investigate referrers, automation, internal QA and form engagement before drawing conclusions about abandonment.

Events recorded 156 total users, 254 page views, 7 form_start, 5 contact_form_submit, 5 generate_lead and 2 contact_whatsapp_click. The paired form events overlap. Historical key events include the old configuration. Neither three organic key events nor five submissions prove qualified leads. Paid customers, actual revenue and a clean Studio-only funnel remain unverified.

### Evidence from the original handoff

The following sections preserve the earlier snapshots. Prefer the refreshed figures above for overlapping reports.

## 1. Sources and labels

| Label | Source | Dates |
|---|---|---|
| HISTORICAL-GSC-A | `docs/research/phase-3/claude/gsc-observations.md` | Last 3 months, chart from 12 Sep, data to ~11-12 Dec 2026 |
| HISTORICAL-GSC-B | `docs/STUDIO-LAUNCH-MEASUREMENT.md` 2.3 | 15 Nov to 12 Dec 2026 |
| HISTORICAL-GA4 | same, 2.3 and section 4 | 17 Nov to 14 Dec 2026, property 534642510 |
| ESTIMATE-SEMRUSH | `docs/STUDIO-GROWTH-INTELLIGENCE-PHASE-3.md` 05 | Phase 3. Model estimate, not traffic |
| NOT MEASURED | Last 7d vs previous 7d, 28d vs previous 28d, device, search appearance, query+page pairs, new/returning users, channel groups, landing pages by GA4 | No saved data exists |

## 2. Comparison tables (all HISTORICAL)

| Measure | GSC-A (3 months) | GSC-B (28 days to 12 Dec) |
|---|---|---|
| Clicks | 16 | 3 |
| Impressions | 1,020 | 387 |
| CTR | 1.6% | 0.78% |
| Avg position | 23.1 | 12.93 |

GA4 (17 Nov to 14 Dec): 176 sessions, 19 organic search sessions, 254 page views, 2 WhatsApp clicks, 5 `contact_form_submit`, 5 `generate_lead`. Users, engagement and channel splits not saved.

Country (GSC-A): India 13 clicks / 419 impr / pos 23.5; US 2 / 261 / 23.4; UAE 1 / 10 / 7.3; Denmark 0 / 88 / 12.8; UK 0 / 38 / 50.8; Canada 0 / 32 / 18.5; Australia 0 / 28 / 43.2 (retired); Singapore under 5 impressions.

Brand query `reddystack.com`: 65 impressions, position 8.3 (brand entity weak). Semrush estimate: 6 organic keywords, traffic 0, Authority Score 2, 271 backlinks, 224 referring domains (mostly spam anchors).

## 3. Query classification (GSC-A; samples under 20 impressions are SMALL)

| Class | Queries (impr / pos) | Note |
|---|---|---|
| Brand | reddystack.com 65 / 8.3 | Only clicking class |
| Commercial, India website cost | website prices 20 / 15.4; website price in india 18 / 12.2; website price india 8 / 7.9; 5 page static website cost in india 7 / 11.7; static website cost in india 6 / 18.3; website cost in india 6 / 22.8; website price list 5 / 13.0; website cost india 5 / 13.6; others 1-4 (SMALL) | Positions 8-23, 0 clicks. Nearest page-one win. Studio |
| Commercial, Meta ads | facebook ads not converting 10 / 13.3; why facebook ads not converting 5 / 18.8; facebook leads poor quality 2 / 16.0 (SMALL); cost/budget/packages queries 1-7 at pos 61-84 | Informational leaning, Studio blog |
| Commercial, SEO/local | google business profile optimization checklist 35 / 52.6; checklist 14 / 78.6; local seo pricing/price/seo cost 1 each at 79-95 (SMALL) | Informational; pricing terms too far down |
| Off-offer (Google Ads, AI UGC, ad brief) | advertising brief 25 / 20.4; google ads metrics definitions 15 / 4.2; match types 9 / 74.8; ai ugc examples 7 / 28.9; google ads pricing india 6 / 99 | Not sold. Do not chase |
| Retired offer | /au page 26 impr pos 8.3; Australia country 28 impr | Page returns 404. No AU/NZ/IE or clinic queries listed in saved evidence |
| Irrelevant / automated | One long machine-generated prompt string | Ignore |
| Builders (/community) | Not present in saved evidence | NOT MEASURED |

## 4. Flags (HISTORICAL-GSC-A)

- Pos 1-5 with 0 clicks: /portfolio 106 impr pos 4.7; /service 99 / 5.6; /website-development 59 / 3.9; /works 42 / 4.7; /process 31 / 4.8; /affordable-website-development 15 / 4.5 (SMALL); /blog/google-ads/google-ads-reporting-metrics 20 / 4.6. These are navigational or generic terms, so a weak CTR is partly expected.
- Pos 6-10, 0 clicks: /us 73 / 8.2; /contact 72 / 7.2; /about/rahul-reddy-adelli 83 / 7.6 (1 click); /how-seo-websites-help-startups... 34 / 8.4; /services 24 / 7.4.
- Pos 11-20: /how-much-does-a-website-cost-in-india 188 / 12.1 (biggest gap); /in 23 / 12.4; /uk 26 / 13.2; /ca 25 / 15.0; /sg 21 / 17.0; /service/meta-ads 27 / 15.4.
- Pos 21-40: /ae 19 / 22.3 (SMALL), Google Ads cost guides further down at 46-82.
- Impressions, no clicks: all hubs except /in; 94 pages with impressions in total.
- Cannibalisation: not testable without query+page data. Flag /portfolio vs /works and /service vs /services for a live check.
- Retired impressions: /au 26.
- Movers: not measurable (no previous period saved).

## 5. Indexing (HISTORICAL, 11-14 Dec)

Sitemap 126 URLs, read 14 Dec. Pages report (11 Dec): 84 indexed, 35 excluded (30 discovered not indexed, 2 crawled not indexed, 3 redirects). All six hubs, /pricing and the landing page offer indexed. Seven priority URLs had crawl requests confirmed and are 200, self-canonical, indexable. Per-URL last crawl and Google-selected canonical were not saved; see `docs/research/phase-4/live/url-inspection.md`.

## 6. Lead-event interpretation

- `generate_lead` is created by GA4 from `contact_form_submit` when `page_location` starts with `https://www.reddystack.com/`. The two are the same enquiries counted twice. Never add them: 5 and 5 means 5 form events, not 10.
- `quote_form_submit` (calculator) is separate. Confirmed form leads = `generate_lead` + `quote_form_submit`, minus tests.
- WhatsApp taps were marked key events at inspection, so the total key-event count overstates leads. Contact clicks are intent, not enquiries.
- Exclude campaign `phase3qa` and reference `b1a37122` (internal test). Suspected internal traffic: not assessable without live GA4.
- An event is not a customer. Enquiries, qualified, quotes and paid projects are tracked in Admin/D1, not GA4.
- This config finding (derived `generate_lead`) is from the 15 Dec founder-approved GA4 inspection recorded in the launch doc, not re-verified today.

## 7. Top 15 opportunities (PROPOSED actions, evidence is HISTORICAL)

| # | Page | Query evidence | Action |
|---|---|---|---|
| 1 | /how-much-does-a-website-cost-in-india | 188 impr, pos 12.1, 0 clicks; cost cluster 8-23 | Title/snippet and answer-first rewrite; re-check after recrawl |
| 2 | /website-development | 59 impr, pos 3.9, 0 clicks | Snippet review; confirm it owns "website price" intent |
| 3 | /in | 23 impr, pos 12.4, 2 clicks (SMALL) | Own "website price in india" with the cost guide linking in |
| 4 | /us | 73 impr, pos 8.2, 0 clicks | Title test for US price terms |
| 5 | /contact | 72 impr, pos 7.2, 0 clicks | Check why Google shows it; make snippet commercial |
| 6 | /service/meta-ads | 27 impr, pos 15.4; "facebook ads not converting" 10 / 13.3 | Link the not-converting article to the service |
| 7 | /blog/meta-ads/facebook-ads-not-converting | 20 impr, pos 18.1 | Strengthen to reach page one, CTA to Meta ads package |
| 8 | /uk, /ca, /sg, /ae | 19-26 impr each, pos 13-22, 0 clicks | Wait for the 28-day window; no further US/CA changes per Phase 3A rule |
| 9 | /about/rahul-reddy-adelli | 83 impr, pos 7.6, 1 click | Strengthen brand entity (brand query sits at 8.3) |
| 10 | /portfolio vs /works | 106 and 42 impr, pos 4.7 | Live query+page check for cannibalisation |
| 11 | /au | 26 impr, retired | Confirm 404 intended; no submission |
| 12 | Local SEO blog posts | GBP checklist 35 / 52.6 | Low priority; informational, far down |
| 13 | /pricing, /calculator | No saved data | Pull query+page data once access works |
| 14 | /seo-services and six other crawl-requested URLs | Crawl confirmed | Reinspect after recrawl; submit nothing |
| 15 | Google Ads / AI UGC posts | 25 / 20.4, 15 / 4.2 | Leave; off-offer. Do not invest |

## 8. Limitations of the original snapshot

The original windows overlap. Samples under 20 impressions are small. Semrush figures remain model estimates because NoxTools requested sign-in. The refreshed Google reports above supersede the original access limitation.
