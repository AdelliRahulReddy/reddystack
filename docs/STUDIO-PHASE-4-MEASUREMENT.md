# Studio Phase 4 measurement: weekly KPI sheet and review schedule

Prepared 2026-12-15. Internal. Extends `docs/STUDIO-LAUNCH-MEASUREMENT.md` (which still owns the GSC/GA4 setup, filters and the 28-day comparison method). This file adds the weekly sheet, funnel definitions, targets and the Day 0 to Day 90 pull list. It changes no code, setting or account.

Labels: **MEASURED** (read from a tool, with date and range), **ESTIMATED** (third-party model), **PROPOSED** (a choice), **REQUIRES FOUNDER APPROVAL**.

## Latest checkpoint

Use the [15 December Google report refresh](STUDIO-PHASE-4-GROWTH-BASELINE.md) as the pre-release reference. Record the actual production deployment date as Day 0. Never start the clock at a Git commit. The GA4 key-event total spans a configuration change. Use the [verified event definitions](STUDIO-PHASE-4-ANALYTICS.md) and reconcile submissions with genuine enquiries.

## 0. Hard rules

1. **Missing data is "not available". Never zero.** A blank means not measured. Zero means measured and it was zero.
2. **Never invent revenue**, a customer, a lead or a ranking. Revenue is only a payment actually received, recorded with its date.
3. **Revenue by currency, separate rows** (INR, AED, USD, GBP, CAD, SGD). Never convert or total across currencies.
4. **Studio and Builders reported separately.** Builders (`/community`) events are the `builder_*` events only. Studio = everything else.
5. Exclude tests, spam, the founder's own taps and internal visits. Exclude campaign `phase3qa` and reference `b1a37122` (internal test).
6. **Never add `generate_lead` to `contact_form_submit`.** GA4 derives `generate_lead` from `contact_form_submit` (founder-approved inspection, 15 Dec, `docs/STUDIO-LAUNCH-MEASUREMENT.md` section 4). Historical: 5 and 5 means 5 form submissions. Report one of them.
7. Targets are targets, not predictions. A shortfall is information, not a failure to hide.
8. Small samples: write "n = 3" and give no percentage when a count is under 20.
9. GSC and GA4 windows differ in date and attribution; never subtract one from the other.

## 1. Baseline (MEASURED, HISTORICAL; no live pull was possible on 15 Dec)

Source: `docs/STUDIO-PHASE-4-GROWTH-BASELINE.md`. The live refresh failed on access (`docs/research/phase-4/live/access-log.md`). If that file has since been updated with a live pull, use the live figures and label them with their date.

| Measure | Value | Source and window |
|---|---|---|
| GSC impressions | 387 | HISTORICAL-GSC-B, 15 Nov to 12 Dec 2026 |
| GSC clicks | 3 | same |
| GSC CTR | 0.78% | same |
| GSC average position | 12.93 | same |
| GA4 sessions | 176 | HISTORICAL-GA4, 17 Nov to 14 Dec, property 534642510 |
| GA4 organic search sessions | 19 | same |
| GA4 `contact_form_submit` / `generate_lead` | 5 / 5, same 5 submissions | same |
| GA4 WhatsApp clicks | 2 | same |
| Referring domains / Authority Score | 224 / 2 (ESTIMATED, mostly spam anchors) | Semrush, 13-14 Dec |
| Qualified enquiries, quotes, paid projects, revenue | not available | No saved data |

Also available (HISTORICAL-GSC-A, 3 months to about 12 Dec): 16 clicks, 1,020 impressions, CTR 1.6%, position 23.1. Different window, overlapping; do not compare with the 28-day line as a trend.

## 2. Funnel definitions (use exactly these words)

