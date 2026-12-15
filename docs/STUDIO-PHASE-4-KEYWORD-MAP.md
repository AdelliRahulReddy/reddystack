# Studio Phase 4: keyword map, India website pricing cluster and metadata log

Implementation notes for the Phase 4 candidate, 15 December 2026.

## Fresh owner validation

Google Search Console on 15 December confirmed that the India guide earned 228 impressions and zero clicks at position 12.5 for 16 November to 13 December. The page-filtered query table includes website prices (25 impressions), website price in india (18), 5 page static website cost in india (10) and website price list (9). Track the guide separately from package comparison and calculator intent. The per-query positions below remain historical. [Updated baseline](STUDIO-PHASE-4-GROWTH-BASELINE.md).

## 1. Evidence and limits

| Source | Used for | Label |
|---|---|---|
| `docs/research/phase-3/claude/*.csv` (high-intent, incremental, content-opportunities, keyword-exclusions) | volume, KD, CPC, intent | SEMRUSH ESTIMATE (14 Dec 2026), no new Semrush this phase |
| `docs/research/phase-3/claude/gsc-observations.md` | impressions, position, clicks | SEARCH CONSOLE OBSERVATION: three months ending about 11 Dec 2026, before the Phase 3A.1 release |
| `docs/research/phase-4/live/` | live checks | Search Console and GA4 updated above and in the growth baseline. Semrush estimates use the 14 Dec snapshot. |
| `docs/STUDIO-PHASE-3B-KEYWORD-OWNERSHIP.md` | the 48 selected phrases, ownership by intent | EDITORIAL ASSESSMENT. Its tables are linked here, not copied |

Rules kept: the frozen Phase 3 measurement (48 selected, 39 measured on the launch candidate) is untouched; the nine hub phrases that were left out because the sentence read forced stay out, and no phrase was added to a hub from this map. Volumes are never added across countries. CPC is in US dollars as Semrush reports it, compared only inside one market. Where a phrase is not in the saved research the cell says "not in saved research". "Ranking" means the GSC average position over the window, not a rank check.

## 2. Distinct ownership in the India website pricing cluster

GSC shows `/how-much-does-a-website-cost-in-india`, not `/pricing`, ranking for "website price in india" (positions 8 to 23, 0 clicks). That page is recorded as the de facto owner of every India-qualified price question. `/pricing` keeps the unqualified "website price" and "website design pricing" and the price list itself.

| Intent | Owner | What the page does and does not do | Cross-link to the next step |
|---|---|---|---|
| Informational pricing research: what does a website cost, one page or five, first-year cost | `/how-much-does-a-website-cost-in-india` | Compares the two packages side by side, shows first-year and renewal costs, says what is custom, who handles what, an example. Does not sell the build in detail | `/website-development`, `/calculator?pick=website`, `/pricing` |
| Hiring and scope: what the build includes, how it runs, FAQs about ownership | `/website-development` | Scope, deliverables, handover, hiring wording. Price appears once, as a fact | cost guide for the first-year view, calculator, `/website-redesign-services` |
| Compare packages: every service and price, one place | `/pricing` | Four packages, one time vs monthly, exclusions. No scope essay | cost guide, `/affordable-website-development`, calculator |
| Compute an estimate | `/calculator` | Rupee totals; no contact details needed. `?pick=` preselects a package | `/pricing`, cost guide |
| What a budget under Rs. 10,000 buys | `/website-development-under-10000` | One page only while the landing page is under Rs. 10,000; otherwise honest budget guidance (`budgetPage.ts`) | landing page, calculator with `landing-page-basic` |
| Match a small budget to scope | `/affordable-website-development` | Smallest package that does the job; never the word "cheap" | calculator, cost guide for first-year costs |

## 3. Keyword map

Columns: Country; Phrase; Source (S = Semrush estimate, G = GSC observation, P3B = Phase 3B selection); Intent (Semrush letters: I informational, C commercial, T transactional, N navigational); Vol / KD / CPC in USD; Existing ranking (GSC); Current owner; Recommended owner; Coverage on the owner now; Improvement made or advised; Relevance to the four packages; Decision; Exclusion reason.

### 3.1 India website pricing cluster

