# Studio Phase 3B: keyword ownership (corrected)

**Status.** Revised draft, 14 December 2026. This corrects the first draft after Codex's review. It is read-only work. No application file has changed, because Phase 3A.1 is still waiting to be released. A phrase is called **adopted** only after it has been implemented and verified in the rendered page. Until then it is **selected for implementation**.

## What changed from the first draft

| Issue Codex found | Fix | Result |
|---|---|---|
| Gap matching ignored the country | Every dataset now uses one key: country database code plus a keyword normalised the same way (lower case, `. + _ -` turned into spaces, single spaces) | **41** of the 445 gap records fall in a commercial cluster and **18** reach the pool. This matches Codex. My first draft said 67 and 33. The old match on keyword alone counted the same phrase from another country: for example, Canada's "web design packages" was counted because the UK has it, which gave 15 false matches in the pool |
| Duplicate rows | The pool is deduplicated on the country-aware key. Every source row stays as evidence (`rows`, `sources`) | 1,070 rows become **1,067** unique pairs. Three pairs had two source rows: CA "facebook ad management" (rows 918 and 1115, one of them spelled `facebook+ad+management`), CA "seo company for contractors", and US "small business website design and development" |
| SERP evidence | It is joined on the same key | 5 pool rows have a saved SERP, all agency pricing or service pages. UK "web design packages" is one of them ("agency pricing page"), and the phrase is already on `/uk`. My first draft wrongly said none matched |
| KD 0 was read as missing | KD is parsed as a number, and only a non-numeric value means unknown | 4 pool rows have a real KD of 0 |
| Top 3 per group | Replaced by a traceable score, grouping of variations, checks on each phrase, one hub slot per intent, and page capacity (see Method) | **48** selected, with different counts per page |
| Agency and company phrases | Each one reviewed (see the agency review) | 35 phrases sorted into 5 categories |

## Method (reproducible)

Run from the repo root. It reads only the saved research: no paid tools and no new research.

```
node docs/research/phase-3/claude/phase3b/shortlist.mjs --csv .wrangler/phase3b/shortlist-all.csv   # clusters, gates, dedup
node docs/research/phase-3/claude/phase3b/gap-check.mjs                                              # 41 / 18, and the old 67 / 33 explained
node docs/research/phase-3/claude/phase3b/rank.mjs .wrangler/phase3b/pages-before                   # score, group, classify -> ranked.json, ranked.md
```

1. **Clusters and gates.** This step is unchanged from the first draft.
   - All 6,978 rows are read. 3,809 fall in one of six commercial clusters.
   - The gates (place, near me, retired offers, AI wording, superlatives, informational intent, tools, scope not sold, cheap, industry niche) leave 1,070 rows, which deduplicate to 1,067 pairs.
   - 7 rows that had been held back only because of a price word were restored.
2. **Score.** Each pair gets a score out of about 115. Every part is printed, as `r f d c s p`.
   - **Readiness `r`:** 30 for price, package, quote or fee; 22 for hire, services, consultant, specialist, management, or "for small business"; 14 for company or agency; 8 otherwise.
   - **Feasibility `f`:** by KD: below 30 gives 20, below 50 gives 12, below 70 gives 5, otherwise 0. A missing KD gives 8.
   - **Demand `d`:** min(25, 7 × log10 of volume), so 8,100 searches outranks 590.
   - **CPC `c`:** 10 if the CPC is at or above that market's own median, otherwise 5. A missing CPC also gets 5.
   - **SERP `s`:** +5 when pricing or service pages rank, −5 when forums or platforms do, 0 when there is no sample.
   - **Research priority `p`:** P0 gives 10, P1 or a corrected hold gives 6, P2 gives 2.
   - **No cross-country maths:** volumes are never added across countries, and CPC is compared only within its own market.
