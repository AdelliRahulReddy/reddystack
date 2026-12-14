# ReddyStack Studio launch measurement plan

**Internal. Prepared 14 December 2026 for the public launch on Sunday 20 December 2026.**

This plan says what to measure, where to read it and when. It changes no code, no settings and no accounts. There are no measured results yet. Everything below labelled "target" is a proposal, not a result.

## 1. Rules

- Report facts only. Label each number: **Measured** (from a tool, with date and range), **Estimate** (third-party model, such as Semrush), or **Proposed target** (a choice, not a forecast).
- Never present a target as an outcome. No revenue, lead or ranking forecasts.
- Studio (the commercial site) and Builders (the community section) are reported separately. Builders events are the `builder_*` events in `src/components/community/events.ts`.
- Exclude tests, spam, founder taps and internal visits from every count. Never convert currencies. Report each currency on its own line.

## 2. Pre-launch baseline

### 2.1 Measured today (Search Console, property `sc-domain:reddystack.com`)

Source: `docs/research/phase-3/claude/gsc-observations.md`. Read-only, 14 December 2026. Range: last 3 months, web search, data to about 11-12 December 2026.

| Item | Value |
|---|---|
| Clicks / impressions / CTR / average position | 16 / 1,020 / 1.6% / 23.1 |
| Pages with impressions | 94 |
| Queries with impressions | 132. All non-brand queries have 0 clicks |
| Brand query `reddystack.com` | 65 impressions, position 8.3 |
| India | 13 clicks, 419 impressions, position 23.5 |
| United States | 2 clicks, 261 impressions, position 23.4 |
| United Arab Emirates | 1 click, 10 impressions, position 7.3 |
| United Kingdom / Canada | 0 clicks; 38 / 32 impressions |
| Singapore | Below the top 15 (fewer than 5 impressions) |
| Retired `/au` | Still shows impressions (28 by country, 26 on the page). Returns 404 |
| `/how-much-does-a-website-cost-in-india` | 188 impressions, 0 clicks, position 12.1 |
| Hub pages `/us /uk /ca /sg /ae` | 73 / 26 / 25 / 21 / 19 impressions, 0 clicks |

### 2.2 Estimates (Semrush, not measured results)

Source: `docs/STUDIO-GROWTH-INTELLIGENCE-PHASE-3.md` section 05. Organic keywords 6, organic traffic 0, Authority Score 2, backlinks 271, referring domains 224 (mostly spam anchors; monitor, do not disavow). AI-visibility counts are 0 (an estimate from the same report).

### 2.3 Launch checks on 15 December 2026

These baseline windows end before the launch. GA4 and Search Console cover different dates and use different attribution rules.

- Search Console domain property, 15 November–12 December inclusive. 387 impressions, 3 clicks, 0.78% CTR and average position 12.93.
- GA4 property 534642510, 17 November–14 December inclusive. 176 sessions including 19 organic search sessions, 254 page views and 2 WhatsApp clicks. Both `contact_form_submit` and `generate_lead` appeared five times. Do not sum the two or assume every event represents a paying customer.
- Exclude internal test campaign `phase3qa` and enquiry reference `b1a37122` from sales counts. The owner email and one D1 row were verified. The test used a US source, UK selection and a contact-page landing. GA4 Realtime showed activity but did not confirm that reference. The cause remains unknown. Do not undo a device opt-out to force collection.
- Google last read the 126-URL sitemap successfully on 14 December. The submitted-pages report dated 11 December showed 84 indexed and 35 excluded (30 discovered, 2 crawled, 3 redirects). It predates the release. Direct inspections supersede that report for individual URLs. All six hubs, pricing and the landing page offer were indexed.
- Google confirmed priority crawl requests for `/seo-services`, `/affordable-website-development`, `/about`, `/faq`, `/website-development-under-10000`, `/website-redesign-services` and `/affordable-website-development-for-startups`. All seven returned 200, self-canonical and indexable. Reinspect after Google recrawls. Do not submit the retired redirect sources.
- Live homepage PageSpeed Insights before local changes, three distinct Lighthouse fetch times per device. Median mobile performance 94, LCP 2.48 s, TBT 156 ms, CLS 0.018. Desktop 99, 0.66 s, 3 ms, 0.033. The mobile LCP element was the profile paragraph in all three runs. No field Core Web Vitals data appeared in Search Console. Repeat after release before claiming a gain.