| Ctry | Phrase | Source | Intent | Vol / KD / CPC | GSC (impr, pos) | Current owner | Recommended owner | Coverage now | Improvement | Relevance | Decision | Exclusion reason |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| IN | website price in india | G | commercial | not in saved research | 18, 12.2 | cost guide | cost guide | "Website price in India: compare the two packages" is now an H2 (new in Phase 4) | Added side-by-side table, delivery time, roles | High | Keep, improved | |
| IN | website price india | G | commercial | not in saved research | 8, 7.9 | cost guide | cost guide | Variation of the above | None needed | High | Variation | |
| IN | 1 website price in india | G | commercial | not in saved research | 4, 8.5 | cost guide | cost guide | Variation | None | High | Variation | Odd phrasing, no separate target |
| IN | website cost in india | G, S | I | 480 / 19 (content-opportunities) | 6, 22.8 | cost guide | cost guide | Title says "Website Prices", H1 says "cost" | Kept; first-year table added Meta row | High | Keep | |
| IN | website cost india | G | I | not in saved research | 5, 13.6 | cost guide | cost guide | Variation | None | High | Variation | |
| IN | cost of a website in india | G | I | not in saved research | 2, 11.0 | cost guide | cost guide | Variation | None | High | Variation | |
| IN | how much does a website cost in india | G | I | not in saved research | 1, 9.0 | cost guide | cost guide | H1 | None | High | Keep | |
| IN | 5 page static website cost in india | G | I | not in saved research | 7, 11.7 | cost guide | cost guide | Comparison heading and the business website page count. The exact query is not required. | Table now answers it in the first third of the page | High | Keep, improved | |
| IN | static website cost in india | G | I | not in saved research | 6, 18.3 | cost guide | cost guide | FAQ answer | None | High | Variation | |
| IN | website prices | G | commercial | not in saved research | 20, 15.4 | cost guide | `/pricing` for the unqualified phrase, cost guide for India | Both | Cross-links between the two | High | Split by qualifier | |
| IN | website price list | G | commercial | not in saved research | 5, 13.0 | cost guide | `/pricing` | `/pricing` is the price list | Link from guide to `/pricing` kept | High | Move to `/pricing` | |
| IN | website price | S, P3B | n/a | 590 / 43 / 0.30 | not seen | `/pricing` | `/pricing` | Selected, measured | None | High | Keep (frozen) | |
| IN | website design pricing | S, P3B | I | 390 / 36 / 0.24 | not seen | `/pricing` | `/pricing` | Selected, measured | None | High | Keep (frozen) | |
| IN | website development costs | S, P3B | I | 1,000 / 34 / 0.29 | not seen | cost guide | cost guide | Selected, measured | None | High | Keep (frozen) | |
| IN | website development charges | S | I | 1,000 / 17 / 0.29 | not seen | cost guide | cost guide | "Already covered" in 3B; wording in the guide's first-year text | None | High | Keep | |
| IN | website building cost in india | S, P3B | I | 140 / 15 / 0.19 | not seen | cost guide | cost guide | In the guide intro | None | High | Keep (frozen) | |
| IN | website creation cost in india | S | I | 880 / 18 / 0.26 | not seen | cost guide | cost guide | Supporting content, answered inside the guide (3B, content plan item 1) | Not added as a forced string; the compare table and first-year rows answer the question | High | Supporting; no new page | |
| IN | website making cost in india | S | n/a | 720 / 25 / 0.18 | not seen | cost guide | cost guide | Supporting | Same | High | Supporting | |
| IN | website price calculator | S, P3B | T | 320 / 23 / 0.35 | not seen | `/calculator` | `/calculator` | Now in the first line of the page (Phase 4) | Intro rewritten to say "website price calculator"; the title keeps "website cost calculator" | High | Keep (frozen) | |
| IN | website cost calculator | S, P3B | I | 320 / 26 / 0.28 | not seen | `/calculator` | `/calculator` | In the title | None | High | Keep (frozen) | |
| IN | hire website developer | S, P3B | C | 590 / 26 / 0.51 | not seen | `/website-development` | `/website-development` | Intro says "hire a website developer" | None | High | Keep (frozen) | |
| IN | website design and development services | S, P3B | C | 590 / 29 / 0.68 | not seen | `/website-development` | `/website-development` | Selected | None | High | Keep (frozen) | |
| IN | website development services | S | C | 1,600 / 42 / 0.48 | 59 impr, 3.9 for `/website-development` (all queries) | `/website-development` | `/website-development` | Already covered | None; see 4 | High | Keep | |
| IN | website development company in india | S | C | 2,400 / 46 / 0.44 | not seen | `/website-development` | `/website-development` | Owner says "website development services" | None | Medium | Hold | "Company" wording implies a team. Truthful form: "independent website developer in India" (3B agency review) |
| IN | low cost website design company in india | S, P3B | C | 140 / 21 / 0.45 | not seen | `/affordable-website-development` | same | Measured as "low-cost website design" | Calculator and cost-guide links added | High | Keep (frozen) | |
| IN | affordable website development company | S | I | 260 / 10 / 0.53 | not seen | `/affordable-website-development` | same | Variation of the page name | None | High | Variation | "Company" not used |
| IN | cheap website development company | S | C | 260 / 31 / 0.53 | not seen | `/affordable-website-development` | none | Not used | None | Low | Exclude | "Cheap" is never used on the site; "company" implies a team |
| IN | low price website | S | T | 390 / 22 / 0.03 | not seen | cost guide (in CSV) | `/affordable-website-development` | Wording "low-cost" | None | Medium | Variation of the affordable page | |
| IN | website development under 10000 | page topic | n/a | not in saved research | not seen | `/website-development-under-10000` | same | Page title, H1 | Calculator preselect added | High | Keep | |
| IN | ecommerce website cost / development cost in india | S | I | 480 / 37; 260 / 25 (cost); "e commerce website development cost in india" 110 excluded | not seen | none | `/blog/website-development/ecommerce-website-cost-india` | Guide exists | Plain "custom quote only" text and enquiry link added | Low (not a package) | Keep guide, no page | Unsupported service: online stores are a custom quote |
| IN | website maintenance cost | S | I | 260 / 25 / 0.34 | not seen | none | none | Not sold as a package | None | Low | Hold | Held until sold as a quote item (content plan) |