3. **Variations.** Phrases with the same words, ignoring order, plurals, filler, the market's own name and "service(s)", form one group. The most-searched phrase represents the group and ranks with the group's best score. The other phrases in the group become **natural semantic variations**.
4. **Classify.** The first matching rule wins:
   1. A decision made by hand on that phrase (`curation.mjs`, 52 entries, each with a reason).
   2. **Already covered:** the phrase already appears, as whole words, on the rendered owner page.
   3. **Natural semantic variation.**
   4. **Supporting content opportunity:** "how much" or "average" questions, and questions about the cost of ad spend.
   5. **Future market opportunity:** a market other than India with KD of 45 or more, where one section on a hub page is unlikely to compete.
   6. **Requires further evidence:** KD is missing, and either volume is under 50 or CPC is missing.
   7. **Selected for implementation:** the score is 68 or more and the page has room. Room means up to 4 phrases per India page. On a hub, which carries all four services on one page, the limits per cluster are: SEO 3, local SEO 2, website services 3, website prices 2, Meta ads 1, landing page 1, so at most 12 per hub.
   8. Otherwise: **pool, not prioritised**. These are kept for later, not rejected.
5. **Wording rules.**
   - For agency, company and firm searches that are kept, `curation.mjs` records:
     - the **truthful wording**, using only the approved descriptions;
     - a **measured phrase**: what the rendered page must contain, without the agency or company modifier.
   - `rank.mjs` stops with an error if a selected phrase containing agency, company or firm has no wording rule. That check currently returns 0.
   - Searches typed in an unnatural order (for example "website developer hire") are measured in their natural form ("hire a website developer").
   - Two phrases with one intent share one slot. The second is a variation served by the first one's section, for example "meta ads management agency" under "facebook ads management agency".
6. **Freeze, then measure.** Running `rank.mjs --freeze` writes `selected.json`. After implementation, `measure.mjs <extracts>` checks each measured phrase on its rendered owner page. Owner pages are market-specific, so the match is country-aware. It never re-ranks, so phrases added during implementation are not reclassified as "already covered". Before implementation the count was 2 of 48 (Phase 3A.1 extracts). On the launch candidate it is 39 of 48 (final isolated build, 15 December 2026). Nine hub phrases were left out because the sentences carrying them read forced; measurement is not a quota. "local seo expert" (Canada) was moved to "requires further evidence" during implementation because it reads as a self-claim.

## Outcome for all 1,067 pairs

| Status | Pairs |
|---|---|
| natural semantic variation | 358 |
| requires further evidence | 271 |
| pool, not prioritised | 259 |
| future market opportunity | 65 |
| selected for implementation | 48 |
| supporting content opportunity | 32 |
| excluded | 28 |
| already covered | 6 |

## Ownership by intent (unchanged)

| Intent | Owner in India | Owner in other markets |
|---|---|---|
| Website development services, hiring a developer | `/website-development` | the hub |
| Website price lists and package prices | `/pricing` | the hub's price section |
| Website cost drivers ("cost", "charges") | `/how-much-does-a-website-cost-in-india` | the hub, or supporting content |
| Affordable or low-cost website | `/affordable-website-development` | the hub |
| Website price calculator | `/calculator` (rupees only) | requires further evidence |
| Landing page | `/landing-page-development-for-lead-generation` (preselects `landing-page-basic`) | the hub |
| SEO packages, monthly SEO, SEO consultant | `/seo-services` | the hub |
| Local SEO, Google Business Profile, Maps | `/service/seo-local-seo` | the hub |
| Facebook, Instagram and Meta ads management | `/service/meta-ads` (preselects `meta-ads`) | the hub |
| Contractor SEO | `/industries/contractors` | supporting link from the hub |

No delete, redirect, merge, canonical change or noindex is proposed. The overlap notes in the first draft still apply.

## Selected for implementation (48)

These are **targets for natural sections**, not strings to insert. On each hub they are spread across the existing SEO, website, local SEO and Meta sections, and none is repeated. Exact matching is a measurement, not a quota. The **Vars** column counts the natural variations each phrase also covers. **Wording** is how the page must say it.

