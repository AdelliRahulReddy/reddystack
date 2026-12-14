# Studio growth research review

14 December 2026 · Read-only review of the other session’s [research](STUDIO-GROWTH-INTELLIGENCE-PHASE-3.md) and [proposed implementation](CLAUDE-PHASE-3-IMPLEMENTATION-PLAN.md). I checked the exports and scoring logic locally. No new Semrush queries, campaigns, profile changes or publishing.

## Decision

Use the research to choose tests on existing pages. Start with the India cost guide and the UK website package. Keep the new US advertising and Canada SEO sections stable while measuring them. Current evidence does not establish how many enquiries or sales any of these queries generate.

## What the files support

| Finding | What to do with it |
|---|---|
| [Incremental keywords](research/phase-3/claude/incremental-keywords.csv) contains 6,978 distinct market and normalized phrase pairs. No exact matches against the saved prior phrase list. | Keep country context. Word-order variants and near synonyms still need grouping by buyer question. |
| 177 P0, 590 P1, 1,288 P2, 1,385 P3 and 3,538 HOLD. SEO takes 158 of the 177 P0 slots. The top 50 uses country quotas and reserves three slots for landing/lead terms. Two entries are P2. | Treat the order as a shortlist. Judge package fit and a plausible sales path before prioritizing an edit. |
| [Keyword gap](research/phase-3/claude/keyword-gap.csv) has 445 country and phrase records, including 58 also in the incremental file. All 445 use the same inference about ReddyStack’s absence based on six rankings. | Label our position unknown until independently checked per query. This is a competitor ranking export. Avoid adding the two row counts or presenting these as verified missing rankings. |
| [Country results](research/phase-3/claude/semrush-serp-analysis.csv) cover 56 queries. Only UK “web design packages” exactly matches the [top 50](research/phase-3/claude/top-50-keywords.csv) within the same country. 21 of the 50 have only informational intent in the export. | Check actual country results for shortlisted queries before expanding content. India has 8 sampled searches and Singapore 7. |
| 41 of 56 results flag an AI Overview. The [60 prompts](research/phase-3/claude/ai-prompts.csv) are proposals. | This measures the presence of an answer feature. ReddyStack’s citation rate remains unmeasured. |
| [57 competitors](research/phase-3/claude/competitors.csv) and [20 backlink candidates](research/phase-3/claude/backlink-prospects.csv) are recorded. Some competitor entries have little detail. | Verify each shortlisted URL, eligibility, cost and public information. Correct existing listings first, subject to approval. Do not buy links or disavow from aggregate scores. |

## HOLD review

The [filter](research/phase-3/claude/scripts/build_tables.py) puts 1,162 entries in the unrecognised modifier category before any offer-specific overrides are considered separately. Some are genuine place names or brands. Some are ordinary service descriptions. The table below gives examples from the exports, with estimated monthly volume and difficulty in that market.

| Market and phrase | Volume | KD | Decision |
|---|---:|---:|---|
| India · website development charges | 1,000 | 17 | Reconsider. “Charges” expresses price intent. Compare with existing queries on the website cost guide. |
| US · SEO for painting contractors | 480 | 3 | Reconsider for the existing contractor page. Verify whether results favor agencies, guides or directories. |
| US · SEO for concrete contractors | 260 | 6 | Same audience test. Avoid duplicate trade pages. |
| Canada · SEO for concrete contractors | 140 | 15 | Validate separately. Check currency and country-specific expectations before routing Canadian visitors. |
| UK · bespoke web design | 2,400 | 19 | “Bespoke” describes scope. Keep on hold unless a custom quote is a good fit. |

Conversely, Canada’s “agence seo” has P0 despite low recorded buyer intent. Defer until French-language sales and delivery are supported. Seven P0 terms include “near me”. A remote offer cannot establish local proximity. Keep the clinic, maintenance and other offer decisions separate from the location filter.

## Proposed next sprint

1. Record the first recrawl of the India guide after its recent revision. Compare 28 complete days before and after that recrawl. Split branded and non-branded searches, country, device and landing page. Exclude Builders and test records. Check the guide’s pricing snippet and enquiry path before changing the title.
2. Inspect UK “web design packages” first. The file reports 1,300 searches and KD 17, with pricing pages prominent. The UK hub already has a five-page example. Test one genuinely useful improvement such as a handover example, with founder-approved evidence.
3. Verify US “small business SEO packages” and Canadian “Facebook ad management” in their local results. Keep their estimated 1,600 and 260 searches distinct from actual traffic. Check whether buyers expect an agency, software, pricing or a guide. Avoid introducing a second simultaneous test on either hub.
4. Review the existing GoodFirms phone and Clutch service descriptions with the founder. Use the approved phone +91 70327 84208. No external edits have been made.
5. Track genuine enquiries, qualified leads, written quotes, first paid invoices and collected revenue by currency. Record low-volume results as inconclusive. Use Search Console for aggregate query trends and enquiry references for sales outcomes.