### 2.4 Measurement inventory

| Item | Where | Status |
|---|---|---|
| GA4 sessions, users, engaged sessions by country and landing page (28 days) | GA4 | To capture on launch day |
| GA4 lead and contact_click event counts (all-time and last 28 days) | GA4 | To capture on launch day |
| Enquiries, qualified leads, quotes, paid projects by country | Admin/D1 records | To capture on launch day. Enquiries by country were not reviewed in Phase 3 |
| Indexed pages count, sitemap status | Search Console | See section 2.3 |
| Core Web Vitals report state | Search Console | No field data at launch |
| Top-10 results and local pack for each priority query, in its own country | Manual SERP check | To capture on launch day |
| Directory and profile state (Clutch, GoodFirms, LinkedIn, Instagram) | Manual check | To capture on launch day. Phase 3 found Clutch and Instagram exist with issues, GoodFirms unverified |
| Google Business Profile | n/a | On hold: online-only delivery, no customer-facing office (`docs/BUSINESS_PROFILE.md`) |

Save one dated export of each into a "launch-day baseline" folder before the announcement goes out.

## 3. Search Console plan

Use the one domain property. Do not change settings. Filter, do not create new properties.

| View | How | Why |
|---|---|---|
| Whole site | Performance, Web, 28 days vs previous 28 | Trend |
| By country | Country filter: India, US, UAE, UK, Canada, Singapore | Matches the six hubs |
| By page group | Page filter (regex or "contains"): `/` (exact homepage), `/in /ae /us /uk /ca /sg`, `/service`, `/website-development`, `/seo-services`, `/portfolio` and `/works`, `/blog/`, `/industries/`, `/how-much-does-a-website-cost-in-india` | See which job each URL does |
| Branded vs non-branded | Query filter "contains" `reddystack` or `reddy stack` or `rahul reddy`, then "does not contain" the same | Brand is weak today (position 8.3) |
| Commercial query groups | Four groups below | Keep to the four services |

Query groups (filters, not quotas):

| Group | Example patterns (from the Phase 3 GSC clusters) |
|---|---|
| Landing page | `landing page`, `one page website` |
| Business website | `website cost`, `website price`, `website design price`, `5 page website` |
| Local SEO | `local seo`, `google business profile`, `seo price`, `service area` |
| Meta ads | `facebook ads`, `meta ads`, `meta ads packages` |

Off-offer topics (Google Ads, UGC video) are tracked as "off-offer" only so they do not inflate the commercial numbers.

Also check weekly: Pages (indexing) report, Sitemaps, Manual actions, Security issues, and impressions on retired `/au`, `/nz`, `/ie`.

## 4. Analytics plan (GA4)

On 15 December the founder approved the following changes, verified in GA4. WhatsApp taps are ordinary events. The key events `generate_lead` and `quote_form_submit` remain enabled. Three new event-scoped dimensions are Enquiry market (`market`), Enquiry first landing page (`landing_page`) and Enquiry form location (`form_location`). Use the existing Enquiry source page (`source_page`) for the page that referred the form. Keep historical WhatsApp conversions separate when comparing earlier periods.

Events are defined in `src/components/analytics/gaEvents.ts` through `trackLeadEvent`. GA only loads on `www.reddystack.com` or `reddystack.com`, in production, with a measurement ID, and when browser tracking is not switched off (`GoogleAnalytics.tsx`, `trackingOptOut`). Lead events need a `lead_id` and fire once per `lead_id`.

