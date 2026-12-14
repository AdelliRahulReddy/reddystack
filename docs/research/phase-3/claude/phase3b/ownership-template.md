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
{{STATUS}}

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
{{SELECTED}}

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

{{AGENCY}}

## Excluded by hand, with reasons (28)

| Mkt | Phrase | Vol | Reason |
|---|---|---|---|
{{EXCL}}

## Supporting content opportunities (top 12 of 32)

| Mkt | Phrase | Vol | KD | Use |
|---|---|---|---|---|
{{SUPPORT}}

## Future market opportunities (top 12 of 65) and the country-service page assessment

No new country-service routes in Phase 3B. `MarketConfig` sets `page: false` for every hub service.

| Mkt | Phrase | Vol | KD |
|---|---|---|---|
{{FUTURE}}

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