### 3.2 Guides and the other packages (India, existing pages only)

| Ctry | Phrase | Source | Vol / KD / CPC | GSC | Current owner | Recommended owner | Improvement | Decision |
|---|---|---|---|---|---|---|---|---|
| IN | facebook ads cost / instagram ads cost | G, S | "instagram ads cost" 1,600 / 49 / 0.33 | 7 impr pos 61.6 (cost); other cost queries pos 78 to 84 | `/blog/meta-ads/facebook-ads-cost-india` | same | Calculator link with `pick=meta-ads` and `/pricing` added; CTA already preselects `meta-ads` | Improve existing; no new page |
| IN | facebook ads not converting | G | not in saved research | 10 impr pos 13.3; 5 impr pos 18.8 | `/blog/meta-ads/facebook-ads-not-converting` | same | Own CTA to Meta ads management enquiry (`service=meta-ads`); link to the low-quality-leads guide | Improve existing |
| IN | google business profile optimization checklist | G | not in saved research | 35 impr pos 52.6; 14 impr pos 78.6 | GBP checklist guide | same | Link to the service-area guide for businesses without a shop front | Improve existing |
| IN | local seo pricing / price / cost | G, S | "local seo company" 390 / 28 / 0.80 | 1 impr pos 87 and 95 | `/blog/seo-local-seo/local-seo-cost-india` | same, with `/seo-services` for packages | Link to `/in` added | Improve existing |
| IN | website not showing on google | existing guide | not in saved research | not seen | `/blog/seo-local-seo/why-website-not-showing-on-google` | same | Links to Search Console setup and `/seo-services` added | Improve existing |
| IN | landing page cost | S | "landing page design" IN 4.4K / KD 38 (content plan) | not seen | `/blog/website-development/landing-page-cost-india` | same | Delivery time now from the price list, calculator link with `landing-page-basic`, `/in` link | Improve existing |
| IN | website brief / what to tell a developer | content plan item 14 | not in saved research | not seen | brief template guide | same | "Send this brief" line and CTA preselecting `website` | Improve existing |
| IN | brand: reddystack.com | G | n/a | 65 impr pos 8.3 | `/` | `/` | Brand entity work is handled in the authority and schema documents | Not a content task here |
| IN | google ads match types, advertising brief, ai ugc examples | G | Off the four packages | pos 4 to 75 | existing guides | none | Not expanded. The UGC hub description said "ai"; fixed | Leave alone |

