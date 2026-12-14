# Studio Phase 3A keyword adoption

14 December 2026 · Local implementation of [the Phase 3A brief](CLAUDE-PHASE-3A-HANDOFF.md). Evidence: [Codex research review](CODEX-PHASE-3-RESEARCH-REVIEW.md), [country results](research/phase-3/claude/semrush-serp-analysis.csv), [incremental keywords](research/phase-3/claude/incremental-keywords.csv) and [high-intent keywords](research/phase-3/claude/high-intent-keywords.csv).

Volumes and difficulty (KD) are December 2026 Semrush desktop estimates for that country. They are not rankings, traffic or forecasts. Phase 2 mappings stay in [STUDIO-KEYWORD-ADOPTION.md](STUDIO-KEYWORD-ADOPTION.md), which `scripts/check-studio-keywords.mjs` parses. This file adds no rows to that baseline.

## Method

- **Shortlist filter (reproducible, corrected in Phase 3A.1).** Run `node docs/research/phase-3/claude/scripts/phase3a-filter.mjs` from the repo root, or add `--list` to print the rows. It reproduces 455 records: India 43, UAE 51, US 124, UK 99, Canada 137 and Singapore 1, out of 6,978 rows. The rules:
  - **Input:** [incremental-keywords.csv](research/phase-3/claude/incremental-keywords.csv) only. The other files were read for evidence but not counted.
  - **Market filter:** the `db` column equals the market code.
  - **Search expression:** a regular expression on the `keyword` column. Every value is lower case. One expression per market:
    - `in`: `seo package|seo pric|seo cost|seo charges|website development (charges|cost)|website design (packages|cost|charges)|website (cost|price|charges)`
    - `ae`: `local seo|website (cost|price|design cost)|web design (cost|price)|abu dhabi`
    - `us`: `facebook ad|meta ad|facebook marketing (cost|pric)`
    - `uk`: `web design (package|price|cost)|website design (package|price|cost)|small business website|one page website|landing page (price|cost|design)`
    - `ca`: `local seo|seo (package|pric|cost|services)`
    - `sg`: `local seo|seo (package|pric|cost)`
  - **Service filter:** none. The expressions themselves pick the service.
  - **Exclusion rules:** none at the filter stage. Priority (P0 to HOLD) and `exclusion_reason` were read row by row afterwards. The decisions are in the Adopted and Excluded tables.
  - **Deduplication:** none needed. The file has one row per `db` and `keyword`, and the script fails if that ever changes.
  - **What the count is not:** 455 is the reading list, not the number of adopted phrases. The earlier description ("price, cost, charges, packages, management, local SEO") was a loose summary of these expressions, which is why it could not be reproduced from the words alone.
- I chose one primary query per page, from the brief. Secondary phrases were adopted only where the sentence already answers that buyer question in plain words.
- Priority labels (P0 to HOLD) were treated as a shortlist, not a decision. One held phrase, India "website development charges", was adopted. Several P0 and P1 phrases were excluded (see below).
- No page, title, meta description or H1 was changed. Every change is in body copy, a comparison row or a call to action.

## Adopted