| Stage | Definition | Where it is read | Never count as |
|---|---|---|---|
| **Click** (intent) | A tap on a CTA link (`cta_click`) or a contact link: WhatsApp, phone, email, Telegram (`contact_*_click`) | GA4 | An enquiry. Clicks are intent only. Never add clicks to form events |
| **Form start** | First focus in an enquiry form, once per form (`enquiry_form_start`, with `form_location` = `contact_page`, `home` or `calculator`) | GA4, **if added in Phase 4: see `docs/STUDIO-PHASE-4-ANALYTICS.md`**. The code exists in the working tree but is not released or verified in GA4 as of 15 Dec | A submission. Not available until released and seen in GA4 DebugView or Realtime |
| **Confirmed enquiry** | A submission the server saved (D1 row or owner email sent) or a first real message by WhatsApp, call or email, excluding tests, spam and the founder's own taps | Forms: GA4 `contact_form_submit` (report this or the derived `generate_lead`, never both) plus `quote_form_submit` for the calculator, **cross-checked with the Admin enquiries list**. WhatsApp, phone and email chats started outside the site: add by hand the same day | A click or a form start |
| **Qualified enquiry** | A real business, a service the studio sells, reachable, and a brief clear enough to scope. Checklist: `docs/STUDIO-PHASE-4-CUSTOMER-ACQUISITION.md` section 10 | Founder judgement; record in the sheet. Admin pipeline statuses (new, contacted, quoted, won, lost per `PRD.md`) have no "qualified" value, so record it in the sheet (unverified against the current admin schema) | A lead out of scope (for example social media management). Close as "not a fit" with a reason |
| **Quote** | A written scope and price sent. Record date, currency, amount | Admin status "quoted" (per `PRD.md`; unverified against current admin) and the sheet | A verbal price |
| **Paid project** | Advance received (the advance share is an admin setting) | Sheet or admin "won"; amount received with date | Money promised or invoiced but not received |
| **Recurring** | SEO or Meta ads client in a second paid month | Sheet | A first-month client |

Ad spend is paid by the client to Meta. It is never revenue.

## 3. Event names on the site (MEASURED from code, 15 Dec; `src/components/analytics/gaEvents.ts`)

| Event | Meaning | Status |
|---|---|---|
| `contact_form_submit` | Confirmed contact page or home form | On the site (live, per launch measurement doc) |
| `quote_form_submit` | Confirmed calculator quote | On the site |
| `generate_lead` | Derived by GA4 from `contact_form_submit`; the site does not send it | Derived in GA4, same submissions |
| `contact_whatsapp_click`, `contact_phone_click`, `contact_email_click` | Link click | On the site. Also `contact_telegram_click` |
| `page_view` | Route change | On the site |
| `builder_<action>` | Builders only | On the site |
| `enquiry_form_start` | Form start | **If added in Phase 4. See `docs/STUDIO-PHASE-4-ANALYTICS.md`.** In the working tree, not confirmed in GA4 |
| `cta_click` (params `cta_target`, `source_page`, `market`) | Internal link click to `/contact`, `/calculator` or `/pricing` | **If added in Phase 4. See `docs/STUDIO-PHASE-4-ANALYTICS.md`.** Same status |

There is **no calculator-start event** and no package-selection event. In the sheet, "calculator starts" = `enquiry_form_start` with `form_location` = `calculator` (the quote form being focused) if that event is released, and otherwise **not available**. Do not treat a visit to `/calculator` as a start.

## 4. Weekly KPI sheet

One column per week (Day 0 baseline, then W1 to W13). Copy the table into a spreadsheet. Fill each cell with a number, or "not available". The date range goes in the header. Studio and Builders are separate tables.

### 4.1 Search (Google Search Console, domain property `sc-domain:reddystack.com`, Web search)

| # | KPI | Rule | Day 0 | W1 | W2 | W3 | W4 |
|---|---|---|---|---|---|---|---|
| 1 | Impressions, all | 7 full days, same filters every week | 387 (28 d, historical) | | | | |
| 2 | Clicks, all | | 3 (28 d) | | | | |
| 3 | CTR | clicks / impressions. No % when clicks under 20 | 0.78% | | | | |
| 4 | Average position | GSC "average position" | 12.93 | | | | |
| 5 | Non-brand clicks | Query does not contain `reddystack`, `reddy stack`, `rahul reddy` | not available (no query-level split saved for the 28 d window; all non-brand queries had 0 clicks in the 3-month view) | | | | |
| 6 | Non-brand impressions | same filter | not available | | | | |