| Owner | Mkt | Phrase (as searched) | Vol | KD | CPC $ | Intent | Priority | Score | SERP | Vars | Measured on page | Wording |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| /ae | AE | seo consulting services | 480 | 11 | 0.0 | n/a | P0 | 76 | not sampled | 0 | seo consulting services | as searched |
| /ae | AE | website design dubai price | 90 | 14 | 1.71 | n/a | P1 | 75 | not sampled | 0 | website design cost in dubai | natural form (a buyer question) |
| /ae | AE | web development company dubai | 1600 | 20 | 6.25 | n/a | P1 | 72 | not sampled | 4 | web development | web development for Dubai businesses, by an independent developer |
| /ae | AE | website development cost in dubai | 140 | 5 | 3.28 | I | P2 | 72 | not sampled | 1 | website development cost in dubai | as searched |
| /ae | AE | responsive web design company | 1000 | 9 | 0.0 | I | P0 | 70 | not sampled | 1 | responsive website design | responsive website design for UAE businesses, by an independent developer |
| /affordable-website-development | IN | low cost website design company in india | 140 | 21 | 0.45 | C | P1 | 76 | not sampled | 1 | low-cost website design | low-cost website design with public prices (never "cheap") |
| /ca | CA | seo package | 210 | 20 | 3.63 | I | P0 | 81 | not sampled | 0 | seo package | as searched |
| /ca | CA | seo for small businesses | 480 | 43 | 6.27 | I | P2 | 79 | not sampled | 5 | seo for small businesses | as searched |
| /ca | CA | facebook ad management | 260 | 9 | 26.88 | I | P0 | 79 | not sampled | 0 | facebook ad management | as searched |
| /ca | CA | seo pricing packages | 140 | 23 | 3.42 | T | P1 | 76 | not sampled | 3 | seo pricing packages | as searched |
| /ca | CA | local seo packages small business | 70 | 23 | 0.0 | I | P1 | 74 | not sampled | 0 | local seo packages for small businesses | natural form |
| /ca | CA | website design small business | 90 | 43 | 5.66 | I C | P2 | 71 | not sampled | 3 | website design for small businesses | natural form |
| /calculator | IN | website price calculator | 320 | 23 | 0.35 | T | P1 | 79 | not sampled | 0 | website price calculator | as searched |
| /calculator | IN | website cost calculator | 320 | 26 | 0.28 | I | P2 | 75 | not sampled | 0 | website cost calculator | as searched |
| /how-much-does-a-website-cost-in-india | IN | website building cost in india | 140 | 15 | 0.19 | I | P2 | 72 | not sampled | 0 | website building cost in india | as searched |
| /how-much-does-a-website-cost-in-india | IN | website development costs | 1000 | 34 | 0.29 | I | P2 | 70 | not sampled | 0 | website development costs | as searched |
| /pricing | IN | website price | 590 | 43 | 0.3 | n/a | P2 | 73 | agency pricing page | 0 | website price | as searched |
| /pricing | IN | website design pricing | 390 | 36 | 0.24 | I | P1 | 71 | not sampled | 0 | website design pricing | as searched |
| /seo-services | IN | on page seo services | 880 | 33 | 0.52 | I | P0 | 75 | not sampled | 0 | on page seo services | as searched |
| /seo-services | IN | seo company in india | 9900 | 42 | 0.62 | C | P1 | 69 | not sampled | 2 | seo services in india | SEO services in India from a founder-led studio, not an SEO company with account managers |
| /seo-services | IN | seo consulting services india | 1000 | 58 | 0.0 | C | P1 | 69 | not sampled | 1 | seo consulting services in india | natural form |
| /seo-services | IN | affordable seo service for small business | 480 | 43 | 0.67 | I C | P1 | 69 | not sampled | 0 | affordable seo for small businesses | natural form |
| /service/seo-local-seo | IN | local seo company | 390 | 28 | 0.8 | n/a | P0 | 72 | not sampled | 0 | local seo specialist | local SEO specialist |
| /sg | SG | website development costs | 70 | 9 | 4.69 | I | P2 | 70 | not sampled | 0 | website development costs | as searched |
| /uk | UK | small business seo packages | 590 | 22 | 9.56 | I | P0 | 89 | not sampled | 3 | small business seo packages | as searched |
| /uk | UK | seo packages in uk | 590 | 41 | 11.74 | I | P1 | 88 | not sampled | 4 | seo packages | natural form |
| /uk | UK | seo consultant | 8100 | 26 | 0.0 | C | P0 | 83 | not sampled | 12 | seo consultant | as searched |
| /uk | UK | local seo consultant | 1000 | 15 | 9.33 | C | P0 | 83 | not sampled | 0 | local seo consultant | as searched |
| /uk | UK | local seo package | 320 | 16 | 4.26 | I | P0 | 83 | not sampled | 0 | local seo package | as searched |
| /uk | UK | website design quote | 140 | 14 | 18.98 | I | P1 | 81 | not sampled | 1 | website design quote | as searched |
| /uk | UK | website design package | 320 | 14 | 4.23 | I | P1 | 79 | not sampled | 1 | website design package | as searched |
| /uk | UK | facebook ads management agency | 320 | 21 | 0.0 | I | P0 | 75 | not sampled | 1 | facebook ads management | Facebook ads management, run by the founder |
| /uk | UK | hire website developer | 170 | 6 | 9.49 | C | P1 | 74 | not sampled | 3 | hire a website developer | natural form |
| /uk | UK | website designers for small business | 480 | 15 | 9.0 | C | P1 | 72 | not sampled | 3 | website designers for small business | as searched |
| /uk | UK | website design company for small business | 110 | 8 | 19.14 | I | P1 | 72 | not sampled | 2 | website design for small businesses | website design for small businesses, by an independent developer |
| /us | US | small business seo packages | 1600 | 3 | 13.7 | I | P0 | 92 | not sampled | 3 | small business seo packages | as searched |
| /us | US | seo pricing packages | 1600 | 27 | 5.76 | C | P0 | 87 | not sampled | 2 | seo pricing packages | as searched |
| /us | US | monthly seo package | 1600 | 30 | 7.94 | n/a | P0 | 87 | not sampled | 3 | monthly seo package | as searched |
| /us | US | website design quote | 140 | 19 | 22.58 | I | P1 | 81 | not sampled | 1 | website design quote | as searched |
| /us | US | local seo package | 1600 | 36 | 5.76 | C | P0 | 79 | not sampled | 0 | local seo package | as searched |
| /us | US | google maps seo services | 1300 | 16 | 9.13 | I | P0 | 79 | not sampled | 3 | google maps seo services | as searched |
| /us | US | affordable web design packages | 210 | 10 | 0.0 | n/a | P1 | 77 | not sampled | 0 | affordable web design packages | as searched |
| /us | US | small business website design services | 1600 | 22 | 12.24 | I | P1 | 75 | not sampled | 5 | small business website design services | as searched |
| /us | US | professional website design company for small businesses | 1300 | 22 | 0.0 | I | P1 | 75 | not sampled | 0 | professional website design for small businesses | professional website design for small businesses, by an independent developer |
| /us | US | facebook ads management agency | 390 | 27 | 0.0 | I | P0 | 75 | not sampled | 0 | facebook ads management | Facebook ads management, run by the founder |
| /us | US | website developer hire | 590 | 35 | 16.37 | C | P1 | 74 | not sampled | 5 | hire a website developer | natural form |
| /website-development | IN | hire website developer | 590 | 26 | 0.51 | C | P1 | 77 | not sampled | 0 | hire a website developer | natural form |
| /website-development | IN | website design and development services | 590 | 29 | 0.68 | C | P1 | 77 | not sampled | 0 | website design and development services | as searched |