| Event | Category | Fires where | Parameters sent |
|---|---|---|---|
| `contact_form_submit` | lead | Contact page form (`ContactForm.tsx`); home enquiry form (`HomeEnquiryForm.tsx`) | `contact_method` = form, `form_location` (`contact_page` / `home`), `source_page`, `landing_page`, `market`, `lead_id`. The contact page form also sends `selected_services` and `selected_budget` |
| `quote_form_submit` | lead | Calculator quote form (`CalculatorQuoteForm.tsx`) | `contact_method` = form, `form_location` = calculator, `source_page` = /calculator, `landing_page`, `market`, `lead_id` |
| `contact_email_click` | contact_click | Any `mailto:` link, site-wide click listener (`GoogleAnalytics.tsx`) | `contact_method` = email |
| `contact_phone_click` | contact_click | Any `tel:` link | `contact_method` = phone |
| `contact_whatsapp_click` | contact_click | Links to `wa.me` or `whatsapp.com` | `contact_method` = whatsapp |
| `contact_telegram_click` | contact_click | Links to `t.me/` | `contact_method` = telegram |
| `page_view` | interaction | Route changes (`GoogleAnalytics.tsx`) | `page_path`, `page_location`, `page_title` |
| `builder_<action>` | interaction (Builders only) | `src/components/community/events.ts`: save_story, save_tool, save_note, lesson_complete, challenge_complete, wall_post, use_utility | None. Fixed action names only |

Notes:

- **No personal data.** No event carries a name, email, phone number, message text or IP. `lead_id` is an opaque request ID. The phone number is stored separately on the server, not in GA.
- **Offer market.** The contact and home forms use the current choice, country page or source, remembered market and first landing page in that order. The calculator event uses the first landing page. A blank market means the offer market could not be inferred.
- **First touch.** The form sends the original landing page, channel and campaign tags to the server. Lead events include the landing path. Channel and UTM fields stay out of the lead payload sent to GA4, though approved campaign parameters can appear in page views.
- **Contact clicks are intent, not enquiries.** Report them separately from form leads. Never add them together.
- **Gaps:** click events carry no `market` or `source_page`. Use GA's page path for the page where the click happened. Calls and WhatsApp chats that start outside the site are not seen by GA at all.

GA4 configuration observed on 15 December. The live web stream matched the homepage tag. GA4 creates `generate_lead` from `contact_form_submit` when `page_location` starts with `https://www.reddystack.com/`. Keep only the derived event as a key event for those forms. The calculator uses `quote_form_submit` separately. Report confirmed form leads as `generate_lead` plus `quote_form_submit` after removing tests. Never add the original contact event again. WhatsApp taps were also marked as key events at inspection, so the aggregate key-event total is unsuitable for lead reporting. The `source_page` event dimension already existed.

## 5. Commercial keyword monitoring

- Ownership rules: `docs/STUDIO-PHASE-3B-KEYWORD-OWNERSHIP.md`. The frozen selection (48 phrases) is `docs/research/phase-3/claude/phase3b/selected.json`; re-measure the rendered pages with `extract.mjs` and `measure.mjs` in the same folder. The older ledger `docs/STUDIO-KEYWORD-ADOPTION.md` (90 rows) stays checked by `scripts/check-studio-keywords.mjs`. Do not edit the frozen list during the measurement windows.
- This is **measurement, not a quota.** There is no required number of keywords or rankings.
- For each selected phrase record: country, owning URL, impressions, clicks, average position, date. Source: Search Console query + page + country filter. A Semrush position check is an estimate; label it so.
- Flag: a phrase where a page other than the owner gets the impressions (cannibalisation), a phrase with impressions but no clicks for 28 days (snippet review), and a new phrase that fits one of the four services (candidate only).
- Do not report volume or difficulty as a result. They are country estimates.

## 6. Country-level reporting

One row per market in a monthly sheet: `global`, `in`, `ae`, `us`, `uk`, `ca`, `sg`.

| Column | Source |
|---|---|
| Search Console clicks, impressions, position (non-brand and brand) | Search Console |
| GA4 sessions to that hub and to the hub's service pages | GA4 |
| Form enquiries (by intended market) | Admin/D1 |
| Contact clicks (WhatsApp, phone, email) | GA4 (page path as proxy) |
| Qualified, quotes sent, paid, recurring | Admin/D1 or sheet |
| Revenue, in the market's own currency | Sheet (section 8) |

Hub currencies: INR (`/in`), AED, USD, GBP, CAD, SGD. Hub prices live in `src/content/countryHubs.ts` (`hubPrices`). India prices come from the live D1 list. Do not convert.

## 7. Lead qualification stages

| Stage | Definition | Record |
|---|---|---|
| Enquiry | A form submission or a first message, excluding tests, spam and founder taps | Date, channel, intended market, package asked about |
| Qualified | A real business, a service we offer, reachable, and the brief is clear enough to scope | Date, service, market |
| Written quote | A written scope and price has been sent | Date, currency, amount |
| Paid project | Advance received (the advance share is an admin setting) | Date, currency, amount received |
| Recurring | SEO or Meta ads client in a second paid month | Start month, monthly fee |