By query cluster (from `docs/STUDIO-LAUNCH-MEASUREMENT.md` section 3 patterns; read impressions, clicks, CTR, position, each week). Studio only:

| Cluster | Filter | Day 0 |
|---|---|---|
| Brand | contains `reddystack`, `reddy stack`, `rahul reddy` | 65 impr, pos 8.3 for `reddystack.com` (3-month, HISTORICAL-GSC-A) |
| Landing page | `landing page`, `one page website` | not available |
| Business website / cost | `website cost`, `website price`, `website design price`, `5 page website` | Many queries at positions 8 to 23, 0 clicks (3-month, HISTORICAL-GSC-A); cluster total not saved |
| Local SEO | `local seo`, `google business profile`, `seo price`, `service area` | Mostly positions 50 to 95 (3-month) |
| Meta ads | `facebook ads`, `meta ads`, `meta ads packages` | Few queries, positions 13 to 84 (3-month) |
| Off-offer (Google Ads, UGC video, ad brief) | tracked only so it does not inflate commercial numbers | Not a sold service; exclude from commercial KPIs |
| Retired (`/au`, `/nz`, `/ie`) | page filter | 26 impr on `/au` (historical) |

By market (country filter: India, US, UAE, UK, Canada, Singapore): clicks, impressions, position per country. Day 0 (3-month, HISTORICAL-GSC-A): India 13 / 419 / 23.5; US 2 / 261 / 23.4; UAE 1 / 10 / 7.3; UK 0 / 38 / 50.8; Canada 0 / 32 / 18.5; Singapore under 5 impressions.

### 4.2 Site (Google Analytics 4, property 534642510)

| # | KPI | Rule | Day 0 |
|---|---|---|---|
| 7 | Organic search sessions | Default channel group = Organic Search | 19 (28 d, 17 Nov to 14 Dec) |
| 8 | Commercial landing sessions | Sessions whose landing page is one of: `/`, `/in /ae /us /uk /ca /sg`, `/pricing`, `/service/*`, `/website-development`, `/seo-services`, `/landing-page-development-for-lead-generation`, `/how-much-does-a-website-cost-in-india`, `/calculator`, `/contact`. Exclude `/blog/*` unless it is a commercial guide listed in the launch plan section 11 | not available |
| 9 | Organic engaged sessions | Organic Search sessions that are "engaged" in GA4 | not available (engagement not saved) |
| 10 | All sessions | | 176 (28 d) |
| 11 | CTA clicks | `cta_click` (if added in Phase 4: see `docs/STUDIO-PHASE-4-ANALYTICS.md`). Plus separately `contact_whatsapp_click` / `contact_phone_click` / `contact_email_click` | CTA: not available (event not live). WhatsApp: 2 (28 d) |
| 12 | Calculator starts | `enquiry_form_start` with `form_location` = `calculator` (if added in Phase 4) | not available |
| 13 | Contact starts | `enquiry_form_start` with `form_location` = `contact_page` or `home` (if added in Phase 4) | not available |
| 14 | Confirmed enquiries, form | `contact_form_submit` + `quote_form_submit`, minus tests. Or `generate_lead` + `quote_form_submit`. Never both | 5 form submissions (28 d, before launch) |
| 15 | Confirmed enquiries, other | WhatsApp chat, call, email started outside the form, logged by hand | not available |

### 4.3 Sales (Admin/D1 and the founder's sheet)

| # | KPI | Rule | Day 0 |
|---|---|---|---|
| 16 | Confirmed enquiries, total | #14 + #15, minus tests and spam | not available |
| 17 | Qualified enquiries | Checklist in the acquisition doc | not available |
| 18 | Quotes sent | Count; list currency and amount | not available |
| 19 | Paid projects | Count, with date and package | not available |
| 20 | Revenue received, INR | Sum of payments received in that currency | not available |
| 21 | Revenue received, AED | | not available |
| 22 | Revenue received, USD | | not available |
| 23 | Revenue received, GBP | | not available |
| 24 | Revenue received, CAD | | not available |
| 25 | Revenue received, SGD | | not available |
| 26 | Recurring clients | Second paid month of SEO or Meta ads | not available |
| 27 | Enquiry source | Form, WhatsApp, call, referral, outreach, post, directory | not available |

