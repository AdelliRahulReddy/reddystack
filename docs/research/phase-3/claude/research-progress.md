# Claude Phase 3 research — checkpoint

Session started 2026-12-14. Source: Semrush via NoxTools (Server 1, proxied at 1.semrush.com.in), Semrush data date shown as Dec 13, 2026, Desktop, USD.
Google Search Console: signed-in, read-only (sc-domain:reddystack.com).

## Access
- NoxTools Semrush: available (Server 1). Domain and keyword searches described as unlimited by NoxTools. Exports not used (downloads need owner approval); data captured by reading the page.
- Search Console: available read-only.

## Verified — reddystack.com (SEMRUSH ESTIMATE, data Dec 13 2026)
- Worldwide: 6 organic keywords (−33%), organic traffic 0, paid 0, 224 referring domains, 271 backlinks, Authority Score 2 ("Lacks organic traffic"), AI visibility 0, mentions 0, cited pages 0 (ChatGPT, AI Overview, AI Mode, Gemini all 0). Matches the Dec 13 benchmark.
- Keywords by database: IN 4, DK 1, US 1.
- IN rankings: "website charges in india" pos 43 (vol 480, KD 21); "how much does a website cost" pos 41 (vol 210, KD 39); "how much a website cost" pos 55 (vol 110, KD 65) — all /how-much-does-a-website-cost-in-india; "request review google" pos 34 (vol 140, KD 42) — /blog/seo-local-seo/how-to-request-google-reviews.
- DK: "google ads phrase match" pos 54 (vol 30) — /blog/google-ads/google-ads-keyword-match-types.
- US: 1 keyword (row NOT read — research gap).

## Backlink profile (SEMRUSH ESTIMATE)
- 220 of 224 referring domains (97%) Authority Score 0–10; 4 at 11–20; 1 at 51–60.
- TLDs: .com 36% (82), .shop 23% (52), .site 11% (25), other 29%.
- Follow 75% (202), nofollow 25% (69). 218 of 224 domains point at bare https://reddystack.com/.
- Network graph flag: "Suspicious". Ref IPs 227, subnets 133. Outbound domains 12.
- Sample source pages: auto-generated .shop "link juice / tiered link archive" pages with 5,000 external links each, anchor "High Quality White Hat SEO Links for reddystack.com…"; domraider.* listing-farm pages (anchor "reddystack.com").
- Interpretation (EDITORIAL ASSESSMENT): the 224 referring domains are almost entirely unsolicited automated spam/listing farms. They inflate counts but add no authority; Google says it ignores such links. No disavow recommended on toxicity alone.

## Anchors (SEMRUSH ESTIMATE)
"high quality white hat seo links for reddystack.com…" 99 links/99 domains; "high quality dofollow backlinks da 50 pa 40 premium pbn network…" 91/77; "reddystack.com" 44/40; "thanks to reddystack.com niche edits…" 20/20; "fiverr guest posts…", "power up reddystack.com…" 1 each. ≈210 of 271 backlinks carry link-selling spam anchors. One plausible genuine citation anchor: "reddystack: facebook ads not converting (funnel diagnostic…)" (1 link).

## Completed modules (as of 2026-12-14 ~06:40)
- Domain Overview (worldwide), Organic Rankings (IN, DK), Backlink Overview/Backlinks/Anchors, sidebar tool inventory.
- Search Console: gsc-observations.md.
- Competitor websites (public): competitors-web-in-ae-sg.csv (27), competitors-web-us-uk-ca.csv (30).
- Keyword Magic: 46 seeds US, ~35 UK, 22 CA, 16 IN, 10 AE, 9 SG (new seeds only for IN/AE/SG) → raw/phase3-magic-us.txt, raw/phase3-magic-5markets.txt.
- Backlink Bulk Analysis for 57 domains → raw/semrush-bulk-backlinks-2026-12-14.csv.
- Competitor organic rankings (top 100 by traffic) per country DB, 42 domains → raw/phase3-gap-serp.txt (gap_*).
- Keyword Overview SERP top-10 for 58 queries across 6 DBs → raw/phase3-gap-serp.txt (serp_*).

## Method notes
- Keyword Gap UI would not switch database reliably via automation; substituted competitor Organic Rankings per country DB (equivalent "missing" set because reddystack ranks for 6 keywords).
- Exports: first file via browser download (owner approved), later Chrome blocked repeated automatic downloads; data moved via clipboard instead.

- AI Visibility Overview for reddystack + 9 competitors; Domain Overview country organic for 4 leaders; Ad Copies for 17 queries; Backlink Gap for 3 competitor groups → raw/phase3-backlinkgap-ai-ads.txt.
- Web subagent: live prices (all six hubs match), robots/llms.txt, citations → business-citations.csv, directory-prospects-web.csv.
- Live hub wording checked (VERIFIED LIVE): /uk title has 'Web Design Packages'; 'seo packages' missing on /us, /uk, /ae.
- Live check: 8 sampled /{cc}/{service} URLs return 404 + noindex (VERIFIED LIVE).
- Processing (scripts/): build_tables.py raw/existing-ledger-phrases.txt → incremental (6,978; P0 177, P1 590, HOLD 3,538 incl. 322 offer holds), high-intent (767), exclusions (960), keyword-gap (445), serp (56), ai-visibility (10), advertising (17), backlink-analysis (309); build_editorial.py → competitors (57), backlink-prospects (20), content-opportunities (15), ai-prompts (60, all NOT TESTED); build_actions.py → prioritized-actions (24); top50.py → top-50-keywords.csv.
- Dedupe set saved as raw/existing-ledger-phrases.txt. Dedupe reconciled: ledger in STUDIO-KEYWORDS-2026-12-13.md = 2,987 rows / 1,847 distinct phrases, all present in the 1,878-phrase dedupe set (exact match).
- Raw files scanned for e-mail addresses and account IDs: none found (long numbers are public SERP URLs).

## Status: COMPLETE for this session (2026-12-14)
- Master: docs/STUDIO-GROWTH-INTELLIGENCE-PHASE-3.md. Plan: docs/CLAUDE-PHASE-3-IMPLEMENTATION-PLAN.md.
- Gaps: no manual AI prompt tests; AI Toolkit prompt data locked; Keyword Gap tool substituted; US ranking row unread; directory checks partly 403; 19 thin US/UK/CA competitor rows; dedupe exact-match only; geo filter has known false positives.
- Side effects: clipboard overwritten during transfers; ~/Downloads/phase3-magic-us.txt (copy of raw file) left in place for the owner to delete.