The /us, /ca, /uk and /sg wording below is the Phase 3A text. Phase 3A.1 changed some of it, and the [Phase 3A.1 keyword matrix](#phase-3a1-keyword-matrix-before-and-after) shows the current wording.

| Country | URL | Primary (vol, KD) | Secondary buyer questions answered (vol, KD, priority) | Buyer intent and results page | Previous coverage | Implemented wording | Placement | Service and CTA |
|---|---|---|---|---|---|---|---|---|
| India | /in | seo packages (1,000, 14) | — | Price comparison. Agency pricing pages lead the results, with an answer box. | "What ₹… a month covers" and four deliverables. No guidance on when basic SEO is enough. | "What the ₹… monthly SEO package covers". New points: "When basic SEO is enough", "What the monthly work adds", "One-time or recurring". Caption: "Monthly SEO package compared with one-time website charges". | Hub focus card (H2, points, comparison caption) | `seo` · "Request an SEO quote" (unchanged) |
| India | /how-much-does-a-website-cost-in-india | website cost in India (480, 19) | website design packages (210, 16, SERP sample); website development charges (1,000, 17, HOLD); website price calculator (320, 23, P1) | Price and comparison. Agency pricing pages lead. | Title, meta, H1 and direct price answer, which are all preserved. Package cards already link to `/calculator?pick=<slug>` ("See in calculator"). First-year costs were prose only. | H2 "Compare website design packages". "Our website development charges are one-time build fees." New four-row first-year table: landing page, five-page website, optional monthly SEO and second-year renewals. All prices come from D1 tokens. | Pricing H2, first-year section | `landing-page-basic` and `website` card quotes plus a general written quote (unchanged). The calculator links were already present, so none were added. |
| UAE | /ae | local SEO Dubai (260, 23) | website cost in Dubai (30, 24); website design cost in Dubai (110, 9, P2); web design price Dubai (50, 12, P1) | Mixed. Agency homepages and pricing articles appear, with an answer box. | The H2 already named "Local SEO in Dubai" and "websites in Abu Dhabi". The single CTA read "Request an AED quote" and opened SEO. | Primary CTA renamed "Request a local SEO quote in AED". New "Get a website quote, AED 1,649". New point "Which to buy first": the website first if there is no working site, otherwise local SEO. | Hub focus card | `seo` (primary) and `website` (new, second) |
| US | /us | Facebook ads management (2,900, 72) | Facebook ads management service (320, 52, P1); Facebook ads account management (260, 67, P1) | Service hire. Forum and UGC lead the results, so plain fee answers help. | Fee, separate spend and example month were already present. | "What to send for a quote" now asks whether the buyer already has an ad account. The note adds "The ad account stays in your business name." | Hub focus card | `meta-ads` · "Get a Facebook ads quote" (unchanged). The experiment's heading, example rows and budget are unchanged. |
| UK | /uk | web design packages (1,300, 17, P0) | website design package (320, 14, P1); small business website design services (260, 14, P1); affordable web design packages (170, 16, P1) | Price comparison. Pricing pages and a local pack. | The five-page electrician example existed. The landing page appeared only inside a sentence. | New points: "What you get at handover", "One page or five?" and "Renewals and extras". New second CTA: "Only need one page? £159". | Hub focus card | `website` · "Get my five-page quote" (primary, unchanged). `landing-page-basic` (new, second). |
| Canada | /ca | local SEO services (2,400, 23) | SEO packages (880, 32); SEO services for small businesses (260, 14, P0); affordable SEO services for small businesses (170, 10, P0) | Service hire. Agency service pages and a local pack. | First-month plan and report layout. "Agree how enquiries are counted" did not separate taps from enquiries. | The intro names who it fits: "a service business with one location or service area and a profile it can verify". Point renamed "Count enquiries, not button taps", explaining that a call-button tap is not a call. | Hub focus card | `seo` · "Request my Canadian SEO plan" (unchanged) |
| Singapore | /sg | local SEO Singapore (390, 18) | — (the incremental file has one Singapore record, "website seo cost", 30, P2, with no natural place) | Service hire. Agency service pages and a local pack. | Free tools versus paid work, one location, eligibility. A second outlet was mentioned only in a footnote. | New point "More than one outlet": each further branch is quoted separately. The monthly report merged into "The work each month". | Hub focus card | `seo` · "Request my SME SEO plan" (unchanged). The merged FAQ is unchanged. |

Literal phrase matches were not a target. The Phase 2 checker still reports 5 exact matches across the 90 mapped records, the same as the previous build.

## Excluded

| Phrase pattern (examples, market, vol) | Reason |
|---|---|
| "seo company / web design agency / best seo company in abu dhabi" (AE, 170 to 590) | Company or agency navigation, and "best/top" ranking claims. ReddyStack is one person working remotely. |
| "social media agency abu dhabi" (AE, 1,600) | Broader social media management than the Meta ads package |
| "meta ad manager", "facebook ad manager." (US, 12,100 / 720) | Navigation to Meta's own tool, not a hire search |
| "white label facebook ads management" (US, 210 to 320) | Reseller offer not supported |
| "facebook ads api … access token", "agencies using ai to call leads" (US) | Developer or software searches, and public AI wording |
| "facebook ads agency near me", "… long island" (US) | Proximity claim a remote service cannot make |
| "seo packages toronto / brossard", "local seo agency vancouver / calgary" (CA, 210 to 590) | City and proximity variants; no local office |
| "agence seo" (CA) | French-language sales and delivery are not supported |
| "website design packages wirral / kent / newcastle / london" (UK, 70 to 90) | Unsupported town targeting would create doorway-style variants |
| "landing page design marketplace", "landing page designs" (UK) | Template and marketplace searches |
| "bespoke web design" (UK, 2,400) | Custom scope; stays held unless a custom quote page is approved |
| "ecommerce / shopify / wordpress website cost" (IN, AE, 90 to 480) | An online store is a custom quote, so a fixed package answer would mislead |
| "best / top seo agency singapore" (SG, 110 to 590) | Ranking claims and agency positioning |
| Jobs, salaries, courses, free templates, DIY (all markets) | Already excluded in [keyword-exclusions.csv](research/phase-3/claude/keyword-exclusions.csv); not buyer searches |

## Remaining opportunities

- **India:** "website development costs" (1,000, KD 34) and "website price" (590, 43) fit the guide but are harder. Watch the guide's impressions after recrawl before adding more wording.
- **UK:** "small business website design" (1,300, 28) was adopted in Phase 3A.1 as one natural use in the /uk focus intro. "landing page design" (590, 26) could support the landing page. Check the UK results first.
- **US and Canada:** "SEO for painting/concrete contractors" (US 480/3, 260/6; CA 140/15) were held. They suit `/industries/contractors` rather than a new page (see the Codex review).
- **UAE:** "ecommerce website cost in uae" (390, 8) needs an approved custom-quote explanation first.

## Cannibalisation

- Each hub keeps one primary package. The /ae and /uk secondary CTAs are labelled with a different package and price, so the hub's intent does not split.
- /in (SEO package) and /how-much-does-a-website-cost-in-india (website cost) stay distinct. The guide mentions monthly SEO only as an optional row. The hub mentions website prices only as a comparison.
- The India guide keeps the budget pages (/website-development-under-10000, /affordable-website-development) as links, with no new competing heading.
- /uk now explains one page versus five, but the landing page detail stays on /landing-page-development-for-lead-generation.

## Phase 3A.1 keyword matrix (before and after)

These are the 20 commercial phrases from the Codex Phase 3A.1 brief, one row each.

How the columns were checked:
- **Before:** the previous release build, served locally from `.wrangler/release-check-13` on port 8793.
- **After:** the Phase 3A.1 candidate, served from `.wrangler/release-check-14` on port 8792.
- **Exact match:** a mechanical check by `node .wrangler/phase3a/keyword-matrix.mjs http://127.0.0.1:8793 http://127.0.0.1:8792`, with output in `.wrangler/phase3a/keyword-matrix.json`. It ignores case, collapses whitespace and normalises hyphens. Locations are title, meta, h1, headings (h2 and h3) and body (visible `<main>` text).
- **Volume and KD:** December 2026 Semrush desktop estimates for that market, from the named file. "No record" means no row for that exact phrase in that market's exports. Those rows make no volume claim.

Three different things are kept apart:
- **Exact match:** the literal phrase appears.
- **Natural variation:** wording that answers the same search without the literal phrase.
- **Commercial coverage:** a priced offer and a CTA that fit the buyer.

There is no combined score.

| Country | Keyword | Volume, KD (file) | Owner URL | Before wording | After wording | Exact match (before → after) | Natural variation | Buyer question answered | Commercial offer | CTA service | Remaining gap or reason not used |
|---|---|---|---|---|---|---|---|---|---|---|---|
| India | SEO packages in India | No record. "seo packages" is 1,000, KD 14 (semrush-serp-analysis.csv) | /in | Eyebrow "SEO packages in India" | Same eyebrow. H2 "What the ₹… monthly SEO package covers" | body → body | "monthly SEO package" | What monthly SEO adds to the basic SEO in a build | SEO, ₹/month (D1) | `seo` | Volume for the "in India" form unverified |
| India | monthly SEO package | No India record (US 1,600 and UK 390 only, incremental-keywords.csv) | /in | Intro "One monthly SEO package with a public price" | Also the H2 and the comparison caption | body → headings + body (1 → 3) | "monthly SEO" | Same | SEO | `seo` | India volume unverified |
| India | website development charges | 1,000, KD 17, HOLD (incremental-keywords.csv) | /how-much-does-a-website-cost-in-india | None | "Our website development charges are one-time build fees." | none → body | "one-time build fees" | Are charges one-time or recurring? | Landing page and website (D1) | `landing-page-basic`, `website` | — |
| India | website design packages | 210, KD 16 (semrush-serp-analysis.csv) | same guide | None | H2 "Compare website design packages" | none → headings + body | "packages" | Which package fits? | Same | Same | — |
| India | website cost in India | 480, KD 19 (semrush-serp-analysis.csv) | same guide | Title and H1 (unchanged) | Plus the first-year cost table | h1 + body → h1 + body | "first year" costs | What will year one cost? | Same | Same | — |
| UAE | local SEO in Dubai | "local seo dubai" 260, KD 23 (semrush-serp-analysis.csv) | /ae | H2 "Local SEO in Dubai and websites in Abu Dhabi, delivered remotely" | Same H2. CTA "Request a local SEO quote in AED" | headings + body → same ("local SEO" in body 8 → 10) | "local SEO quote in AED" | Which to buy first, and remote delivery | SEO, AED 729/month | `seo` | — |
| UAE | website design cost in Dubai | 110, KD 9, P2 (incremental-keywords.csv) | /ae | FAQ "How much does website design cost in Dubai with you?" | Same FAQ. New "Get a website quote, AED 1,649" | body → body | "website quote, AED 1,649" | What a website costs | Website, AED 1,649 | `website` (second CTA) | — |
| UAE | SEO services in Abu Dhabi | 170, KD 16, HOLD (incremental-keywords.csv) | /ae | None | None | none → none | "websites in Abu Dhabi", "A website for an Abu Dhabi business" | Can a remote provider serve Abu Dhabi? | SEO and website | `seo`, `website` | Not added. The card already names Dubai and Abu Dhabi, and a third place phrase would read as stuffing. The priority is HOLD. |
| US | Facebook ads management | 2,900, KD 72 (semrush-serp-analysis.csv) | /us | "Facebook and Instagram ads have two separate costs." | "Facebook ads management covers Facebook and Instagram, and it has two separate costs." | none → body | "Meta ads management" (FAQ) | Fee versus ad spend | Meta ads, $249/month | `meta-ads` | — |
| US | Facebook ads management service | 320, KD 52, P1 (incremental-keywords.csv) | /us | None | None | none → none | "Facebook ads management", "Can I hire you just for Facebook ads?" | Can I hire this on its own? | Same | `meta-ads` | Not forced. One use of the head phrase is enough in one card. |
| US | Meta ads management fees | No record. "facebook ads management fees" is 40, KD 41 (incremental-keywords.csv) | /us | "The management fee is $249 a month"; FAQ "Does the $249 Meta ads fee include my ad spend?" | Same | none → none | "management fee", "Meta ads fee" | What is the fee and what does it exclude? | Same | `meta-ads` | No volume for the exact phrase |
| UK | web design packages | 1,300, KD 17, P0 (incremental-keywords.csv) | /uk | Title "Web Design Packages & Local SEO…" (unchanged). Intro says "Website design packages" | Same | title → title (body 0 → 0) | "website design packages" | Which package fits? | Website £359, landing page £159 | `website`, `landing-page-basic` | Body uses "website design packages", which reads more naturally |
| UK | small business website design | 1,300, KD 28 (semrush-serp-analysis.csv); "… services" 260, KD 14, P1 | /uk | None (meta: "for UK small businesses") | "A one-off price for small business website design: up to five pages…" | none → body | "UK small businesses" | What does £359 buy? | Website £359 | `website` | — |
| UK | fixed-price website design | No UK record | /uk | H1 "Fixed-price website design and local SEO for UK businesses" (unchanged) | Same | h1 + body → h1 + body | "Fixed-price website" eyebrow | What a fixed price covers | Website £359 | `website` | Volume unverified |
| Canada | local SEO services | 2,400, KD 23 (semrush-serp-analysis.csv) | /ca | "SEO is a monthly plan…" (3A: "Local SEO is a monthly plan…") | "Our local SEO services are a monthly plan…" | none → body | "local SEO" | Who the plan fits and the first month's work | SEO, C$279/month | `seo` | — |
| Canada | SEO packages for small businesses | No Canada record (US 1,000, UK 390). CA "seo services for small businesses" 260, KD 14, P0; "seo packages" 880, KD 32 | /ca | None | None | none → none | "Small business SEO" eyebrow, "a small service business" | Does this fit a small business? | Same | `seo` | Not forced. ReddyStack sells one plan, not packages. |
| Canada | monthly SEO services | No Canada record (SG 20 only) | /ca | None | None | none → none | "a monthly plan", "monthly report" | What happens each month? | Same | `seo` | No volume |
| Singapore | local SEO in Singapore | "local seo singapore" 390, KD 18 (semrush-serp-analysis.csv) | /sg | None (H1 "…local SEO for Singapore SMEs") | "Local SEO in Singapore pays for the work around them…" | none → body | "local SEO for Singapore SMEs" | Free tools versus paid work | SEO, S$269/month | `seo` | — |
| Singapore | local SEO services for SMEs | No record | /sg | Eyebrow "Local SEO for SMEs" | Same | none → none | "Local SEO for SMEs" | Same | Same | `seo` | No volume |
| Singapore | local SEO pricing | No Singapore record. "local seo pricing" is 90, KD 26 in the **Canada** block of raw/phase3-magic-5markets.txt | /sg | H2 "What S$269 a month adds to free Google tools" | Same | none → none | Price in the H2 | What does it cost? | Same | `seo` | Not added to /sg: the only volume is Canadian |

**Results:**
- **Exact phrases on the pages:** 7 of the 20 phrases appeared exactly before (previous release). 13 appear after: 2 were added in Phase 3A and 4 in Phase 3A.1.
- **Unchanged:** titles, meta descriptions and H1s on all seven URLs (checked by the same script and by `meta-compare.mjs`).
- **Phase 2 checker:** this matrix does not change the separate Phase 2 checker or its 90-record baseline (`scripts/check-studio-keywords.mjs`).

**Codex review of the ten secondary phrases.** The original `SECONDARY=1` run counted substrings. It matched “website design package” inside “website design packages” on /uk. A case-insensitive check with word boundaries on both saved builds found **0 of 10 exact matches before and after**. The primary totals remain 7 and 13 of 20. The secondary questions have related wording on the pages.
- website design package (/uk, plural wording)
- website price calculator (guide)
- web design price Dubai, website cost in Dubai (/ae)
- Facebook ads account management (/us)
- affordable web design packages, small business website design services (/uk)
- SEO packages, SEO services for small businesses, affordable SEO services for small businesses (/ca)

For example, the guide has "See in calculator" links, /ae has the "website design cost in Dubai" FAQ and /us says "the ad account stays in your business name". None of the secondaries was forced into copy.