Revenue rows: if a currency has no payment yet, the cell is **0 only if the sheet is being kept** (nothing was received); otherwise "not available". When in doubt, write "not available".

### 4.4 Authority (Semrush or the founder's Backlink Audit export)

| # | KPI | Rule | Day 0 |
|---|---|---|---|
| 28 | New relevant referring domains | Domains that appeared since last review, **real, on-topic, unpaid**, checked by hand. Spam anchors do not count | 224 total referring domains, nearly all spam (ESTIMATED). New relevant: not available |
| 29 | Referring domains, total | Semrush | 224 (ESTIMATED, 13-14 Dec) |
| 30 | Authority Score | Semrush | 2 (ESTIMATED) |
| 31 | Manual actions or security issues in GSC | Yes or no, with date | not available |

### 4.5 Builders (separate table; `/community`)

| # | KPI | Rule | Day 0 |
|---|---|---|---|
| B1 | Builders sessions | GA4 landing page starts with `/community` | not available |
| B2 | Builders GSC clicks and impressions | Page filter `/community` | not available (not in saved evidence) |
| B3 | `builder_<action>` events by action | `save_story`, `save_tool`, `save_note`, `lesson_complete`, `challenge_complete`, `wall_post`, `use_utility` | not available |
| B4 | Builders visitors who then reached a Studio page | GA4 exploration; skip if too small | not available |

Builders has no revenue and no enquiries in these KPIs. Do not add Builders numbers to Studio rows.

## 5. Founder-review targets (TARGETS, not predictions; REQUIRES FOUNDER APPROVAL of the period)

These are the founder's goals to review against. They are not forecasts, and nothing in this file says they will be met.

| Target | Measure | Historical comparison (MEASURED, 28 d unless stated) | Suggested window (to confirm) |
|---|---|---|---|
| 1,500 impressions | GSC impressions | 387 | A 28-day window |
| 30 organic clicks | GSC clicks (all or non-brand; founder to choose) | 3 | A 28-day window |
| 75 organic sessions | GA4 Organic Search sessions | 19 | A 28-day window |
| 2% CTR | GSC CTR | 0.78% | A 28-day window |
| 5 to 10 qualified enquiries | Qualified enquiries (section 2) | not available | Day 0 to Day 90 |
| 1 to 3 paying customers | Paid projects | not available (no saved data) | Day 0 to Day 90 |

Notes: the impressions and click targets are roughly four times and ten times the saved 28-day figures (arithmetic only, no forecast). CTR will move as impressions rise. With small numbers, one click changes CTR a lot; read the counts first. The search targets will be shaped by whether Google recrawls the changed pages, which the founder cannot control. Do not change a price, a page or a claim to chase a target.

## 6. Review schedule and what to pull

Reference date: Day 0 = launch day, Sunday 20 December 2026. If launch moves, shift everything. Save one dated export of each pull in a "launch-day baseline" folder, named with the date. Same filters every time.

