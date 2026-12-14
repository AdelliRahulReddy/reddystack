# ReddyStack Studio · Growth intelligence, Phase 3

Research date: 14 December 2026. Semrush data: 13 December 2026 snapshot, desktop, USD, accessed through NoxTools.
Prepared by Claude (research lead) for independent review by Codex. **This is research, not implementation.** Nothing was changed on the site, nothing was committed, pushed or deployed, and no external profile, form or account was touched.

Supporting files: [docs/research/phase-3/claude/](research/phase-3/claude/). Implementation plan: [CLAUDE-PHASE-3-IMPLEMENTATION-PLAN.md](CLAUDE-PHASE-3-IMPLEMENTATION-PLAN.md).

**Evidence labels used:**

| Label | Meaning |
|---|---|
| **VERIFIED LIVE** | Fetched or seen on the live site on 14 Dec 2026 |
| **SEMRUSH ESTIMATE** | A Semrush model figure, not a measured result |
| **SEARCH CONSOLE OBSERVATION** | Google Search Console, 3 months from 12 Sep 2026 |
| **COMPETITOR WEBSITE OBSERVATION** | Taken from a competitor's public pages |
| **HISTORICAL PROJECT DATA** | From earlier ReddyStack research documents |
| **EDITORIAL ASSESSMENT** | My judgement |
| **PROPOSED OPPORTUNITY** | Not yet validated |
| **UNAVAILABLE** | Could not be obtained |
| **REQUIRES VALIDATION** | Needs a check before anyone relies on it |

---

## 01. Executive summary

- **ReddyStack is almost invisible in search.** It ranks for 6 keywords worldwide, none in the top 30. Semrush estimates organic traffic at 0. Search Console shows 16 clicks in 3 months, 11 of them to the homepage. (SEMRUSH ESTIMATE, SEARCH CONSOLE OBSERVATION)
- **The 224 referring domains are not authority.** About 210 of the 271 backlinks use link-selling spam anchors from .shop and .site farms. The Authority Score is 2. This is unsolicited spam: **monitor it, don't disavow.** (SEMRUSH ESTIMATE + EDITORIAL ASSESSMENT)
- **Search demand is easiest to win where it asks for packages and monthly plans.** Most of the low-difficulty, high-intent demand found is outside India:
  - US: "small business seo packages" (1.6K searches/month, KD 3), "google maps seo services" (1.3K, KD 16), "web design and seo packages" (1.0K, KD 12)
  - UK: "web design packages" (1.3K, KD 17), "local seo consultant" (1.0K, KD 15)
  - Canada: "facebook ad management" (260, KD 9)

  ReddyStack already publishes those packages in local currency on each hub. Some hubs already use buyer wording: the /uk title says "Web Design Packages", and every hub says "meta ads management" and "local seo". The gaps are specific:
  - "seo packages" is missing on /us, /uk and /ae.
  - "small business seo" is missing on /us and /uk.
  - "facebook ads" wording appears only on /us.

  (SEMRUSH ESTIMATE; hub wording VERIFIED LIVE 14 Dec 2026)
- **Few competitors publish one fixed local-currency price for all four services.** Published Meta ads fees are rare everywhere. ReddyStack is cheapest in the UAE and Singapore and mid-priced in India. Its weakness is proof: 0 reviews and 0 AI mentions. The proof leaders show 79–249 reviews and 38–169 AI mentions. (COMPETITOR WEBSITE OBSERVATION, SEMRUSH ESTIMATE)
- **AI Overviews dominate these searches.** One appears on 41 of the 56 commercial queries sampled, and a local pack on 22. Rankings alone won't capture this. Clear, consistent facts about the business across the site and its directory profiles matter too. (SEMRUSH ESTIMATE)
- **Country service pages exist in code but return 404 live with noindex.** I recommend keeping it that way. Six near-identical `/{cc}/{service}` pages would be doorway risk. Target keywords through sections on the hubs plus the one global service page per service. (VERIFIED LIVE + EDITORIAL ASSESSMENT)
- **Recommended next sprint (30 days):**
  - Rewrite the India cost guide's snippet and pricing table.
  - Add the missing "seo packages", "small business seo" and "facebook ads management" wording to the hubs that lack it.
  - Strengthen /seo-services, /service/seo-local-seo and /service/meta-ads.
  - Fix the founder name everywhere.
  - Correct Clutch and ask real clients for reviews.
  - Verify that the existing enquiry attribution captures country and package, then add a monthly per-hub report.

## 02. Research methodology

1. Baseline:
   - Semrush Domain Overview, Organic Rankings and Backlinks for reddystack.com.
   - Search Console (read-only) performance by country, page and query.
2. Competitor discovery: two web research passes, one for IN/AE/SG and one for US/UK/CA. Then Semrush Organic Competitors and Bulk Backlinks for 57 domains.
3. Keyword research:
   - Semrush Keyword Magic, broad match, in each country database.
   - 46 seeds for the US, plus new seeds for the other five markets.
   - Rows exported by in-page extraction, then cleaned in Python ([scripts/](research/phase-3/claude/scripts/)).
4. Competitor keyword gap: each competitor's Organic Rankings (top 100 by traffic) in its own country database, kept where the competitor ranks in the top 20 and the keyword is buyer-relevant.
5. SERP analysis: Keyword Overview for 58 commercial queries (56 returned results). Each top-10 URL is classified by page type.
6. Backlinks:
   - Backlink overview, referring domains and anchors.
   - Backlink Gap against three competitor groups of four.
7. AI visibility: the Semrush AI Visibility overview for reddystack.com and 9 competitors.
8. Advertising: Keyword Overview → Ad Copies for 17 commercial queries.
9. Directories, citations, live prices and robots.txt: a web-check subagent ([business-citations.csv](research/phase-3/claude/business-citations.csv), [directory-prospects-web.csv](research/phase-3/claude/directory-prospects-web.csv)).
10. Deduplication:
    - Every new keyword was checked against the existing ledger in `docs/STUDIO-KEYWORDS-2026-12-13.md`: 2,987 country–phrase rows and 1,847 distinct phrases.
    - I reconciled the count: all 1,847 phrases are in the dedupe set.
    - The set holds 1,878 phrases. The extra 31 come from `docs/keywords/*.tsv|csv` and older markdown keyword tables.
    - Matching is exact phrase only. Singular/plural and word-order variants were merged only in the top-50 list.

**Scoring (out of 100, transparent; script: [build_tables.py](research/phase-3/claude/scripts/build_tables.py)):**

| Factor | Max | Rule |
|---|---:|---|
| Buyer intent | 25 | 25 if the keyword contains hire / agency / company / services / packages / pricing / quote / near me / management / consultant / expert / specialist; 20 if Semrush intent is T or C; 18 for price research; otherwise 8 |
| Business fit | 20 | Core service (website, landing page, SEO, Meta ads) 20; lead generation 12; other 6. See the caps below the table |
| Ranking feasibility | 15 | KD <20: 15 · <30: 12 · <40: 9 · <50: 6 · else 3 · KD missing: 7 |
| Topical relevance | 10 | Core 10, else 5 |
| Demand | 10 | Volume ≥1,000: 10 · ≥500: 8 · ≥200: 6 · ≥50: 4 · else 2 |
| Recurring revenue | 10 | SEO/Meta 10 · maintenance/monthly 8 · one-off build 4 |
| Effort | 5 | Existing destination 5 · no destination 1 |
| Confidence | 5 | KD, CPC and volume all present 5 · partial 3 |

**Caps on business fit:**

| Condition | Fit capped at |
|---|---:|
| Industry niche | 16 |
| White-label, reseller or outsourcing (agency buyers) | 10 |
| Ecommerce or platform-specific | 10 |
| Organic "social media agency" without ads wording | 12 |
| Wording that needs "AI", "LLM" or "GEO" (also forced to HOLD) | 6 |
| Brand or junk phrasing | 4 |
| Geography outside the home market | 6 |