Notes:

- **Counts differ by page, as intended.**
  - US 11, UK 11, CA 7, AE 5, SG 1.
  - India: `/seo-services` 4, `/website-development` 2, `/pricing` 2, `/calculator` 2, the cost guide 2, `/affordable-website-development` 1, `/service/seo-local-seo` 1.
- **Singapore gets one phrase.** Most of its SEO and web-design demand has KD between 39 and 54 and goes to the future assessment.
- **Two India pages get no new phrase:**
  - `/service/meta-ads`: the India Meta data has only 4 rows, and all of them ask what ads cost, so they are supporting content.
  - The landing page: every landing query has volume 20 to 110 with no KD.
- **Already covered (6).** These six already appear on their owner page:
  - UK "web design packages" on `/uk`
  - IN "website development services" and "business website development" on `/website-development`
  - IN "website cost" and "website development charges" on the cost guide
  - AE "website design cost in dubai" on `/ae`
- **The calculator only works in rupees.** The 2 India calculator phrases fit it. The US "website design quote calculator" needs further evidence.

## Agency and company phrases (35 from the first draft, reviewed one by one)

| Category | Count |
|---|---|
| Genuine service opportunity, selected (needs the truthful wording) | 7 |
| Buyer intent where the page needs truthful wording (kept in pool or future) | 15 |
| Asks for a large marketing agency (not used as page wording) | 3 |
| Navigation, awkward or unclear (excluded, or needs more evidence) | 9 |
| Service not sold as a package (redesign is quoted only) | 1 |