| Review | Date | Pull from GSC | Pull from GA4 | Pull from Admin/D1 and the sheet |
|---|---|---|---|---|
| **Day 0** | Sun 20 Dec | Performance (Web, last 28 days; export Queries, Pages, Countries, Dates). Pages indexing report, Sitemaps, Manual actions, Security issues. URL Inspection for the seven priority URLs and `/in`, `/ae`, `/us`, `/uk`, `/ca`, `/sg` | Sessions, engaged sessions, users by default channel group, by country, by landing page (last 28 days). Event counts: `contact_form_submit`, `quote_form_submit`, `generate_lead`, `contact_whatsapp_click`, `contact_phone_click`, `contact_email_click`, plus `enquiry_form_start` and `cta_click` if present | Enquiries so far (exclude tests). Pipeline stage counts. Create the sheet. Record directory and profile state (Clutch, GoodFirms, LinkedIn, Instagram) |
| **Day 7** | Sun 27 Dec | Last 7 days vs the previous 7. Impressions, clicks, CTR, position, by country. New queries. Indexing and Sitemaps status. Impressions on `/au`, `/nz`, `/ie` | Sessions and engaged sessions by channel and landing page. Lead and contact events. Confirm each lead event appears **once** per submission (no duplicates). Check `enquiry_form_start` and `cta_click` exist in Realtime if released | Enquiries by market and source. Stage counts. Replies within the same day. Any link, price or claim on a live page that does not match the source (record; do not fix in a rush) |
| **Day 14** | Sun 3 Jan | Last 14 days vs the previous 14. Query cluster table (section 4.1). Non-brand clicks. Pages with impressions and no clicks | Same as Day 7. Add: landing pages with sessions but no clicks to a CTA | Sheet update: qualified, quotes, paid. Mid-point check of the acquisition plan: which channel brought enquiries |
| **Day 28** | Sun 17 Jan | **Compare 28 full days before and after** the recrawl date (method: `docs/STUDIO-LAUNCH-MEASUREMENT.md` section 10; record the recrawl date as the day GSC first shows the updated pages). By country, brand vs non-brand, page group | Last 28 days vs previous 28. Organic sessions, commercial landing sessions, engaged sessions, events, per market (use `market`, `landing_page`, `form_location` custom dimensions) | Full sheet: enquiries, qualified, quotes, paid, revenue by currency, source of each enquiry. Against section 5 targets |
| **Day 60** | About 18 Feb 2027 | Same as Day 28; also the 60-day trend of non-brand clicks and impressions. Pages that gained position | Same; add new vs returning if it is tracked | Same; recurring clients. Which markets and page groups gained non-brand impressions? Which enquiries became qualified? |
| **Day 90** | About 20 Mar 2027 | Re-run the Search Console comparison. Query + page + country for the frozen selection (`phase3b/selected.json`) | Same | Re-run the Semrush baseline (referring domains, AS, new relevant domains). Review all stages and revenue by currency. Decide what to keep, change or stop |

Every review ends with three short lists: what worked, what did not, what to do next. No new promise appears on the site unless real, approved evidence exists.

## 7. Weekly 20-minute routine (PROPOSED)

1. Open the sheet. Write the date range in the header.
2. GSC Performance, last 7 days, same filters: fill rows 1 to 6.
3. GA4 reports: rows 7 to 15.
4. Admin enquiries list and WhatsApp/phone log: rows 16 to 19 and 27. Add any chats that never touched the site.
5. Fill revenue rows only from payments actually received.
6. If any cell cannot be read, write "not available" and the reason. Do not carry the previous week forward.
7. Write one line: what changed on the site, in posts, or in listings this week (do not attribute a change to one cause).

## 8. What this plan cannot show

- Search Console and GA4 do not see calls, WhatsApp chats or emails that start outside the site. Add them by hand.
- Click events carry no market or source page; use the page path where the click happened.
- GA4 does not hold qualified, quote or paid stages. Do not send them to GA4 without a server-side design and a privacy review.
- Semrush figures are model estimates, not visits.
- One person's judgement defines "qualified". Use the checklist the same way every week.

## 9. Script decision

A local `scripts/kpi-weekly.mjs` was **not** added. A script is only safe once the exact GSC and GA4 export column names have been seen; none are saved in the repo, and a guess would produce confident but wrong tables. If the founder saves one real export of each, the script is a short task.

## 10. REQUIRES FOUNDER APPROVAL

1. The period for each target in section 5 (this file suggests 28 days for search targets and 90 days for sales targets).
2. Whether the click target counts all clicks or non-brand clicks only.
3. Creating the sheet and agreeing the "test" and "spam" label for enquiries.
4. Sharing GSC, GA4 and Semrush access with the agent doing the live pull. The 15 Dec attempt was blocked: Chrome was signed in to an account without access to the ReddyStack property.
5. Marking `enquiry_form_start` and `cta_click` as funnel steps only (no key events), per `docs/STUDIO-PHASE-4-ANALYTICS.md`.