A lead that is out of scope (for example organic social media management, which is not offered) is closed as "not a fit" with a reason, not counted as qualified.

## 8. Revenue tracking and process gaps

- **Revenue:** one sheet or the admin records, one row per payment, columns: date, client (initials only in shared copies), package, currency, amount, one-time or monthly, market. Subtotals per currency. No CRM, no new tool.
- **Ad spend** for Meta ads clients is paid directly to Meta by the client. It is never revenue.
- **Gaps that need a future business process (founder decision, not built here):**
  - Phone and WhatsApp enquiries are not auto-linked to form leads. Add them to the sheet by hand the same day.
  - GA click events have no market. A simple "where did you find us" question in the first reply would help.
  - No agreed rule yet for tagging a test or spam enquiry. Agree one label and use it every time.
  - Quote acceptance and payment dates live outside GA. Keep them in the sheet.
  - Referrals and offline recommendations need a manual source tag.

## 9. 7-day monitoring checklist (20-27 December 2026)

Daily, five minutes:

- [ ] Site loads on `/`, `/in`, `/ae`, `/us`, `/uk`, `/ca`, `/sg`, `/contact`.
- [ ] Submit one tagged test enquiry on day 1. Confirm the owner alert arrives and the GA event appears in real time. Exclude it from counts.
- [ ] GA4 real-time shows `page_view` and no duplicate lead events.
- [ ] New enquiries answered and logged with stage and market.
- [ ] Search Console: no manual action, no security issue, no sudden coverage drop.

Day 3 and day 7:

- [ ] Search Console: pages indexed, sitemap read, new impressions by country.
- [ ] Contact clicks vs form enquiries compared (separately).
- [ ] Any link, price or claim on a live page that does not match the source of truth is written down (do not fix in a rush; record it).
- [ ] Note which launch posts and links brought sessions (UTM or referrer).

## 10. 28-day comparison method

- Compare **28 full days before** and **28 full days after** the recrawl date. Set the recrawl date as the day Search Console first shows the updated pages (record it). Do not use partial days. Exclude launch week from neither window; just state the dates.
- Keep the same filters, countries, device and search type in both windows.
- Report Studio and Builders separately.
- Report brand and non-brand separately. Report clicks, impressions, CTR and position per market.
- Exclude tests, spam and founder taps from enquiry counts.
- Report changes next to the counts they come from. Small numbers move a lot: say "n = 3" where the count is small, and do not state percentages on tiny counts.
- State what else changed in the window (posts, directory listings, edits). Do not attribute a change to one cause.
- Per `docs/CLAUDE-PHASE-3A-REVIEW.md`: no further changes to the US and Canada experiments until this comparison is done.

## 11. 60-day and 90-day growth reviews

| Review | Date (approx.) | Questions |
|---|---|---|
| 60-day | Around 18 February 2027 | Which markets and page groups gained non-brand impressions? Which enquiries became qualified leads? Any directory or content edits worth repeating? |
| 90-day | Around 20 March 2027 | Re-run the Semrush baseline and the Search Console comparison (Phase 3 90-day roadmap). Review all stages, revenue by currency, recurring clients. Decide what to keep, change or stop. |

Each review ends with a short list: what worked, what did not, what to do next. No new promises on the website follow from a review unless real, approved evidence exists.

## 12. Proposed targets vs measured results

| Measure | Measured result | Proposed target |
|---|---|---|
| Non-brand clicks (Search Console) | 0 as of 12 December 2026 | Direction only: above 0 and rising. No number forecast |
| Cost-guide CTR | 0% on 188 impressions | Above 0, then rising |
| Enquiries by market | Not yet measured | Measure monthly. No target set |
| Qualified leads, quotes, paid projects, recurring clients | Not yet measured | Founder to set after the first 28 days of real data |
| Revenue by currency | Not yet measured | None. Not forecast |
| Reviews | None | Only genuine ones, if and when a client chooses to leave one |
| Directory listings correct | 0 confirmed | All key listings correct, after founder approval |

If a number is not in the "measured" column with a date and a source, it is not a result.