Retired markets: `/au` still shows 26 impressions in GSC. It returns 404 by decision; nothing here changes that.

### 3.3 Hub markets

The 48 selected phrases and their owners are in the [Phase 3B ownership table](STUDIO-PHASE-3B-KEYWORD-OWNERSHIP.md#selected-for-implementation-48); they are on the hub pages owned by the country-hub agent and are not repeated here. Observations from this phase only: `/us` 73 impr pos 8.2, `/uk` 26 pos 13.2, `/ca` 25 pos 15.0, `/sg` 21 pos 17.0, `/ae` 19 pos 22.3, all 0 clicks. No hub phrase was added, and none of the nine left out was forced back.

## 4. Metadata and first-screen review, before and after

Judged on: title, description, H1, first screen, direct answer, price clarity, deliverables, timeline, exclusions, trust, examples, objections, links, call to action, schema.

The GSC window ended before the Phase 3A.1 title and snippet edits, and no recrawl of them is recorded (see `docs/research/phase-4/live/url-inspection.md`). A second title edit now would restart the measurement, so titles change only where a rule is broken.

| Route | GSC evidence | Before | After | Reason |
|---|---|---|---|---|
| `/how-much-does-a-website-cost-in-india` | 188 impr, pos 12.1, 0 clicks | Title "Website Prices in India for 1 to 5 Pages \| ReddyStack" | Unchanged | Position 12 is page two; the lever is relevance and content, and the live title already carries "Website Prices in India". The H2 and body now carry "website price in India" and the question answers |
| same | | H2 "Compare website design packages" | H2 "Website price in India: compare the two packages" | The H2 carries the page's top query in natural wording |
| same | | Description "Compare ReddyStack's {landing} landing page and {website} business website. See a five-page example, check renewal costs and request a written quote." | Unchanged | Already states both prices, an example, renewals and the next step |
| `/website-development` | 59 impr, pos 3.9, 0 clicks | Title "Business Website Development, Up to 5 Pages \| ReddyStack" | Unchanged | Impressions are low and not split by query or country for this page (the site-wide mix includes Denmark and the US), so a CTR conclusion is not supported. Re-check after the recrawl |
| `/service` | 99 impr, pos 5.6, 0 clicks | Title "Digital Marketing Services for Small Businesses \| ReddyStack" (in `src/data/siteMetadata.ts`, not owned here) | "Websites, Local SEO and Meta Ads Services \| ReddyStack" (applied by the lead agent, 15 Dec) | "Digital Marketing" is not an approved description (content plan, section 8) and does not name the four packages. Proposed only; needs the metadata owner |
| `/service/meta-ads` | 27 impr, pos 15.4 | Title "Facebook Ads Expert for Small Businesses (Meta Ads) \| ReddyStack" | Unchanged | No query data for this page. "Expert" reads as a self-claim (the same reason "local seo expert" was dropped in 3B). Candidate when query data exists: "Facebook Ads Management for Small Businesses" |
| `/pricing`, `/calculator` | `/pricing` not in the top pages; `/calculator` not recorded | siteMetadata titles | Unchanged | Titles already carry the page's job ("Pricing", "Website Cost Calculator for India") |
| `/blog/ugc-videos` hub | off-offer | Description "Practical ai ugc-style video guides from ReddyStack..." | "Practical UGC-style video guides from ReddyStack..." | The public site never says "AI". A rule fix, not a CTR change |

Other first-screen findings, no change needed: price, scope and the next step already sit in the first screen of `/website-development`, the affordable page and the under-10,000 page; `/pricing` already lists inclusions, exclusions and delivery time on each card.

## 5. What was added to the cost guide

New on `/how-much-does-a-website-cost-in-india`, all prices and delivery times read from the price list (`{price:slug}`, `{delivery:slug}`; a missing delivery time drops its row or sentence, never a made-up one):

- One page against five, side by side: build fee, pages, best for, usually ready in, how customers reach you, extra pages.
- Delivery time in the package text and in a new FAQ.
- Optional Meta ads row in the first-year table (ad spend paid to Meta).
- "What Rahul handles, what you provide, quoted separately": extra pages, custom features, online stores, copywriting, booking and payments.
- A new FAQ on more than five pages or extra features (a revised written quote, no list price).
- The KalyamRam project card, labelled personal and demo work; no result is claimed.
- A calculator link with `pick=website`, and a link to the calculator on the affordable and under-10,000 pages (`pick=landing-page-basic`) and on `/website-development` (`pick=website`).

Cross-intent links were added so each page points to the next step instead of repeating it: `/website-development` and `/affordable-website-development` point to the guide for first-year costs; the guide points to `/website-development` for hiring and scope.

## 6. Candidate routes (research only, nothing created)

`src/data/MarketConfig.ts` keeps `page: false` for every hub service, so each of these returns 404 today. The pricing support is the same for all: each hub shows the four packages in its own currency. Volumes below are Semrush estimates for that country only.

| Candidate | Demand evidence (saved research) | Owner today | Differentiation | Cannibalisation | Pricing support | Recommendation |
|---|---|---|---|---|---|---|
| `/us/facebook-ads-management` | "facebook ad management" 1,300 / KD 75 / CPC $28.28; "facebook ads management agency" 390 / KD 27 (selected, on `/us`); "meta ads management agency" 110. GSC `/us`: 73 impr, pos 8.2 | `/us` Meta ads section | Weak. The same four-package offer in USD; the head term is KD 75 | High with `/us`, which already carries the selected phrase | USD price on `/us` | Do not build. Re-check after the 28-day recrawl whether `/us` ranks for "facebook ads management agency" |
| `/uk/seo-services` | "seo consultant" 8,100 / KD 26; "consultant seo services" 720 / KD 36 / CPC $14.48; "seo packages in uk" 590 / KD 41; "seo services for small businesses" 480 / KD 8 / CPC $13.88. GSC `/uk`: 26 impr pos 13.2 (country row: 38 impr, pos 50.8) | `/uk` SEO section | Strong if framed as an independent consultant and a monthly package | Medium: it would compete with the `/uk` section and with `/seo-services` | GBP price on `/uk` | Best candidate. Order: hub section, then the conditional article (draft 2), then a route, only after the recrawl and with founder approval |
| `/ae/local-seo` | "best local seo company dubai" 30; "best local seo company" 20. The AE volume is generic SEO ("seo services in dubai" 4,400 / KD 50 / CPC $14.37) | `/ae` SEO section | Weak: no Dubai work or office, and agency homepages rank | Low | AED price on `/ae` | Reject for now. Volume for the local variant is too small |
| `/ca/local-seo` | "local seo expert" 880 / KD 42 / CPC $7.43 (moved to further evidence: self-claim); "local seo agency canada" 260 / KD 17 / CPC $6.21; "local seo agency toronto" 590 (place, held) | `/ca` SEO section | Low | Low | CAD price on `/ca` | Hold. Local SEO sits inside the `/ca` SEO section; revisit with enquiry attribution |
| `/sg/local-seo` | Not in saved research. Singapore web design and SEO terms are KD 39 to 54; GSC `/sg` 21 impr, pos 17.0 | `/sg` | Weak | Low | SGD price on `/sg` | Reject. No demand evidence |

Gate before any route: re-sample the live results, confirm the hub section alone does not rank after the recrawl, read enquiry attribution, and get written founder approval.

## 7. Handoffs

- Metadata owner (`src/data/siteMetadata.ts`): the `/service` title in section 4. Done by the lead agent on 15 Dec.
- Hub agent: nothing required. The cost guide now links to `/in` through the article set; the hubs may link to the guide for market prices.
- Analytics agent: the new links carry `?pick=` and `?source=` as before; no new event is needed.
- After the recrawl (about 11 Jan 2027): re-read GSC for the cost guide, `/website-development`, `/service` and `/service/meta-ads` before touching any title again.