| Mkt | Phrase (old top-3 set) | Vol | Category | Decision now | Truthful wording if used |
|---|---|---|---|---|---|
| AE | responsive web design company | 1000 | Genuine service opportunity | Selected (measured as "responsive website design") | "responsive website design for UAE businesses, by an independent developer" |
| AE | website design company in dubai | 2900 | Buyer intent, truthful wording needed | Pool (KD 36, agency homepages rank) | "website designer for Dubai businesses" |
| AE | web design agency dubai | 2900 | Buyer intent, truthful wording needed | Pool (KD 41) | as above |
| CA | company landing page design | 20 | Unclear wording | Requires further evidence | — |
| CA | local seo marketing agency | 390 | Wants a large marketing agency | Pool, not used as page wording | — |
| CA | agency for local seo | 260 | Awkward | Excluded | — |
| CA | local seo agency canada | 260 | Buyer intent, truthful wording needed | Pool | "local SEO specialist for Canadian businesses" |
| CA | meta ad agency | 50 | Buyer intent, truthful wording needed | Pool | "Meta ads management provider" |
| CA | seo marketing agency | 1300 | Wants a large marketing agency | Pool (page capacity) | — |
| CA | seo agency canada | 1300 | Buyer intent, truthful wording needed | Pool (page capacity) | "SEO consultant for Canadian small businesses" |
| CA | canada seo agency | 880 | Same search as above | Natural variation | — |
| CA | web design company in canada | 480 | Buyer intent, truthful wording needed | Natural variation of "web design companies" (list-seeking) | "website designer for Canadian small businesses" |
| CA | website redesign company | 70 | Custom quote only, no package | Future market opportunity | — |
| IN | landing page development agency | 20 | Buyer intent, truthful wording needed | Requires further evidence (volume 20, no KD) | "landing page development" |
| IN | landing page for web development company | 20 | Navigation: a web firm's own page | Excluded | — |
| IN | local seo company | 390 | Genuine service opportunity | Selected (measured as "local seo specialist") | "local SEO specialist" |
| IN | seo company in india | 9900 | Genuine service opportunity | Selected (measured as "seo services in india") | "SEO services in India from a founder-led studio" |
| IN | website development company in india | 2400 | Buyer intent, truthful wording needed | Pool (KD 46; owner already says "Website development services") | "independent website developer in India" |
| SG | seo singapore services company | 1600 | Awkward | Excluded | — |
| SG | singapore seo agency | 390 | Buyer intent, truthful wording needed | Future market opportunity (KD 48) | "SEO consultant for Singapore businesses" |
| SG | web development company singapore | 590 | Buyer intent, truthful wording needed | Pool (KD 39) | "web development for Singapore businesses" |
| SG | web design and web development company | 390 | Same search as below | Pool | — |
| SG | web design and development company singapore | 320 | Same search as above | Natural variation | — |
| UK | landing page design agency uk | 30 | Buyer intent, low evidence | Requires further evidence | "landing page design" |
| UK | professional landing page design agency | 20 | Buyer intent, low evidence | Requires further evidence | — |
| UK | local seo marketing agency | 480 | Wants a large marketing agency | Pool (page capacity) | — |
| UK | instagram advertising agency | 720 | Buyer intent, truthful wording needed | Pool | "Instagram ads managed with Facebook ads" |
| UK | facebook ads management agency | 320 | Genuine service opportunity | Selected (measured as "facebook ads management") | "Facebook ads management, run by the founder" |
| UK | web design and development agency | 1000 | Buyer intent, truthful wording needed | Pool (KD 41) | "website design and development by an independent developer" |
| UK | web design and development company | 1000 | Same search as above | Pool (KD 42) | as above |
| US | agency landing page design | 20 | Navigation or unclear (a page for an agency) | Requires further evidence | — |
| US | facebook ads management agency | 390 | Genuine service opportunity | Selected (measured as "facebook ads management") | "Facebook ads management, run by the founder" |
| US | meta ads management agency | 110 | Genuine service opportunity | Same intent as "facebook ads management agency", served by its section | "Meta ads management provider" |
| US | professional website design company | 720 | Genuine service opportunity | Same intent as the "…for small businesses" phrase, served by its section | "professional website design by an independent developer" |
| US | professional website design company for small businesses | 1300 | Genuine service opportunity | Selected (measured as "professional website design for small businesses") | "professional website design for small businesses, by an independent developer" |