**Tiers:**

| Tier | Rule |
|---|---|
| P0 | ≥92 and volume ≥50 |
| P1 | ≥84 |
| P2 | ≥70 |
| P3 | Below 70 |
| HOLD | Geography rule failed; adjacent service below P0; or an offer hold: maintenance (not one of the four packages), clinic/dental (offer retired), AI/LLM/GEO wording (public site never says AI) |
| EXCLUDE | Matched the exclusion dictionary ([section 19](#19-keyword-exclusions)) |

**Geography rule (doorway guard).** These go to HOLD:
- A city or region name in any of the six markets. Hyderabad is allowed for India; Dubai and Singapore count as home.
- A modifier for a different country.
- A "in/near X" place phrase.
- A rare token that appears in fewer than 3 country databases and fewer than 8 times overall. This catches unlisted towns and brands.

Known limitation: some generic words still get held ("plans", "need"), and "contact us" or "about us" in non-US databases reads as a US modifier. HOLD rows are reviewable, not deleted.

## 03. Available Semrush tools

Accessed through NoxTools server 1, plan valid until 3 Jan 2027.

**Used:**
- Domain Overview
- Organic Rankings
- Organic Competitors
- Keyword Overview, including SERP Analysis and Ad Copies
- Keyword Magic Tool
- Backlinks: overview, referring domains, anchors, Bulk Analysis
- Backlink Gap
- AI Visibility Overview

**Visible in the menu but not used:**
- Keyword Strategy Builder, SEO Writing Assistant
- Site Audit (runs on separate servers)
- Position Tracking (needs a project)
- Local Listing Management and Map Rank Tracker
- Traffic & Market toolkit, AI PR
- Content and Ad panels (these rendered blank)

**Locked or failed:**

| Tool | Status |
|---|---|
| AI Visibility topic/prompt detail | Locked: shows a "Get AI Visibility Toolkit" upsell, not bought |
| Keyword Gap | The database selector could not be changed. I substituted per-competitor Organic Rankings, which gives the same result here because reddystack ranks for only 6 keywords |
| Advertising history URL | Returned 404 |

No projects, trials or paid add-ons were created.

## 04. Data limitations

- **Semrush figures are model estimates.** Low-volume markets (CA, AE, SG) show volumes of 10–50 on many rows, and KD is often missing (labelled `unavailable`).
- **Coverage:**
  - Keyword Magic in India, UAE and Singapore used only new seeds, to avoid repeating the 13 Dec ledger.
  - Minimum volume: 20 in US/UK/IN, 10 in CA/AE/SG.
- **Competitor rankings:** only the top 100 rows by traffic per competitor. Several competitors had few rows (e.g. kodetra 0, himalayanitsolutions 0, markamo 1).
- **SERP extraction:** 56 of 58 queries returned results. Some low-volume queries had no SERP data.
- **Backlink Gap:** rows were parsed from page text, and merged rows were re-split by regex. Small parsing errors are possible in the long tail.
- **AI visibility:** worldwide only, all platforms combined. Prompt-level detail is locked. **No AI prompts were run manually** ([section 29](#29-ai-prompt-benchmark)).
- **Directory web checks:** many directories returned HTTP 403 to automated fetches. "Not found" often means "could not check".
- **US/UK/CA competitor file:** 19 of 30 rows are thin (little published detail).
- **US keyword row in Domain Overview:** the one US ranking keyword was not read.
- **Search Console:** 3-month window. Queries under the privacy threshold are hidden.

## 05. Existing SEO baseline

| Metric | Value | Label |
|---|---|---|
| Organic keywords (worldwide) | 6 (−33%) · IN 4, DK 1, US 1 | SEMRUSH ESTIMATE |
| Organic traffic | 0 | SEMRUSH ESTIMATE |
| Authority Score | 2 | SEMRUSH ESTIMATE |
| Backlinks / referring domains | 271 / 224 | SEMRUSH ESTIMATE |
| AI mentions / citations / cited pages | 0 / 0 / 0 | SEMRUSH ESTIMATE |
| GSC clicks / impressions / CTR / avg position | 16 / 1,020 / 1.6% / 23.1 | SEARCH CONSOLE OBSERVATION |

**Rankings in the India database:**

| Keyword | Position | Volume | KD | Page |
|---|---:|---:|---:|---|
| website charges in india | 43 | 480 | 21 | /how-much-does-a-website-cost-in-india |
| how much does a website cost | 41 | 210 | 39 | /how-much-does-a-website-cost-in-india |
| how much a website cost | 55 | 110 | 65 | /how-much-does-a-website-cost-in-india |
| request review google | 34 | 140 | — | the reviews blog post |

Denmark database: "google ads phrase match", position 54.

**Search Console by country (clicks / impressions / average position):**

| Country | Clicks | Impressions | Avg position |
|---|---:|---:|---:|
| India | 13 | 419 | 23.5 |
| US | 2 | 261 | 23.4 |
| UAE | 1 | 10 | 7.3 |
| Denmark | 0 | 88 | — |
| UK | 0 | 38 | 50.8 |
| Canada | 0 | 32 | 18.5 |
| Australia (retired market) | 0 | 28 | — |
| Singapore | under 5 impressions | | |

**Search Console by page:**

| Page | Clicks | Impressions | Avg position |
|---|---:|---:|---:|
| / | 11 | 142 | 3 |
| /how-much-does-a-website-cost-in-india | 0 | 188 | 12.1 |
| /portfolio | 0 | 106 | — |
| /service | 0 | 99 | — |
| /about/rahul-reddy-adelli | 1 | 83 | — |
| /us | 0 | 73 | 8.2 |
| /contact | 0 | 72 | — |
| /in | 2 | 23 | — |

Average position for the other hubs: /uk 13.2, /ca 15.0, /sg 17.0, /ae 22.3. Full detail: [gsc-observations.md](research/phase-3/claude/gsc-observations.md).

**Key gap.** The India cost guide is the only non-brand page with real impressions. It sits at positions 8–23 for its query cluster and gets 0 clicks. That makes it the cheapest win available.

## 06. Current business positioning

Live prices (VERIFIED LIVE, 14 Dec 2026):

| Hub | Landing page | Business website | SEO / month | Meta ads / month |
|---|---|---|---|---|
| /in | ₹5,999 | ₹19,999 | ₹9,999 | ₹14,999 |
| /us | $199 | $449 | $199 | $249 |
| /uk | £159 | £359 | £159 | £199 |
| /ae | AED 729 | AED 1,649 | AED 729 | AED 919 |
| /ca | C$279 | C$619 | C$279 | C$349 |
| /sg | S$269 | S$599 | S$269 | S$339 |

- **Positioning:** a founder-led Hyderabad studio with fixed, published prices in local currency.
- **robots.txt:** allows the search and AI retrieval crawlers by name (OAI-SearchBot, ChatGPT-User, Claude-SearchBot, PerplexityBot, Googlebot, Google-Extended, GPTBot, ClaudeBot).
- **/llms.txt** exists. (VERIFIED LIVE)
- **Weaknesses:**
  - No reviews anywhere.
  - No commercial case studies with verified outcomes.
  - The founder name appears in two forms ("Rahul Reddy" and "Rahul Reddy Adelli").
  - No Google Business Profile found.

## 07. Domain authority analysis

**reddystack.com:**
- **Authority Score:** 2.
- **Referring domains:** 220 of 224 have an Authority Score of 0–10.
- **TLDs:** .com 82, .shop 52, .site 25.
- **Links:** 202 follow, 69 nofollow.
- **Targets:** 218 domains link to the bare root.
- **Network graph:** Semrush flags it "Suspicious".
- **Top anchors:**
  - "high quality white hat seo links…" (99)
  - "high quality dofollow backlinks da 50 pa 40 premium pbn network…" (91)
  - "reddystack.com" (44)
  - "thanks to reddystack.com niche edits…" (20)

  One anchor looks like a genuine citation: "reddystack: facebook ads not converting (funnel diagnostic…)". (SEMRUSH ESTIMATE)

**Competitor Authority Scores (Bulk Analysis, SEMRUSH ESTIMATE):**

| Authority Score | Competitors |
|---|---|
| 40–42 | websites.ca 42; profiletree 41 (16.9K referring domains) |
| 30–39 | verzdesign 36; digitalgravity.ae 35; hedgehogdigital 33; mediaonemarketing 32; sociolabs 30; creativeans 30 |
| 25–29 | weblinkindia 28; coherentlab 28; digitalmarketingagency.sg 25; alakmalak 25 |
| Single digits | ibact.digital 8; pixel.sg 8; digitalbizstar 8 |
| 0–2 | several, including groundupmarketing, rankcrest, techwagon |

The direct small-studio competitors often have similar authority, so authority alone does not block ReddyStack. Proof and on-page relevance are the gaps. (EDITORIAL ASSESSMENT)

## 08. India research

**Market:** price-sensitive; most competitors publish prices.

| Service | Competitor price range |
|---|---|
| Landing page | ₹3,999–15,000 |
| Website | ₹4,999–60,000 |
| SEO | ₹2,999–45,000/month |
| Meta ads | ₹3,999–15,000/month |

Only clear direct competitor: aydigitaltech.com. (COMPETITOR WEBSITE OBSERVATION)

**SERP:** agency pricing pages dominate (33 of the sampled top-10 slots). An AI Overview appears on 6 of 8 sampled India queries.

| Query | Volume | KD |
|---|---:|---:|
| landing page design | 4.4K | 38 |
| seo services | 18.1K | 47 |
| website design company | 5.4K | 54 |
| local seo services | 1.9K | 24 |
| seo packages | 1.0K | 14 |
| website cost in india | 480 | 19 |
| website design packages | 210 | 16 |

**Incremental keywords:** 1,027 new India keywords, 236 of them P0–P2. Top picks:

| Keyword | Volume | KD | Note |
|---|---:|---:|---|
| best seo company hyderabad | 320 | 12 | Home city, so allowed |
| best seo company in india | 3.6K | 36 | |
| seo companies near me | 720 | 24 | |
| affordable website development company | 260 | 10 | |
| website designing company near me | 260 | 9 | |
| instagram ads cost india | 320 | 27 | |

India CPCs are very low (typically $0.3–1.0).

**Action:** fix the India cost guide first ([section 33](#33-existing-url-improvements)), then the Hyderabad SEO wording on /seo-services.

## 09. UAE research

**Market:** UAE pricing is AED 2,500 for a landing page, AED 4,000–7,500 for a website, AED 1,500–2,000/month for SEO and AED 549–2,950/month for Meta. ReddyStack is the cheapest. (COMPETITOR WEBSITE OBSERVATION)

No direct small-studio competitor was found; markamo and zonqora are partial matches. digitalbizstar.com, which claims Dubai, is based in Chennai. The leader is digitalgravity.ae:

| Metric | Value |
|---|---|
| Authority Score | 35 |
| Organic traffic in the AE database | 7.5K |
| Paid traffic | 0 |
| AI mentions / citations | 169 / 166 |

(SEMRUSH ESTIMATE)

**SERP:** agency homepages dominate. Six of 10 sampled queries show an AI Overview, and 6 show a local pack.

| Query | Volume | KD |
|---|---:|---:|
| seo company dubai | 5.4K | 50 |
| website design dubai | 2.9K | 42 |
| digital marketing agency dubai | 3.6K | 40 |
| social media agency dubai | 1.3K | 36 |
| local seo dubai | 260 | 23 |
| website cost in dubai | 30 | — |

**Incremental keywords:** 640, of which 225 are P0–P2. Top picks:

| Keyword | Volume | KD |
|---|---:|---:|
| seo dubai services | 260 | 10 |
| responsive web design company | 1.0K | 9 |
| best social media agency in dubai | 2.9K | 9 |
| social media marketing agency in dubai | 1.0K | 19 |

The social media terms are capped because ReddyStack sells paid Meta ads, not organic posting.

**Constraint:** never imply a UAE office.

## 10. US research

**Market:** the largest and most expensive.

| Service | Competitor price range |
|---|---|
| Landing page | $700–1,999 |
| Website | $559–2,500 |
| SEO | $209–1,470/month |
| Meta ads | $500+/month |

ReddyStack's $199 SEO and $249 Meta plans are below every published US competitor price observed. (COMPETITOR WEBSITE OBSERVATION)

**SERP:** forums and publishers (Reddit, Forbes, Wix, Zapier) take many slots, alongside agency pricing pages (29) and service pages (30). Nine of 10 sampled queries show an AI Overview.

| Query | Volume | KD | CPC |
|---|---:|---:|---:|
| local seo services | 27.1K | 27 | $12.74 |
| seo pricing | 8.1K | 50 | — |
| seo packages | 6.6K | 21 | — |
| small business seo | 5.4K | 59 | — |
| small business website design | 4.4K | 62 | — |
| affordable web design | 2.9K | 18 | — |
| facebook ads management | 2.9K | 72 | $28.28 |
| how much does a website cost | 2.9K | 41 | — |
| website design packages | 1.0K | 19 | — |
| landing page design services | 880 | 15 | — |

(SEMRUSH ESTIMATE)

**Incremental keywords:** 1,816, of which 627 are P0–P2. Strongest:

| Keyword | Volume | KD | CPC |
|---|---:|---:|---:|
| small business seo packages | 1.6K | 3 | $13.70 |
| google maps seo services | 1.3K | 16 | — |
| web design and seo packages | 1.0K | 12 | — |
| seo services for small businesses | 2.9K | 25 | $27.17 |
| home services facebook ads agency | 880 | 10 | — |
| professional website design company | 720 | 12 | — |
| meta ads management agency | 110 | 7 | — |

**Competitor-gap pattern:** local agencies (enleaf, geekinny, redefineweb) rank on city + service terms. Those are all HOLD under the doorway rule.

## 11. UK research

**Market:**
- Websites: £449–1,250
- SEO: £249–1,500/month
- No published landing page or Meta prices were observed.
- ReddyStack at £159 (SEO) and £359 (website) is the cheapest found.

(COMPETITOR WEBSITE OBSERVATION)

**SERP:** agency service pages (51) and pricing pages (26). AI Overviews on all 11 sampled queries.

| Query | Volume | KD | CPC |
|---|---:|---:|---:|
| local seo services | 5.4K | 16 | $8.84 |
| facebook ads agency | 2.9K | 22 | $10.50 |
| seo packages | 2.9K | 35 | — |
| web design packages | 1.3K | 17 | — |
| how much does a website cost | 1.3K | 5 | — |
| affordable web design | 1.3K | 35 | — |
| facebook ads management | 1.6K | 53 | — |

**Incremental keywords:** 1,455, of which 409 are P0–P2. Strongest:

| Keyword | Volume | KD | Note |
|---|---:|---:|---|
| local seo consultant | 1.0K | 15 | |
| technical seo consultant | 1.9K | 16 | Fit only if technical SEO is part of the SEO plan |
| web design packages | 1.3K | 17 | |
| facebook ads management agency | 320 | 21 | |
| facebook ad agency uk | 170 | 15 | |

**Takeaway:** the UK has the best ratio of difficulty to intent among the Western markets.

## 12. Canada research

**Market:**
- Websites: CAD 450–3,900
- Landing pages: from $1,500
- SEO: $399–1,650/month
- No published Meta prices were observed.

**SERP:** pricing pages (29) and service pages (29). 8 of 10 sampled queries show an AI Overview; "affordable web design" and "local seo services" do not.

| Query | Volume | KD | CPC |
|---|---:|---:|---:|
| local seo services | 2.4K | 23 | — |
| seo packages | 880 | 32 | — |
| facebook ads agency | 480 | 21 | — |
| affordable web design | 320 | 9 | — |
| facebook ads management | 210 | 60 | $26.88 |

**Incremental keywords:** 1,460, of which 371 are P0–P2. Strongest:

| Keyword | Volume | KD | CPC | Note |
|---|---:|---:|---:|---|
| facebook ad management | 260 | 9 | $26.88 | |
| local seo marketing agency | 390 | 15 | — | |
| technical seo agency | 390 | 13 | — | |
| website maintenance services | 1.3K | 19 | — | HOLD: maintenance is not one of the four packages |
| dental seo agency | 480 | 10 | — | HOLD: clinic offer retired |

## 13. Singapore research

**Market:**

| Service | Competitor price |
|---|---|
| Landing page | S$350 |
| Website | S$699–1,200 |
| SEO | S$480–1,200/month |
| Meta ads | simplygj: 15% of spend + S$1,000 minimum |

Direct competitors: digitalmarketingagency.sg (79 reviews) and inncelerator.com. (COMPETITOR WEBSITE OBSERVATION)

**SERP:** agency homepages and service pages dominate. Only 1 of 7 sampled queries shows an AI Overview (the lowest of any market), and 6 show a local pack. **The only paid ads observed in any market were here.** Advertisers:
- web design singapore: chillybin, pixel.sg, sgwebbuilder, studio20
- seo agency singapore: awebstar, tomodigital
- digital marketing agency singapore: beyondclicks, epos

| Query | Volume | KD |
|---|---:|---:|
| web design singapore | 2.4K | 47 |
| seo agency singapore | 2.9K | 49 |
| local seo singapore | 390 | 18 |
| website design singapore price | 320 | 16 |
| psg grant website | 20 | — |

**Incremental keywords:** 580, of which 187 are P0–P2. Strongest:

| Keyword | Volume | KD | CPC |
|---|---:|---:|---:|
| social media advertising agency | 390 | 19 | $10.54 |
| seo singapore services company | 1.6K | 35 | — |
| social media marketing agency in singapore | 880 | 27 | $6.81 |

**Constraint:** don't claim to be a PSG vendor unless that is verified.

## 14. Cross-country comparison

| Market | Demand for ReddyStack services | Typical KD of buyer terms | Price advantage | Proof gap | Overall |
|---|---|---|---|---|---|
| US | Highest | 3–30 on package wording, 40–70 on head terms | Very large | Large | **Priority 1 for SEO and Meta packages** |
| UK | High | 5–35 | Large | Large | **Priority 1** |
| India | Medium, low CPC | 10–40 | Mid-range | Large | **Priority 1 for conversion (home market, existing impressions)** |
| Canada | Medium | 9–30 | Large | Large | Priority 2 |
| UAE | Medium | 9–50 | Largest | Large | Priority 2 |
| Singapore | Small but commercial; ads active | 16–49 | Large | Large | Priority 3 |

(EDITORIAL ASSESSMENT from SEMRUSH ESTIMATE and COMPETITOR WEBSITE OBSERVATION)

## 15. Competitor intelligence

57 competitors are profiled in [competitors.csv](research/phase-3/claude/competitors.csv). It combines web observations with Semrush Authority Score, backlinks, visits, country organic traffic and AI mentions.

**Most important competitors:**

| Domain | Country | Why |
|---|---|---|
| aydigitaltech.com | IN | Only clear direct price-led competitor in India |
| sociolabs.in | IN | AS 30, 116 AI citations, strong India organic footprint |
| digitalgravity.ae | AE | AE organic and AI leader (7.5K traffic, 169 AI mentions) |
| digitalmarketingagency.sg | SG | Direct competitor with 79 reviews and 479 AI citations |
| mediaonemarketing.com.sg | SG | 249 reviews, 128 AI mentions |
| verzdesign.com | SG | 8.2K SG organic traffic, 137 AI mentions |
| profiletree.com | UK | AS 41, 513 AI citations (content-led) |
| hedgehogdigital.co.uk, cloudswitched.com | UK | Most UK buyer-term rankings in the gap set |
| enleaf.com, geekinny.com, redefineweb.com | US | US local and industry SEO rankings |
| websites.ca | CA | CA organic leader (8.4K traffic, AS 42) |

## 16. Keyword gap analysis

[keyword-gap.csv](research/phase-3/claude/keyword-gap.csv) has 445 competitor-ranked (top 20) buyer keywords that ReddyStack does not rank for and that are not in the existing ledger:

| Tier | Keywords |
|---|---:|
| P0 | 9 |
| P1 | 53 |
| P2 | 69 |
| P3 | 43 |
| HOLD | 271, mostly city variants from local agencies |

Strongest non-city gaps:

| Keyword | Market | Volume | KD | Competitor (position) | Tier |
|---|---|---:|---:|---|---|
| seo content agency | UK | 1,300 | 16 | cloudswitched.com (#1) | P0 |
| affordable seo services in uk | UK | 1,300 | 41 | localseoservicesuk.co.uk (#9) | P1 |
| consultant seo services | UK | 720 | 17 | cloudswitched.com (#9) | P0 |
| web development company dubai | UAE | 1,600 | 20 | digitalgravity.ae (#1) | P1 |
| seo cost singapore | Singapore | 720 | 16 | digitalmarketingagency.sg (#8) | P1 |
| social media advertising agency | Singapore | 390 | 19 | digitalmarketingagency.sg (#6) | P0 |
| facebook marketing agency singapore | Singapore | 170 | 12 | mediaonemarketing.com.sg (#8) | P0 |
| website development packages | India | 210 | 12 | weblinkindia.net (#2) | P1 |
| off page seo services | Singapore | 260 | 11 | digitalmarketingagency.sg (#1) | HOLD (rare-token rule) |

(SEMRUSH ESTIMATE)

## 17. Incremental keyword research

[incremental-keywords.csv](research/phase-3/claude/incremental-keywords.csv) holds 6,978 keywords that are new against the ledger, with exclusions already removed. Each row has volume, KD, CPC, competitive density, SERP-feature count, seed, geography check, destination, score, score breakdown and tier.

| Country | New keywords | P0–P2 (actionable) | Target ≥50 met? |
|---|---:|---:|---|
| US | 1,816 | 627 | Yes |
| UK | 1,455 | 409 | Yes |
| Canada | 1,460 | 371 | Yes |
| India | 1,027 | 236 | Yes |
| UAE | 640 | 225 | Yes |
| Singapore | 580 | 187 | Yes |

Tiers across all 6,978: P0 177 · P1 590 · P2 1,288 · P3 1,385 · HOLD 3,538. The HOLD count includes 322 offer holds: 197 maintenance, 76 AI wording, 49 clinic/dental.

### Top 50 keywords (balanced by country; variants merged)

Full rows: [top-50-keywords.csv](research/phase-3/claude/top-50-keywords.csv). CPC 0.0 means Semrush showed no CPC.

| # | DB | Keyword | Service | Vol | KD | CPC $ | Score | Tier | Destination |
|---|---|---|---|---:|---:|---:|---:|---|---|
| 1 | US | marketing agency lead generation | Lead generation | 720 | 19 | 22.12 | 79 | P2 | /landing-page-development-for-lead-generation |
| 2 | US | best landing pages for lead generation | Landing page | 210 | 38 | 10.57 | 79 | P2 | /landing-page-development-for-lead-generation |
| 3 | UK | technical seo consultant | SEO | 1900 | 16 | 0.0 | 100 | P0 | /uk (SEO section) + /seo-services |
| 4 | US | small business seo packages | SEO | 1600 | 3 | 13.7 | 100 | P0 | /us (SEO section) + /seo-services |
| 5 | US | google maps seo services | SEO | 1300 | 16 | 9.13 | 100 | P0 | /us (SEO section) + /seo-services |
| 6 | UK | local seo consultant | SEO | 1000 | 15 | 9.33 | 100 | P0 | /uk (SEO section) + /seo-services |
| 7 | US | web design and seo packages | SEO | 1000 | 12 | 7.63 | 100 | P0 | /us (SEO section) + /seo-services |
| 8 | UK | consultant seo | SEO | 880 | 19 | 10.41 | 98 | P0 | /uk (SEO section) + /seo-services |
| 9 | CA | b2b seo agency | SEO | 590 | 9 | 16.46 | 98 | P0 | /ca (SEO section) + /seo-services |
| 10 | UK | seo services consultants | SEO | 590 | 16 | 13.65 | 98 | P0 | /uk (SEO section) + /seo-services |
| 11 | US | seo services for small businesses | SEO | 2900 | 25 | 27.17 | 97 | P0 | /us (SEO section) + /seo-services |
| 12 | AE | seo consulting services | SEO | 480 | 11 | 0.0 | 96 | P0 | /ae (SEO section) + /seo-services |
| 13 | CA | local seo marketing agency | SEO | 390 | 15 | 0.0 | 96 | P0 | /ca (SEO section) + /seo-services |
| 14 | CA | technical seo agency | SEO | 390 | 13 | 0.0 | 96 | P0 | /ca (SEO section) + /seo-services |
| 15 | SG | social media advertising agency | Meta ads | 390 | 19 | 10.54 | 96 | P0 | /sg (Meta ads section) + /service/meta-ads |
| 16 | IN | best seo company hyderabad | SEO | 320 | 12 | 0.67 | 96 | P0 | /seo-services |
| 17 | AE | best seo company | SEO | 260 | 18 | 9.88 | 96 | P0 | /ae (SEO section) + /seo-services |
| 18 | AE | seo marketing company near me | SEO | 260 | 19 | 0.0 | 96 | P0 | /ae (SEO section) + /seo-services |
| 19 | AE | seo dubai services | SEO | 260 | 10 | 0.0 | 96 | P0 | /ae (SEO section) + /seo-services |
| 20 | CA | seo agency for small business | SEO | 260 | 16 | 0.0 | 96 | P0 | /ca (SEO section) + /seo-services |
| 21 | CA | facebook ad management | Meta ads | 260 | 9 | 26.88 | 96 | P0 | /ca (Meta ads section) + /service/meta-ads |
| 22 | IN | b2b seo services | SEO | 260 | 17 | 2.44 | 96 | P0 | /seo-services |
| 23 | IN | seo companies near me | SEO | 720 | 24 | 0.51 | 95 | P0 | /seo-services |
| 24 | IN | best seo company in india | SEO | 3600 | 36 | 0.63 | 94 | P0 | /seo-services |
| 25 | SG | seo singapore services company | SEO | 1600 | 35 | 0.0 | 94 | P0 | /sg (SEO section) + /seo-services |
| 26 | UK | web design packages | Business website | 1300 | 17 | 2.95 | 94 | P0 | /uk (website section) + /website-development |
| 27 | AE | responsive web design company | Business website | 1000 | 9 | 0.0 | 94 | P0 | /ae (website section) + /website-development |
| 28 | US | home services facebook ads agency | Meta ads | 880 | 10 | 0.0 | 94 | P0 | /us (Meta ads section) + /service/meta-ads |
| 29 | UK | facebook ad agency uk | Meta ads | 170 | 15 | 9.42 | 94 | P0 | /uk (Meta ads section) + /service/meta-ads |
| 30 | UK | facebook ads management company | Meta ads | 140 | 11 | 0.0 | 94 | P0 | /uk (Meta ads section) + /service/meta-ads |
| 31 | UK | instagram advertising agency uk | Meta ads | 140 | 13 | 0.0 | 94 | P0 | /uk (Meta ads section) + /service/meta-ads |
| 32 | US | best facebook ads agency | Meta ads | 140 | 19 | 73.75 | 94 | P0 | /us (Meta ads section) + /service/meta-ads |
| 33 | US | meta ads management agency | Meta ads | 110 | 7 | 0.0 | 94 | P0 | /us (Meta ads section) + /service/meta-ads |
| 34 | US | hire a facebook ads expert | Meta ads | 50 | 18 | 0.0 | 94 | P0 | /us (Meta ads section) + /service/meta-ads |
| 35 | UK | facebook ads management agency | Meta ads | 320 | 21 | 0.0 | 93 | P0 | /uk (Meta ads section) + /service/meta-ads |
| 36 | AE | best social media agency in dubai | Meta ads | 2900 | 9 | 6.21 | 92 | P0 | /ae (Meta ads section) + /service/meta-ads |
| 37 | AE | social media marketing agency in dubai | Meta ads | 1000 | 19 | 7.8 | 92 | P0 | /ae (Meta ads section) + /service/meta-ads |
| 38 | CA | meta ad agency | Meta ads | 50 | 20 | 14.14 | 91 | P1 | /ca (Meta ads section) + /service/meta-ads |
| 39 | IN | travel website development company | Business website | 320 | 4 | 0.83 | 90 | P1 | /website-development |
| 40 | IN | affordable website development company | Business website | 260 | 10 | 0.53 | 90 | P1 | /affordable-website-development |
| 41 | IN | website designing company near me | Business website | 260 | 9 | 0.63 | 90 | P1 | /website-development |
| 42 | IN | it company website design | Business website | 210 | 17 | 0.37 | 90 | P1 | /website-development |
| 43 | SG | best seo agency in singapore | SEO | 590 | 45 | 10.17 | 89 | P1 | /sg (SEO section) + /seo-services |
| 44 | CA | web design near me | Business website | 1000 | 35 | 4.41 | 88 | P1 | /ca (website section) + /website-development |
| 45 | SG | seo optimisation services | SEO | 110 | 38 | 0.0 | 88 | P1 | /sg (SEO section) + /seo-services |
| 46 | SG | professional seo services | SEO | 90 | 31 | 0.0 | 88 | P1 | /sg (SEO section) + /seo-services |
| 47 | CA | small business website design services | Business website | 70 | 7 | 8.51 | 88 | P1 | /ca (website section) + /website-development |
| 48 | SG | social media marketing agency in singapore | Meta ads | 880 | 27 | 6.81 | 87 | P1 | /sg (Meta ads section) + /service/meta-ads |
| 49 | SG | social media marketing agency | Meta ads | 720 | 20 | 8.19 | 87 | P1 | /sg (Meta ads section) + /service/meta-ads |
| 50 | IN | instagram ads cost india | Meta ads | 320 | 27 | 0.34 | 86 | P1 | /service/meta-ads |

**Reading notes:**
- **Selection rules:**
  - Commercial only: buyer intent high and volume ≥ 50.
  - Country quotas: US 10, UK 9, IN 9, CA 8, AE 7, SG 7.
  - At most 4 per country and service.
  - Plural, word-order and stopword variants merged.
  - The top-scoring landing-page and lead-generation terms are reserved first, so all four services appear. They qualify from P2 because the new landing-page terms are low volume; the big landing-page demand ("landing page design", 4.4K in India) is already in the existing ledger.
- **Mix:** 35 P0, 13 P1, 2 P2.
- **"marketing agency lead generation"** (#1) is ambiguous. It could be an agency that buys leads rather than one that wants a landing page. REQUIRES VALIDATION on the live SERP before adoption.
- **"social media agency"** terms (#15, #36, #37, #48, #49) cover organic posting, which ReddyStack doesn't sell. Use them only where the page talks about paid Meta ads.
- **"technical seo consultant/agency"** fits only if technical SEO is inside the monthly SEO plan.

## 18. High-intent commercial opportunities

[high-intent-keywords.csv](research/phase-3/claude/high-intent-keywords.csv) lists the 767 incremental P0/P1 keywords, sorted by score. Each one names a commercial modifier (packages, pricing, agency, company, services, hire, management, consultant). Three clusters stand out:

1. **"Packages" wording.** US/UK/CA SEO packages and web design packages. KD is mostly under 30, and ReddyStack has the packages already.
2. **Meta ads management.** Low KD in the UK and Canada, with high CPCs ($9–27, and $73.75 for "best facebook ads agency" in the US). Few competitors publish fees.
3. **Small business SEO.** US, UK and Canada.

## 19. Keyword exclusions

[keyword-exclusions.csv](research/phase-3/claude/keyword-exclusions.csv) lists 960 rows by reason:

| Reason | Rows |
|---|---:|
| Platform self-serve ads (Ads Manager, boost post, ad library) | 267 |
| Free / DIY / templates | 181 |
| Unsupported service (apps, logo, hosting, CRM, TikTok, YouTube ads) | 145 |
| Login / support | 77 |
| Academic / definitions | 63 |
| Tool brands (Wix, Shopify plans, Webflow…) | 56 |
| Ad specs | 45 |
| Jobs | 34 |
| Courses | 31 |
| Consumer shopping | 31 |
| Ad account rental | 22 |
| Black-hat / link selling | 6 |
| Salary | 2 |

These are **SEO topic filters**. The paid-ads note in each row says to add the term as a negative keyword only if a campaign runs on that seed. A further 3,538 rows are **HOLD** (geography, adjacent service, brand and offer rules). They are kept for review, not excluded.

## 20. SERP analysis

[semrush-serp-analysis.csv](research/phase-3/claude/semrush-serp-analysis.csv) covers 56 queries. Each row has the top 10 (URL, page Authority Score, referring domains), the SERP features and the page-type mix.

- **Agency service pages win most often.** They are the dominant type on 27 queries; agency pricing pages lead on 16. ReddyStack's hub and service pages are the right page types.
- **An AI Overview appears on 41 of 56 queries and a local pack on 22.**
- **In the US, Reddit, Forbes, Wix and Zapier hold many top-10 slots** for "small business website design". The winnable US terms are the narrower "packages" and "pricing" queries.
- **In the UAE and Singapore, homepages rank for head terms.** That favours the country hubs.

## 21. Competitor content analysis

From competitors.csv and the gap set (COMPETITOR WEBSITE OBSERVATION):
- Competitors who rank publish dedicated pricing or package pages with a table of what's included.
- They publish industry pages (contractors, dentists, law firms).
- Local agencies publish many city pages. Those are not appropriate for ReddyStack.
- The content-led leader (profiletree, 513 AI citations) wins with long guides and FAQs, not prices.
- Common conversion pattern: a free audit or consultation as the CTA, a phone number, reviews near the CTA.
- Meta ads pages rarely state a management fee. That is ReddyStack's clearest differentiator.

## 22. Keyword cannibalization

Not measurable from rankings: ReddyStack has only 6 ranking keywords. Risks to avoid at implementation time (EDITORIAL ASSESSMENT):
- /seo-services and /service/seo-local-seo both target "local seo services". One needs to own the "packages/pricing" wording; the other should own "what local SEO includes".
- /website-development, /affordable-website-development, /website-development-under-10000 and the India cost guide overlap on India price queries. Each should keep one decision ("which package", "cheapest acceptable option", "under ₹10,000", "how much does it cost").
- The country hubs and global service pages must not repeat the same paragraphs.

## 23. Backlink profile

See [section 07](#07-domain-authority-analysis) and [backlink-analysis.csv](research/phase-3/claude/backlink-analysis.csv).

**Recommendation:**
- No disavow.
- No outreach to remove links.
- Monitor for any manual action in Search Console.

The links are low-value spam that Google mostly ignores. A disavow based only on an automated toxicity score is not justified. (EDITORIAL ASSESSMENT)

## 24. Backlink gaps

The Backlink Gap was run against three competitor groups:

| Group | Competitors |
|---|---|
| Offshore India | alakmalak, codingclave, himalayanitsolutions, prateeksha |
| Western local | websites.ca, webpopdesign, hedgehogdigital, enleaf |
| Asia/Middle East | verzdesign, digitalmarketingagency.sg, digitalgravity.ae, sociolabs.in |

[backlink-analysis.csv](research/phase-3/claude/backlink-analysis.csv) holds the 309 parsed domains, screened into three groups:
- spam or scraper patterns
- platforms or mega-sites, where only a profile or UGC link is possible
- domains to review manually

Most "4 of 4 match" domains are scraper sites (sitelike, robuta and similar), so match count alone is a poor signal.

## 25. Prioritized backlink opportunities

All 20 are in [backlink-prospects.csv](research/phase-3/claude/backlink-prospects.csv). The founder submits; I prepare copy only.

**Top 10:**

| # | Domain | AS (Semrush) | Competitor matches | Action |
|---|---|---:|---|---|
| 1 | clutch.co | — | profile exists | Correct the existing profile, get reviews |
| 2 | designrush.com | 60 | 3/4 | Free listing |
| 3 | crunchbase.com | 75 | 4/4 | Free profile |
| 4 | techbehemoths.com | 44 | 3/4 | Free profile |
| 5 | techreviewer.co | 41 | 3/4 | Free profile |
| 6 | topdevelopers.co | 38 | 3/4 | Free profile (ignore paid placement) |
| 7 | goodfirms.co | — | known profile | Owner checks the phone number |
| 8 | provenexpert.com | 48 | 3/4 | Optional review platform |
| 9 | behance.net | 82 | 2 groups | Real case-study boards |
| 10 | linkedin.com | — | — | Company page |

**Then:**
- superbcompanies
- semfirms
- vendry.io
- getlisteduae (no UAE address may be implied)
- freelistingindia
- sulekha
- Google Business Profile (only if eligible)
- producthunt (only for a real launch)
- medium (republished studies)
- topseos (HOLD: pay-to-rank)

**Linkable asset:** the pricing study from 57 competitors ([section 32](#32-commercial-content-opportunities)). Outreach templates are not drafted here. That is deferred to Phase 3E and needs approval before anyone is contacted.

## 26. Business listing audit

Source: [business-citations.csv](research/phase-3/claude/business-citations.csv); live web checks on 14 Dec 2026.

| Platform | Status | Issue |
|---|---|---|
| Clutch | Exists | Says "AI UGC-style videos" (breaks the no-"AI" rule); name written "Reddystack"; no reviews; pricing undisclosed |
| GoodFirms | Unverified (HTTP 403) | The earlier phone issue (ending 2577) is neither confirmed nor cleared. The owner should check it |
| Instagram @reddy.stack | Exists | 9 followers, no phone |
| Own site | Exists | The founder name appears as "Rahul Reddy" (/contact, /llms.txt) and "Rahul Reddy Adelli" (/about, Clutch). **Owner to confirm the order** |
| DesignRush, LinkedIn (company and founder), Sortlist, TechBehemoths, The Manifest, UpCity, Crunchbase, Google Business Profile, Bing Places, Justdial, IndiaMART, Sulekha, Facebook | Not found | Several were blocked, so "not found" is not proof of absence |

Google Business Profile needs a real location customers can visit, or a service-area business with the address hidden. Virtual offices aren't allowed. **Never use a fake overseas address.**

## 27. AI search visibility

| Domain | AI mentions | Citations | Cited pages | Main country |
|---|---:|---:|---:|---|
| reddystack.com | 0 | 0 | 0 | — |
| digitalgravity.ae | 169 | 166 | 65 | AE 101 |
| verzdesign.com | 137 | 109 | 59 | SG 86 |
| mediaonemarketing.com.sg | 128 | 233 | 173 | SG 108 |
| websites.ca | 78 | 34 | 23 | CA 59 |
| profiletree.com | 60 | 513 | 384 | UK 32 / US 20 |
| digitalmarketingagency.sg | 38 | 479 | 302 | SG 26 |
| sociolabs.in | 18 | 116 | 70 | IN 15 |
| alakmalak.com | 9 | 20 | 12 | US 6 |
| ibact.digital | 8 | 76 | 48 | IN 8 |

(SEMRUSH ESTIMATE, AI Visibility Overview, worldwide, all platforms. [ai-visibility.csv](research/phase-3/claude/ai-visibility.csv))

## 28. Competitor AI citations

- **The most-cited competitors combine many indexed pages with reviews and directory presence.** digitalmarketingagency.sg and profiletree show cited-page counts of 302 and 384.
- **AI mentions follow the home country closely.** 60–84% of each leader's mentions come from its own country.
- **Prompt and topic detail is locked behind the AI Visibility Toolkit upsell**, so we cannot see which prompts cite whom. (UNAVAILABLE)

## 29. AI prompt benchmark

[ai-prompts.csv](research/phase-3/claude/ai-prompts.csv) lists **60 proposed commercial prompts**, 10 per country. **Status: NOT TESTED.** No ChatGPT, Gemini, Perplexity or AI Overview results were recorded in Phase 3, so the "tested results" section is empty and none have been made up.

Testing protocol for later:
- Logged out.
- Record platform, date and region.
- Run each prompt once.
- Record whether ReddyStack is mentioned, which competitors are mentioned and which sources are cited.

## 30. AI discoverability recommendations

**These raise eligibility; they don't guarantee AI recommendations.**

1. One consistent founder name and business description across the site, /llms.txt, Clutch, LinkedIn and Crunchbase.
2. The four packages with prices in plain HTML tables on each hub (already present). Keep the wording identical in the directory profiles.
3. Short, factual FAQ answers to buyer questions on hubs and service pages (cost, what's included, timeline, who it's for).
4. Real case studies with dated, verifiable facts.
5. Reviews on Clutch, and on Google Business Profile if eligible.
6. Listings on the directories AI tools cite most often for agencies (Clutch, DesignRush, GoodFirms, TechBehemoths).
7. Keep robots.txt allowing the retrieval crawlers. **No change needed.**
8. Use Organization and Person structured data consistent with the visible page. This isn't a ranking guarantee.
9. Add a "pricing at a glance" answer near the top of each hub.
10. Re-measure AI Visibility monthly and run the prompt set quarterly.

## 31. Advertising intelligence

From [competitor-advertising.csv](research/phase-3/claude/competitor-advertising.csv) (SEMRUSH ESTIMATE):
- **US "local seo services":** BrightLocal ads ("from $499/mo", "Local SEO Specialists – $1,299/mo"), plus a TikTok ad.
- **US:** ads also appear for "facebook ads management" and "small business website design" (intellectualninjas).
- **Canada "local seo services":** BrightLocal, luminosagency.
- **Singapore** is the most active market. Seven advertisers were seen across three queries.
- **No ads section was shown** for the sampled UK, UAE and India queries, or for US "seo pricing".
- **All four leaders checked in Domain Overview show paid traffic of 0:** verzdesign, mediaone, digitalgravity, websites.ca.

**Implication:** organic and directory work matters more than paid search in most of these markets. A small paid test makes most sense in India (very low CPC) or Singapore (proven advertiser activity), and only after enquiry tracking works.

## 32. Commercial content opportunities

All 15 are in [content-opportunities.csv](research/phase-3/claude/content-opportunities.csv).

| Opportunity | Markets | Tier |
|---|---|---|
| India cost guide upgrade | IN | P0 |
| SEO packages explained | US, UK, CA | P0 |
| Local SEO monthly deliverables | US, UK, CA, AE, SG | P0 |
| Web design packages comparison on hubs | UK, US | P0 |
| Facebook ads management fees | UK, CA, US | P0 |
| One global website cost guide with market sections | US, UK, CA, AE, SG | P1 |
| Landing page cost and examples | US, UK, IN | P1 |
| Contractor industry page refresh | US, UK, CA | P1 |
| Pricing study from 57 competitors (linkable asset) | All | P1 |
| Founder profile page | All | P1 |
| Singapore PSG FAQ | SG | P2 |
| Dubai cost FAQ | AE | P2 |
| Pre-enquiry checklist | All | P2 |
| Google review guide refresh | IN, US | P2 |
| Website maintenance | CA, US, SG | HOLD (founder decision) |

## 33. Existing URL improvements

**25 page improvements**, all PROPOSED. Pages marked † are under the "do not resubmit" rule: content edits are allowed, but no manual URL or sitemap resubmission.

1. **/how-much-does-a-website-cost-in-india:**
   - A title that answers the cost question with a range.
   - A meta description with the ₹ range.
   - A price table matching /in.
   - FAQ.
   - A link to /calculator.
2. /in: add a "website cost in India" summary and link to the guide.
3. /us: add "SEO packages" / "small business SEO" and "website packages" wording (absent live); what $199/month SEO includes.
4. /uk: keep "Web Design Packages" (already in the title); add "SEO packages" and "local SEO consultant" wording; Meta ads fee explainer.
5. /ca: add "facebook ad management" wording beside "Meta ads management"; local SEO plan in C$ (already has "website packages" and "small business seo").
6. /ae: add "SEO services Dubai" / "seo packages" wording with AED prices; no office claims.
7. /sg: price FAQ (website design Singapore price); PSG statement.
8. /seo-services†: monthly deliverables, reporting sample, timelines; Hyderabad wording for India.
9. /service/seo-local-seo: Google Business Profile, citations, reviews process; "google maps seo services" wording.
10. /service/meta-ads: management fee vs ad spend, minimum spend, creative cadence.
11. /landing-page-development-for-lead-generation†: real examples and a per-market price.
12. /pricing†: links into each hub's package table (already done); add "what's included" per package.
13. /website-development: package comparison (landing page vs business website).
14. /affordable-website-development: "affordable website development company" wording; proof.
15. /website-development-under-10000: keep it a narrow budget-decision page; link to the cost guide.
16. /industries/contractors: contractor websites + local SEO; no city variants.
17. /portfolio/kalyamram and /portfolio/reelsxpress: commercial case-study structure.
18. /about/rahul-reddy-adelli: one confirmed name; credentials; projects.
19. /contact: country and package preselect (already present); response-time promise.
20. /calculator: link from cost guides and hubs.
21. /faq: buyer questions (cost, timeline, what's included, ownership).
22. Homepage: clear four-package summary with links to the hubs.
23. /process: link from hubs as proof of method.
24. Reviews blog post: refresh it ("request review google", position 34).
25. /llms.txt: same founder name and package list as the site.

## 34. Proposed new pages

Kept deliberately small (no city or country doorway pages):
1. **One global "How much does a website cost" guide** with market sections. Needs founder approval for the new URL.
2. **The pricing study article** (linkable asset).
3. **A website maintenance page**, only if maintenance becomes a quoted offer. **HOLD.**

**Not recommended:**
- `/{cc}/{service}` pages: they 404 live and should stay off.
- City pages.
- Dental or clinic pages: that offer is retired.
- "AI SEO" pages.

## 35. Conversion improvements

1. Verify the existing enquiry attribution (recent commits report multi-service attribution and hub-to-enquiry linkage). Then add a monthly per-hub lead report. Build only what is missing.
2. A response-time promise next to the CTA.
3. A "what happens after you enquire" three-step block.
4. Reviews or testimonials near the CTA once real ones exist. **Never invent them.**
5. One short case study per service.
6. A package comparison table on each hub.
7. A free website or local SEO check as a secondary CTA, used only if the founder can deliver it.
8. WhatsApp contact for India and the UAE, if the founder wants it.
9. A currency-specific price summary in the hub hero.
10. A monthly lead report per hub from the enquiry data.

## 36. Customer acquisition strategy

**10 activities, fastest first:**

1. Fix the India cost guide snippet. It already has impressions.
2. Ask existing clients for reviews (Clutch, plus Google Business Profile if eligible).
3. Correct Clutch, then claim DesignRush, Crunchbase, TechBehemoths and a LinkedIn company page.
4. Add "packages" wording on the US, UK and Canada hubs.
5. Strengthen the Meta ads page. Fees are rarely published, so this is a real differentiator.
6. Sulekha free listing in India. No paid leads without a decision.
7. Founder LinkedIn posts that share the pricing study.
8. A small paid test (India Meta or Singapore search) once tracking works.
9. Quarterly AI prompt checks.
10. Referral ask in every project handoff.

## 37. International market prioritization

1. **India.** Home market: existing impressions, cheapest to convert. Focus on conversion and the cost guide.
2. **UK.** Lowest KD for package and Meta terms; strong price advantage.
3. **US.** Largest demand. Win the "packages" long tail, not the head terms.
4. **Canada.** Similar to the UK, smaller volume.
5. **UAE.** Price advantage is largest, but homepages dominate the SERPs and proof is needed.
6. **Singapore.** Small market, active advertisers, strong review-rich competitors.

(EDITORIAL ASSESSMENT)

## 38. Prioritized action list

All 24 actions are in [prioritized-actions.csv](research/phase-3/claude/prioritized-actions.csv), each with evidence, impact, effort, owner and founder decision.

**P0:**
- A01 India cost guide
- A02 Hub package wording
- A03 SEO pages
- A04 Meta ads page
- A05 Founder name
- A09 Client reviews
- A12 Clutch corrections
- A19 Enquiry tracking

## 39. 30-day roadmap

- A01–A05 (page work, one release)
- A19 tracking
- A09 review asks
- A12 Clutch corrections
- A13 GoodFirms check
- Codex review of the keyword mapping (A06)

## 40. 60-day roadmap

- A06 keyword mapping applied to hubs and service pages
- A08 two case studies
- A14 free directory listings
- A16 Google Business Profile decision
- A20 post-enquiry block
- A10 global cost guide (if approved)

## 41. 90-day roadmap

- A11 pricing study and its distribution
- A17 entity consistency audit
- A18 first AI prompt run
- A21 small paid test (if approved)
- Re-run of the Semrush baseline and the GSC comparison

## 42. KPI and revenue measurement

| KPI | Baseline | Source | Target is… |
|---|---|---|---|
| Clicks to pages other than the homepage | 5 in 3 months (homepage clicks, 11, are assumed mostly brand) | GSC | Direction only (no forecast) |
| Cost-guide CTR | 0% on 188 impressions | GSC | >0, then rising |
| Ranking keywords (Semrush) | 6 | Semrush | Rising per market |
| Enquiries by country/package | Not reviewed in Phase 3 | GA4 + D1 | Measured monthly |
| Reviews | 0 | Clutch / Google Business Profile | First 3–5 real reviews |
| AI mentions | 0 | Semrush AI Visibility | Any |
| Directory listings confirmed correct | 0 confirmed; Clutch and Instagram exist with issues; GoodFirms unverified | Citation audit | All key ones |

Revenue cannot be forecast from this data. Track enquiries → quotes → paid projects per country in D1.

## 43. Founder approvals needed

1. Founder name order ("Rahul Reddy" or "Rahul Reddy Adelli") for the site, llms.txt and profiles.
2. Client names and any outcome numbers for case studies.
3. Corrections to the Clutch and GoodFirms profiles (owner logs in).
4. Google Business Profile eligibility (a real address, or a service area with the address hidden).
5. New URL for a global website cost guide.
6. Publishing competitor price ranges (pricing study).
7. Is website maintenance an offer? (197 new keywords are held for this, e.g. CA "website maintenance services" 1.3K/KD 19.)
8. Keep the clinic and dental terms retired? (49 keywords held, e.g. CA "dental seo agency" 480/KD 10.)
9. Minimum ad spend to state for Meta ads management.
10. Response-time promise.
11. Any paid test budget.
12. Free directory submissions (DesignRush, Crunchbase, TechBehemoths, LinkedIn).

## 44. Future implementation phases

See [CLAUDE-PHASE-3-IMPLEMENTATION-PLAN.md](CLAUDE-PHASE-3-IMPLEMENTATION-PLAN.md), Phases 3A–3G.

## 45. Research gaps

- **No manual AI prompt tests.** All 60 prompts are proposed only.
- **AI Visibility prompt and topic data is locked** (toolkit upsell).
- **Keyword Gap tool not used directly**; the Organic Rankings substitute was used instead.
- **The one US ranking keyword for reddystack was not read.**
- **Directory checks were partly blocked (403).** GoodFirms is unverified.
- **US/UK/CA competitor file:** 19 thin rows.
- **SERPs:** 2 of 58 queries had no SERP data; several low-volume queries had none.
- **Dedupe is exact-phrase.** Near-variants may overlap with the existing ledger.
- **The geography filter has false positives**, generic words held as places. HOLD rows need a skim.
- **Enquiry and conversion data** (D1/GA4) was not reviewed. It was out of scope and needs production data access.
- **Outreach templates not drafted.** Deferred to Phase 3E.

## 46. Sources and evidence references

**Semrush (via NoxTools, 13 Dec 2026 data):**
- Domain Overview, Organic Rankings, Organic Competitors and Backlinks for reddystack.com.
- Keyword Magic per database (us, uk, ca, in, ae, sg).
- Keyword Overview SERP + Ad Copies (58 queries).
- Bulk Backlink Analysis (57 domains).
- Backlink Gap (3 groups).
- AI Visibility Overview (10 domains).

Raw captures: [research/phase-3/claude/raw/](research/phase-3/claude/raw/).

**Other sources:**
- **Google Search Console** (read-only), sc-domain reddystack.com, 3 months from 12 Sep 2026: [gsc-observations.md](research/phase-3/claude/gsc-observations.md).
- **Live site, 14 Dec 2026:** hub prices, robots.txt, /llms.txt, 8 country service URLs (404 + noindex).
- **Competitor websites:** URLs per row in the competitor CSVs.
- **Directories:** URLs per row in business-citations.csv and directory-prospects-web.csv.
- **Crawler documentation:**
  - OpenAI bots: https://developers.openai.com/api/docs/bots
  - Anthropic crawler: https://support.claude.com/en/articles/8896518
  - Perplexity bots: https://docs.perplexity.ai/guides/bots
  - Google crawlers: https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers
- **Existing ledger (HISTORICAL PROJECT DATA):** docs/STUDIO-KEYWORDS-2026-12-13.md.
- **Processing scripts:** [scripts/](research/phase-3/claude/scripts/). Run them from `docs/research/phase-3/claude`:
  1. `python scripts/build_tables.py raw/existing-ledger-phrases.txt`
  2. `python scripts/build_editorial.py`
  3. `python scripts/build_actions.py`
  4. `python scripts/top50.py`

  Together they regenerate every CSV from the raw files.