## Excluded by hand, with reasons (28)

| Mkt | Phrase | Vol | Reason |
|---|---|---|---|
| UK | consultant seo | 880 | unnatural phrase; the intent is covered by its natural form |
| US | seo experts design custom packages | 210 | unnatural phrase; the intent is covered by its natural form |
| AE | search engine optimization seo services | 4400 | unnatural phrase; the intent is covered by its natural form |
| CA | expert for seo | 140 | unnatural phrase; the intent is covered by its natural form |
| UK | seo audit consultant | 480 | unsupported service: no standalone audit is sold |
| UK | consultant seo services | 720 | unnatural phrase; the intent is covered by its natural form |
| IN | seo audit service | 720 | unsupported service: no standalone audit is sold (the monthly plan includes technical checks) |
| US | adult website design packages | 50 | unsupported audience |
| US | small business website design and management services | 590 | unsupported service: ongoing website management is not a package |
| CA | seo audit expert | 140 | unsupported service: no standalone audit is sold |
| US | website design google ads management google maps optimization package pricing | 40 | bundles Google Ads management, which is not sold |
| SG | seo singapore services company | 1600 | unnatural phrase; the intent is covered by its natural form |
| IN | e commerce website development cost in india | 110 | unsupported service: online stores are a custom quote, not a package |
| CA | seo expert ca | 110 | unnatural phrase; the intent is covered by its natural form |
| US | seo services for small business $6000 monthly budget | 90 | unnatural phrase; the intent is covered by its natural form |
| US | full service website design and management for small businesses | 260 | unsupported service and "full service" implies a large team |
| UK | local seo agencies | 390 | list of agencies: the buyer is comparing firms, a one-founder studio is not one of a list |
| CA | small business seo firm | 260 | firm wording implies a team |
| CA | expert seo firm | 260 | firm wording implies a team |
| IN | adult seo services | 260 | unsupported audience |
| CA | agency for local seo | 260 | unnatural phrase; the intent is covered by its natural form |
| UK | agency for local seo | 260 | unnatural phrase; the intent is covered by its natural form |
| US | local seo agencies | 1900 | list of agencies |
| CA | local seo agencies | 260 | list of agencies |
| SG | search engine optimization seo services | 110 | unnatural phrase; the intent is covered by its natural form |
| CA | logo and website design packages | 20 | unsupported service: logo design is not sold |
| AE | seo digital marketing company dubai | 1000 | large-agency intent: full digital marketing team |
| IN | landing page for web development company | 20 | navigation: a web company looking for its own landing page |

## Supporting content opportunities (top 12 of 32)

| Mkt | Phrase | Vol | KD | Use |
|---|---|---|---|---|
| IN | instagram ads cost | 1600 | 49 | answer in an FAQ or guide, linked to the price |
| US | seo company for contractors | 1000 | 27 | contractors page owns this intent; link from the hub |
| US | average cost of website design for small business | 1000 | 35 | answer in an FAQ or guide, linked to the price |
| IN | website creation cost in india | 880 | 18 | answer in an FAQ or guide, linked to the price |
| US | seo services for contractors | 720 | 27 | contractors page owns this intent; link from the hub |
| IN | website making cost in india | 720 | 25 | answer in an FAQ or guide, linked to the price |
| US | seo agency for contractors | 480 | 26 | contractors page owns this intent; link from the hub |
| UK | average cost of website design for small business uk | 390 | 4 | answer in an FAQ or guide, linked to the price |
| IN | e commerce website making cost in india | 170 | 22 | answer in an FAQ or guide, linked to the price |
| SG | website creation cost | 140 | 45 | answer in an FAQ or guide, linked to the price |
| IN | instagram ads price | 110 | 43 | answer in an FAQ or guide, linked to the price |
| IN | how much a website cost in india | 110 | 18 | answer in an FAQ or guide, linked to the price |

## Future market opportunities (top 12 of 65) and the country-service page assessment

No new country-service routes in Phase 3B. `MarketConfig` sets `page: false` for every hub service.

| Mkt | Phrase | Vol | KD |
|---|---|---|---|
| UK | web design agency | 12100 | 57 |
| SG | web design agency singapore | 5400 | 54 |
| AE | seo services in dubai | 4400 | 50 |
| CA | web design agency | 3600 | 74 |
| UK | freelance seo consultant | 2900 | 50 |
| AE | dubai web design company | 1900 | 60 |
| CA | seo expert | 1600 | 46 |
| US | local seo marketing agency | 1600 | 47 |
| US | professional website design | 1600 | 60 |
| US | affordable seo package | 1300 | 45 |
| US | google business profile management | 1300 | 75 |
| US | professional website designer | 1300 | 60 |

Assessment for a later phase. The figures count pool rows per market and cluster, not summed volume:

| Candidate | Evidence | Content differentiation | Commercial value | Cannibalisation risk | View |
|---|---|---|---|---|---|
| UK SEO (`/uk` SEO section) | 94 rows. "seo consultant" 8,100, KD 26. Median KD 32 | Strong. The UK "SEO consultant" angle differs from the India package page | High (CPC around £9 to £14) | Low against `/seo-services`, which is India-priced | Strongest candidate |
| US SEO and local SEO | 90 SEO rows and 42 local SEO rows. Median KD 27 to 33 | Strong: package and Maps angle in USD | High (CPC around $14 to $27) | Medium. The hub's SEO section would compete | Second |
| US website services | 104 rows, median KD 35 | Medium | High | Medium | Consider after SEO |
| CA SEO | 90 rows, median KD 32 | Medium | Medium | Low | Later |
| AE SEO and web design | "seo services in dubai" 4,400, KD 50. Agency homepages rank | Weak without local proof | Medium | Low | Not until there is evidence of Dubai work |
| SG all | Web design KD 39 to 54 | Weak | Medium | Low | Not yet |

Before any route is built: re-sample the SERP for each candidate phrase, confirm that the hub section alone does not rank after the Phase 3B recrawl (28 days), and get the founder's approval.

## Excluded on purpose (gates, unchanged)

- Near me, city and place terms.
- Australia, which is not in the data.
- Retired or held offers: clinic or dental, maintenance, ecommerce, platform builders, app work.
- The word "AI".
- Superlatives.
- Jobs, courses, templates and DIY.
- Tool navigation.
- Scope not sold.
- Organic social media management. It stays excluded by decision, because four packages are sold.
- "Cheap".
- Industry niches without a page.
