# Studio keyword adoption plan

**13 December 2026 · internal · built from `docs/STUDIO-KEYWORDS-2026-12-13.md` (site revision `fdb2789`)**

## How to read this
- The dated research is the source of truth for search evidence. This file maps its screened terms (A and B) to existing pages. It does not edit the research, add pages or change prices.
- A **cluster** is one buyer question in one market and service, owned by one existing URL. Each A or B record is in exactly one cluster or is held with a reason.
- Measured keywords are shown as `phrase [intent | monthly volume | KD | CPC USD | source | screen]`, copied from the ledger. A dash means the ledger has no value. Volume and KD are country estimates, not city or lead data. Rows with screen Check, Later or a dash appear only where a cluster needs context.
- **Proposed variants** carry no volume. `R:` is one of the 72 proposed phrases in the research briefs. `D:` is wording drafted here. Neither is evidence of demand.
- **Implemented** is filled by the main thread after the pages are edited. A copy or structure change is not a ranking or a lead, and nothing here predicts either.
- Prices in the plan come from the research snapshot. Read the live price source when editing; do not copy figures from here into code.
- The studio is one founder in Hyderabad delivering remotely. No city pages and no local office claims. A high screen grade alone does not justify a page.

## Count reconciliation

| Check | Published | Parsed from ledger | Result |
|---|---:|---:|---|
| Country + phrase rows | 2,987 | 2,987 | matches |
| Distinct phrases | 1,847 | 1,847 | matches |
| India rows / A / B | 893 / 25 / 21 | 893 / 25 / 21 | matches |
| United States rows / A / B | 241 / 18 / 13 | 241 / 18 / 13 | matches |
| United Kingdom rows / A / B | 246 / 26 / 13 | 246 / 26 / 13 | matches |
| United Arab Emirates rows / A / B | 662 / 8 / 4 | 662 / 8 / 4 | matches |
| Canada rows / A / B | 242 / 17 / 10 | 242 / 17 / 10 | matches |
| Singapore rows / A / B | 703 / 8 / 6 | 703 / 8 / 6 | matches |
| Screen A / B | 102 / 67 | 102 / 67 | matches |

Rest of the ledger by screen: Check 1129 (absent metric, zero volume or unconfirmed intent), Later 102 (harder or lower volume buyer terms), dash 1587 (outside the numerical screen). These are not mapped individually and are not a publishing queue. Review routes on the 169 A and B rows: Provider 152, Compare 9, Hire 8. None carries a Geo, Proximity, Scope, Hold or Exclude route, so every hold below is a manual decision made here under the research filter rules, not an inherited flag.

| Market | Rows | A | B | Check | Later | Dash |
|---|---:|---:|---:|---:|---:|---:|
| India | 893 | 25 | 21 | 343 | 27 | 477 |
| United States | 241 | 18 | 13 | 84 | 27 | 99 |
| United Kingdom | 246 | 26 | 13 | 95 | 11 | 101 |
| United Arab Emirates | 662 | 8 | 4 | 250 | 9 | 391 |
| Canada | 242 | 17 | 10 | 99 | 18 | 98 |
| Singapore | 703 | 8 | 6 | 258 | 10 | 421 |

## Adoption totals

| Market | A+B | Mapped to clusters | Held | A mapped / held | B mapped / held | Clusters |
|---|---:|---:|---:|---|---|---:|
| India | 46 | 21 | 25 | 8 / 17 | 13 / 8 | 8 |
| United States | 31 | 12 | 19 | 4 / 14 | 8 / 5 | 5 |
| United Kingdom | 39 | 19 | 20 | 10 / 16 | 9 / 4 | 4 |
| United Arab Emirates | 12 | 12 | 0 | 8 / 0 | 4 / 0 | 3 |
| Canada | 27 | 14 | 13 | 9 / 8 | 5 / 5 | 3 |
| Singapore | 14 | 12 | 2 | 7 / 1 | 5 / 1 | 3 |
| **Total** | **169** | **90** | **79** | **46 / 56** | **44 / 23** | **26** |

- 26 clusters. 2 (IN-LP-1, IN-ADS-1) hold no A or B record; they exist because a decided edit needs a measured anchor from the ledger.
- Holds by reason: CITY 74, SECTOR 3, SCOPE 2. 169 = 90 mapped + 79 held.
- Owning URLs: 13 distinct (/in, /service/seo-local-seo, /blog/seo-local-seo/local-seo-cost-india, /website-and-seo-services-hyderabad, /website-development, /blog/website-development/landing-page-cost-india, /blog/meta-ads/facebook-ads-cost-india, /us, /industries/contractors, /uk, /ae, /ca, /sg). Counting supporting URLs, 20 distinct URLs are referenced.
- Expected edits: the six hubs, /service/seo-local-seo, /website-development, /website-and-seo-services-hyderabad, /industries/contractors and the two India cost articles (local SEO, landing page). /how-much-does-a-website-cost-in-india is deliberately not edited.

## Clusters by market

### India

| ID | Service · buying intent | Owning URL | Supporting URLs | Buyer question | CTA | Implemented |
|---|---|---|---|---|---|---|
| IN-SEO-1 | SEO · Compare packages | /in | /seo-services, /pricing, /service/seo-local-seo | What does monthly SEO cost in India and what is included each month? | Request an SEO quote | Done: /in "What ₹9,999 a month covers" panel (D1 prices), SEO vs website vs landing comparison, link to local SEO cost guide |
| IN-SEO-2 | Local SEO · Hire a provider | /service/seo-local-seo | /in, /seo-services, /blog/seo-local-seo/local-seo-cost-india | Can someone run my Google Maps profile and local enquiries for one location? | Request my local SEO plan | Done: /service/seo-local-seo states D1 price and links to owning pages |
| IN-SEO-3 | Local SEO · Price check | /blog/seo-local-seo/local-seo-cost-india | /in, /service/seo-local-seo, /pricing | What does the monthly price buy, and which fees are outside scope? | Request my local SEO plan | Done: guide shows {price:seo} scope, exclusions, CTA "Request my local SEO plan" (seo) |
| IN-HYD-SEO | Local SEO · Hire a provider (Hyderabad) | /website-and-seo-services-hyderabad | /in, /service/seo-local-seo | Who can run local SEO for my Hyderabad business, and where are they based? | Request my local SEO plan | Done: Hyderabad page title/H1 "Local SEO and Web Design", local SEO FAQ, links |
| IN-HYD-WEB | Business website · Hire a provider (Hyderabad) | /website-and-seo-services-hyderabad | /website-development, /pricing | Can a Hyderabad studio build my five-page business website at a fixed price? | Get a website quote | Done: Hyderabad page links to /website-development and /pricing |
| IN-WEB-1 | Business website · Compare scope | /website-development | /in, /website-development-under-10000, /how-much-does-a-website-cost-in-india (link only) | Which small business website scope fits my budget in India? | Get a website quote | Done: /website-development new title, price-led opening, cost and domain/hosting FAQs |
| IN-LP-1 | Landing page · Price check (context, no A/B row) | /blog/website-development/landing-page-cost-india | /landing-page-development-for-lead-generation, /pricing | What does a landing page cost in rupees and what do I get? | Get a landing page quote | Done: guide shows {price:landing-page-basic} beside labelled one-page example, CTA "Get a landing page quote" |
| IN-ADS-1 | Meta ads · Price check (context, no A/B row) | /blog/meta-ads/facebook-ads-cost-india | /service/meta-ads | Is the agency fee separate from my ad budget? | Get a Meta ads quote | Done: guide section splits management fee from ad spend paid to Meta, Meta ads CTA |

| ID | Primary measured phrase | Secondary measured phrases | Proposed variants (unmeasured) |
|---|---|---|---|
| IN-SEO-1 | seo packages india [IC \| 880 \| KD 24 \| $0.62 \| M13.7, B4 \| B] | affordable seo packages in india [IC \| 110 \| KD 12 \| $0.00 \| M13.7 \| A]<br>affordable seo packages india [IC \| 110 \| KD 13 \| $0.00 \| M13.7 \| A]<br>seo package services [IC \| 110 \| KD 10 \| $0.39 \| M13.7 \| A]<br>affordable seo services [IC \| 480 \| KD 20 \| $— \| M4 \| A]<br>affordable seo services for small business [IC \| 320 \| KD 13 \| $— \| M4 \| A]<br>best seo services in india [C \| 480 \| KD 25 \| $— \| M4 \| B] | R: local SEO price for one business location India<br>D: monthly SEO package for a small business in India |
| IN-SEO-2 | local seo services india [C \| 590 \| KD 21 \| $0.35 \| B13, M4, M13.0 \| B] | local seo services [C \| 1,900 \| KD 24 \| $0.80 \| B13, B4, M4, M13.0 \| B]<br>local seo services in india [C \| 140 \| KD 23 \| $0.35 \| M13.0 \| B]<br>local seo services for small business [C \| 260 \| KD 24 \| $0.67 \| B13, M13.0 \| B] | D: local SEO for one business location, delivered remotely |
| IN-SEO-3 | seo price in india [C \| 1,000 \| KD 15 \| $0.47 \| B4 \| A] | seo package prices [T \| 170 \| KD 22 \| $0.55 \| M13.7 \| B] | D: what monthly local SEO costs in India |
| IN-HYD-SEO | local seo services in hyderabad [C \| 1,300 \| KD 22 \| $0.00 \| M13.0, M4 \| B] | seo services in hyderabad [C \| 1,300 \| KD 23 \| $0.54 \| B4, M4 \| B]<br>seo company in hyderabad [C \| 880 \| KD 22 \| $0.50 \| B4 \| B]<br>seo expert in hyderabad [C \| 480 \| KD 22 \| $0.55 \| B4 \| B]<br>best seo services in hyderabad [C \| 720 \| KD 12 \| $0.59 \| M4 \| A] | R: monthly Google Maps SEO package Hyderabad<br>R: hire Google Business Profile consultant Hyderabad |
| IN-HYD-WEB | website development company in hyderabad [C \| 1,000 \| KD 29 \| $0.61 \| B4 \| B] | web designing services in hyderabad [C \| 260 \| KD 28 \| $0.48 \| M13.1 \| B] | R: website developer Hyderabad with WhatsApp enquiry form |
| IN-WEB-1 | web design services for small business [C \| 110 \| KD 17 \| $0.61 \| M13.1 \| A] | — | R: five page website quotation for small business India |
| IN-LP-1 | landing page design services [I \| 480 \| KD 33 \| $0.39 \| B13, M13.2 \| Check] | landing page design price [— \| 20 \| KD — \| $0.00 \| B4 \| Check]<br>landing page design company [— \| 30 \| KD — \| $0.31 \| M13.2 \| Check] | R: single page website with WhatsApp enquiry price<br>R: landing page for Google Ads cost India |
| IN-ADS-1 | facebook ads management services [— \| 110 \| KD — \| $2.89 \| B13 \| Check] | facebook ads agency india [— \| 140 \| KD — \| $0.49 \| B13 \| Check]<br>facebook ad management services [C \| 110 \| KD 42 \| $2.89 \| M13.6 \| Later] | R: Meta ads agency monthly fee excluding ad spend India |

Planned implementation
- **IN-SEO-1** (/in): One monthly scope comparison on /in: what the current monthly SEO price covers and what is outside scope (price read from the price source, not retyped). Optional title test "Website Design Prices and Monthly SEO Packages in India" only if the page still sells all four services. No "best" claim. Link to /service/seo-local-seo and the local SEO cost article.
- **IN-SEO-2** (/service/seo-local-seo): Service page title, description and opening answer aligned to one-location local SEO delivered remotely from Hyderabad. No rankings promise, no city list.
- **IN-SEO-3** (/blog/seo-local-seo/local-seo-cost-india): Cost article: show the current monthly SEO price (from source) with what it buys each month and what is outside scope, then the enquiry with SEO preselected. The reviewed HTML had no rupee figure.
- **IN-HYD-SEO** (/website-and-seo-services-hyderabad): Confirm the page states the real Hyderabad base and a local SEO scope; link to the /in package comparison. Do not use "best", "expert" or "company" as claims (one founder studio).
- **IN-HYD-WEB** (/website-and-seo-services-hyderabad): Opening answer and heading name Hyderabad website work and the fixed scope; write "studio", not "company". No new page.
- **IN-WEB-1** (/website-development): Title, description and opening answer aligned to the fixed five-page scope. /how-much-does-a-website-cost-in-india stays stable (not edited).
- **IN-LP-1** (/blog/website-development/landing-page-cost-india): Cost article: show the current landing page price (from source) beside a labelled one-page example; explain one page vs a five-page website; enquiry with landing page preselected.
- **IN-ADS-1** (/blog/meta-ads/facebook-ads-cost-india): Verify only: fee vs separate media spend wording is consistent. No edit assigned unless inconsistent.

Held: 25 of 46 A+B records

| Reason | Phrases `[vol, screen]` | Why held |
|---|---|---|
| CITY | seo company in chennai [2,900, A]; seo services in noida [720, A]; local seo services noida [260, A]; local seo services in mumbai [170, A]; local seo services in noida [110, A]; website design company in bhubaneswar [880, A]; website designer in chandigarh [880, A]; website designing company in chandigarh [880, A]; website design company in vadodara [720, A]; website designer in jaipur [720, A]; website designer in gurgaon [590, A]; web design services in bangalore [480, A]; website design company in ahmedabad [390, A]; website design company in nagpur [390, A]; website development company in coimbatore [390, A]; web designing services in mumbai [210, A]; website designers in vizag [110, A]; professional seo services in mumbai [2,400, B]; seo services in ahmedabad [1,000, B]; local seo services in delhi [480, B]; seo packages in kolkata [210, B]; local seo services in kolkata [140, B]; website development company in mumbai [1,600, B]; website designing company in gurgaon [720, B]; website designing company in lucknow [590, B] | city or region: one founder in Hyderabad serving remotely, no local presence or proof there; not used in copy |

### United States

| ID | Service · buying intent | Owning URL | Supporting URLs | Buyer question | CTA | Implemented |
|---|---|---|---|---|---|---|
| US-ADS-1 | Meta ads · Price check | /us | /service/meta-ads, /pricing | Is the monthly management fee separate from what I spend on ads? | Get a Facebook ads quote | Done: /us panel "What $249 a month pays for, and what you pay Meta", labelled $750 example, $999 total, CTA meta-ads; FAQ on ad spend |
| US-LP-1 | Landing page · Hire a provider | /us | /landing-page-development-for-lead-generation | Can I hire someone to build one page for my ad campaign? | Get a landing page quote | Unchanged: existing landing package card and BillBuilder CTA (held to isolate the ads test) |
| US-WEB-1 | Business website · Compare scope | /us | /website-development, /service/seo-websites, /industries/contractors | What does a fixed-price small business website include, and when does it become a custom quote? | Get a website quote | Unchanged on /us (held); /industries/contractors gained a labelled example |
| US-SEO-1 | Local SEO · Hire a provider | /us | /service/seo-local-seo, /seo-services | What does monthly local SEO include for one service area? | Request an SEO quote | Unchanged on /us (held); SEO package card stays |
| US-SEO-2 | Local SEO · Hire a provider (trade) | /industries/contractors | /us, /service/seo-local-seo | Can a trade business get local SEO for its service area? | Request an SEO quote | Done: /industries/contractors labelled illustrative example (service agent) |

| ID | Primary measured phrase | Secondary measured phrases | Proposed variants (unmeasured) |
|---|---|---|---|
| US-ADS-1 | facebook ads management pricing [T \| 110 \| KD 11 \| $0.00 \| B13, B4 \| A] | hire facebook ads expert [C \| 140 \| KD 22 \| $0.00 \| B13 \| B]<br>facebook ads management cost [IC \| 40 \| KD 44 \| $0.00 \| B13, B4 \| Later] | R: flat fee Facebook ads management for small business<br>R: Meta ads management under $300 per month |
| US-LP-1 | hire landing page designer [IC \| 70 \| KD 17 \| $0.00 \| B13 \| A] | — | R: hire a landing page designer for paid traffic |
| US-WEB-1 | affordable web design [C \| 2,900 \| KD 14 \| $9.97 \| B4 \| A] | affordable web design for small business [C \| 1,300 \| KD 22 \| $13.23 \| B13 \| B]<br>affordable website design [C \| 2,400 \| KD 25 \| $11.49 \| B4 \| B]<br>small business web design services [C \| 1,000 \| KD 25 \| $11.53 \| B13 \| B]<br>cheap website design for small business [C \| 140 \| KD 29 \| $17.67 \| B4 \| B] | R: small business website design package five pages<br>R: fixed price contractor website with quote form |
| US-SEO-1 | local seo services [C \| 27,100 \| KD 27 \| $12.74 \| B13, B4, M13.0 \| B] | best local seo service [C \| 720 \| KD 19 \| $0.00 \| M13.0 \| A]<br>affordable local seo services [C \| 2,400 \| KD 27 \| $0.00 \| B13, M13.0 \| B] | R: local SEO packages for service area businesses |
| US-SEO-2 | hvac local seo services [C \| 260 \| KD 22 \| $27.45 \| M13.0 \| B] | seo for contractors [IC \| 2,900 \| KD 21 \| $11.38 \| B4 \| —] | R: contractor SEO monthly pricing |

Planned implementation
- **US-ADS-1** (/us): Fee vs media spend block on /us. Fee read from MarketConfig; labelled illustrative total with an explicitly hypothetical spend (research example: $249 fee + $750 paid to Meta = $999 before taxes). State what the fee covers (setup, ad images, weekly improvements and reporting). Link to the Meta ads enquiry. Account-ownership wording only after terms are confirmed.
- **US-LP-1** (/us): Keep the landing page as the optional one-page offer on /us with one clear line and enquiry link. No expansion.
- **US-WEB-1** (/us): Wording only: five-page scope and custom-quote boundary in plain "fixed price" terms. "Cheap" is not used in copy.
- **US-SEO-1** (/us): Wording only on the SEO tile (profile work, on-page fixes, reporting). The head term is broad (27,100), so it is not a first-edit target. No "best" claim.
- **US-SEO-2** (/industries/contractors): Labelled contractor enquiry example (click to scheduled estimate), no invented outcome. Confirm the page fits the US market first.

Held: 19 of 31 A+B records

| Reason | Phrases `[vol, screen]` | Why held |
|---|---|---|
| CITY | local seo services tampa [480, A]; local seo services houston [390, A]; local seo services new york [390, A]; local seo services phoenix [390, A]; local seo services clearwater florida [320, A]; local seo services san francisco [320, A]; charlotte local seo services [260, A]; denver local seo marketing services [260, A]; local seo services austin [260, A]; local seo services philadelphia [260, A]; local seo services san diego [260, A]; local seo service ct [210, A]; local seo service long island [210, A]; houston local seo services [260, B]; local seo services seattle [260, B]; los angeles local seo services [260, B]; seo company philadelphia philly seo consultants local seo services [260, B]; local seo service houston [210, B] | city or region: one founder in Hyderabad serving remotely, no local presence or proof there; not used in copy |
| SECTOR | moving company local seo services [320, A] | a sector (moving) with no Studio proof or offer |

### United Kingdom

| ID | Service · buying intent | Owning URL | Supporting URLs | Buyer question | CTA | Implemented |
|---|---|---|---|---|---|---|
| UK-WEB-1 | Business website · Compare scope | /uk | /website-development, /service/seo-websites, /industries/contractors | What does a fixed five-page website include and what happens after launch? | Get my five-page quote | Done: /uk panel "What £359 buys a UK trade business": five-page electrician example, inputs, handover, custom boundary; FAQ on monthly costs |
| UK-WEB-2 | Business website · Hire a provider (trade) | /industries/contractors | /uk | Can an electrician or other tradesperson get a simple website that brings enquiries? | Get my five-page quote | Done: /uk panel links to /industries/contractors ("Websites for trades and contractors") |
| UK-SEO-1 | Local SEO · Hire a provider | /uk | /service/seo-local-seo, /seo-services | What does monthly local SEO add after the website launches? | Request my SEO plan | Done: /uk panel "After launch" names optional £159 SEO |
| UK-SEO-2 | Local SEO · Hire a provider (trade) | /industries/contractors | /uk, /service/seo-local-seo | Can a plumber or other trade get local SEO for its service area? | Request my SEO plan | Unchanged beyond the contractors example |

| ID | Primary measured phrase | Secondary measured phrases | Proposed variants (unmeasured) |
|---|---|---|---|
| UK-WEB-1 | small business web design services [C \| 110 \| KD 4 \| $3.20 \| B13 \| A] | web design company uk [C \| 1,300 \| KD 10 \| $7.64 \| B13 \| A]<br>web design services [C \| 3,600 \| KD 25 \| $9.29 \| B13 \| B]<br>web design company [C \| 6,600 \| KD 25 \| $10.52 \| B13, B4 \| B] | R: five page website design cost for sole traders<br>D: one-off website for a small UK business |
| UK-WEB-2 | electrician website design [C \| 320 \| KD 18 \| $4.18 \| B4 \| A] | — | R: electrician website quote UK<br>R: fixed price web design for tradesmen UK |
| UK-SEO-1 | local seo services [C \| 5,400 \| KD 16 \| $8.84 \| B13, B4, M13.0 \| A] | local seo services in uk [C \| 1,300 \| KD 9 \| $7.95 \| M13.0 \| A]<br>local seo marketing services [C \| 480 \| KD 16 \| $0.00 \| M13.0 \| A]<br>local business seo service [IC \| 140 \| KD 12 \| $0.00 \| M13.0 \| A]<br>seo services for local businesses [T \| 110 \| KD 27 \| $0.00 \| M13.0 \| B]<br>local seo services for small businesses [T \| 170 \| KD 29 \| $12.95 \| M13.0 \| B]<br>local seo service [C \| 1,600 \| KD 29 \| $8.77 \| M13.0 \| B]<br>local seo agency [C \| 3,600 \| KD 27 \| $16.65 \| B13 \| B]<br>local seo service company [C \| 140 \| KD 16 \| $0.00 \| M13.0 \| A]<br>local seo services for businesses [C \| 210 \| KD 25 \| $0.00 \| M13.0 \| B]<br>local organic seo services [C \| 110 \| KD 22 \| $0.00 \| M13.0 \| B]<br>seo services for local business [IC \| 260 \| KD 29 \| $0.00 \| M13.0 \| B]<br>best local seo services [C \| 260 \| KD 10 \| $0.00 \| M13.0 \| A] | R: local SEO monthly packages for UK trades<br>D: monthly local SEO for a small UK firm |
| UK-SEO-2 | plumbing contractor local seo services [C \| 260 \| KD 8 \| $5.92 \| M13.0 \| A] | — | D: local SEO for trades in the UK |

Planned implementation
- **UK-WEB-1** (/uk): One-off scope, page limit, inputs needed, handover, and what pushes a build to a custom quote. Labelled trade enquiry example. UK spelling (enquiries, one-off, optimisation). Price from MarketConfig. Write "studio", not "company".
- **UK-WEB-2** (/industries/contractors): Clearly labelled trade enquiry example (hypothetical), linked from /uk.
- **UK-SEO-1** (/uk): Separate launch SEO inside the one-off website from the separate monthly SEO plan. UK spelling; no "agency" or "best" claims. Use two or three of the variants naturally, not all twelve.
- **UK-SEO-2** (/industries/contractors): Mention only inside the labelled contractor example. No city copy.

Held: 20 of 39 A+B records

| Reason | Phrases `[vol, screen]` | Why held |
|---|---|---|
| CITY | facebook ads agency london [210, A]; local seo services london [1,300, A]; local seo services manchester [1,300, A]; local seo services for oxford businesses [210, A]; local seo services nottingham [210, A]; local seo services oxford [210, A]; local seo services southampton [170, A]; local seo services wirral [170, A]; local seo services in derbyshire [140, A]; local seo services newcastle [140, A]; local seo service london [110, A]; local seo services bristol [110, A]; local seo services cumbria [110, A]; local seo services liverpool [110, A]; local seo services leicester [90, A]; local seo services in london [260, B]; local seo services in manchester [260, B]; local seo service manchester [110, B]; london local seo services [110, B] | city or region: one founder in Hyderabad serving remotely, no local presence or proof there; not used in copy |
| SECTOR | local seo services for law firms [390, A] | a sector (law firms) with no Studio proof or offer |

### United Arab Emirates

| ID | Service · buying intent | Owning URL | Supporting URLs | Buyer question | CTA | Implemented |
|---|---|---|---|---|---|---|
| AE-SEO-1 | Local SEO · Hire a provider | /ae | /service/seo-local-seo, /seo-services | Can a remote studio run local SEO for my Dubai business profile and service area? | Request an AED quote | Done: /ae panel remote delivery from Hyderabad, AED 729 scope, access and ownership, Dubai service-area example |
| AE-WEB-1 | Business website · Hire a provider | /ae | /website-development | Can I get a fixed-price five-page website for my Abu Dhabi business, delivered remotely? | Request an AED quote | Done: /ae panel point "A website for an Abu Dhabi business" AED 1,649 |
| AE-WEB-2 | Business website · Hire a provider | /ae | /website-development | Is there an independent web designer I can hire for a Dubai business website? | Request an AED quote | Done: same /ae panel answers the Dubai website need (one buying need, no separate copy) |

| ID | Primary measured phrase | Secondary measured phrases | Proposed variants (unmeasured) |
|---|---|---|---|
| AE-SEO-1 | local seo services dubai [C \| 170 \| KD 10 \| $13.39 \| B13, M13.0 \| A] | small business seo services [C \| 90 \| KD 9 \| $0.00 \| B13 \| A]<br>seo services abu dhabi [C \| 4,400 \| KD 19 \| $10.54 \| B4 \| A] | R: local SEO price for a single branch UAE<br>R: Abu Dhabi local SEO monthly retainer |
| AE-WEB-1 | web design services abu dhabi [C \| 320 \| KD 14 \| $0.00 \| M13.1 \| A] | website design abu dhabi [C \| 590 \| KD 10 \| $5.51 \| B4 \| A]<br>web design company abu dhabi [C \| 320 \| KD 16 \| $3.21 \| B4 \| A] | R: small business website design price Abu Dhabi<br>R: fixed cost five page website UAE |
| AE-WEB-2 | web design services in dubai [C \| 210 \| KD 27 \| $7.56 \| M13.1 \| B] | website design dubai [C \| 3,600 \| KD 27 \| $7.83 \| B4 \| B]<br>web developer dubai [C \| 320 \| KD 20 \| $4.98 \| B4 \| A]<br>freelance web designer dubai [C \| 140 \| KD 12 \| $3.73 \| B4 \| A]<br>freelance web developer dubai [C \| 50 \| KD 23 \| $4.21 \| B4 \| B]<br>web design & development services [C \| 30 \| KD 29 \| $5.59 \| M13.1 \| B] | R: business website Dubai WhatsApp enquiry AED |

Planned implementation
- **AE-SEO-1** (/ae): One Dubai service-area example on /ae with the AED monthly SEO scope (price from source). Ask for business profile link, emirate and services. State remote delivery from Hyderabad, profile access, who approves changes and who owns the account. No office claim. "seo services abu dhabi" (B4 only) is a service-area mention at most.
- **AE-WEB-1** (/ae): Abu Dhabi website example on /ae with the five-page AED scope and remote handover, on the same hub as Dubai SEO. Write "studio", not "company".
- **AE-WEB-2** (/ae): Same buying need as AE-WEB-1 (one page, one heading). "website design dubai" (3,600) is B4 only: check live results before extra effort. "web design & development services" is generic; keep the custom-scope caveat.

Held: 0 of 12 A+B records

None.

### Canada

| ID | Service · buying intent | Owning URL | Supporting URLs | Buyer question | CTA | Implemented |
|---|---|---|---|---|---|---|
| CA-SEO-1 | Local SEO · Hire a provider | /ca | /service/seo-local-seo, /seo-services | What happens in the first month of a small business SEO plan, and what is in the report? | Request my Canadian SEO plan | Done: /ca panel "Your first month of SEO at C$279 a month": four steps, sample report layout with no data |
| CA-ADS-1 | Meta ads · Hire a provider | /ca | /service/meta-ads | Is the monthly ads fee separate from my ad budget, in CAD? | Get a Meta ads quote | Unchanged (held; Canada leads with SEO) |
| CA-WEB-1 | Business website · Compare scope | /ca | /website-development | What does a fixed five-page website cost in CAD? | Get a website quote | Unchanged: existing website card in CAD |

| ID | Primary measured phrase | Secondary measured phrases | Proposed variants (unmeasured) |
|---|---|---|---|
| CA-SEO-1 | small business seo services [C \| 480 \| KD 11 \| $8.88 \| B13 \| A] | local seo services for small business [C \| 390 \| KD 17 \| $11.77 \| B13, M13.0 \| A]<br>local seo services canada [C \| 170 \| KD 10 \| $0.00 \| B13, M13.0 \| A]<br>local seo service [C \| 880 \| KD 17 \| $9.37 \| M13.0 \| A]<br>local seo service provider [C \| 140 \| KD 20 \| $0.00 \| M13.0 \| A]<br>local seo marketing services [C \| 590 \| KD 21 \| $7.63 \| M13.0 \| B]<br>local seo optimisation services [C \| 140 \| KD 28 \| $7.10 \| M13.0 \| B]<br>local seo consultant services [C \| 70 \| KD 23 \| $0.00 \| M13.0 \| B]<br>local seo services agency [C \| 90 \| KD 18 \| $0.00 \| M13.0 \| A]<br>digital marketing company local seo services [C \| 140 \| KD 20 \| $0.00 \| M13.0 \| A] | R: monthly local SEO pricing Canada CAD<br>D: first month of local SEO for a small business |
| CA-ADS-1 | meta ads agency [IC \| 210 \| KD 5 \| $12.09 \| B13, B4 \| A] | instagram ads agency [C \| 110 \| KD 26 \| $31.72 \| B4 \| B]<br>facebook ads management services [IT \| 70 \| KD 23 \| $0.00 \| B13 \| B] | R: Facebook ads management pricing Canada CAD |
| CA-WEB-1 | affordable web design for small business [C \| 90 \| KD 9 \| $0.00 \| B13 \| A] | — | R: small business website quote in Canadian dollars |

Planned implementation
- **CA-SEO-1** (/ca): First-month sequence on /ca (review profile, agree the actual service area, fix one priority page, set up call and form reporting), dependencies (profile access, service list), and a sample report layout showing what is reported, with no invented figures or clients. CAD at each decision point; Canadian spelling. No "agency" or "company" claims.
- **CA-ADS-1** (/ca): Light touch: one line that the monthly fee excludes media paid to Meta. No new section. Write "Meta ads management", not "agency".
- **CA-WEB-1** (/ca): Wording only: five-page scope and CAD price from source.

Held: 13 of 27 A+B records

| Reason | Phrases `[vol, screen]` | Why held |
|---|---|---|
| CITY | local seo services toronto [880, A]; edmonton local seo services [390, A]; local seo services in calgary [320, A]; local seo services toronto on [210, A]; local seo services montreal [170, A]; local seo services burnaby [90, A]; local seo services ottawa [90, A]; local seo services edmonton [480, B]; local seo services in toronto [170, B]; local seo service toronto [90, B]; local seo service mississauga [50, B]; web designer toronto [590, B] | city or region: one founder in Hyderabad serving remotely, no local presence or proof there; not used in copy |
| SECTOR | auto dealer local seo service [70, A] | a sector (auto dealers) with no Studio proof or offer |

### Singapore

| ID | Service · buying intent | Owning URL | Supporting URLs | Buyer question | CTA | Implemented |
|---|---|---|---|---|---|---|
| SG-SEO-1 | Local SEO · Hire a provider | /sg | /service/seo-local-seo, /seo-services | What does paid local SEO add beyond free Google tools for my one-location business? | Request my SME SEO plan | Done: /sg panel "What S$269 a month adds to free Google tools": eligibility, access, monthly work, report, one-outlet example |
| SG-WEB-1 | Business website · Compare scope | /sg | /website-development | What does a fixed-price SME website cost in SGD and what is included? | Request my SME plan | Unchanged: existing FAQ already prices the S$599 website and S$269 page |
| SG-ADS-1 | Meta ads · Compare (low priority) | /sg | /service/meta-ads | Is the monthly ads fee separate from my ad budget? | Get a Meta ads quote | Unchanged (low priority, held) |

| ID | Primary measured phrase | Secondary measured phrases | Proposed variants (unmeasured) |
|---|---|---|---|
| SG-SEO-1 | local seo services singapore [C \| 3,600 \| KD 19 \| $7.41 \| B13, M13.0 \| A] | local seo singapore [C \| 390 \| KD 18 \| $4.77 \| B4 \| A]<br>local seo agency [C \| 170 \| KD 10 \| $0.00 \| B13 \| A]<br>small business seo services [C \| 110 \| KD 9 \| $0.00 \| B13 \| A] | R: local SEO monthly packages for SMEs Singapore<br>R: single outlet Google Maps optimisation Singapore |
| SG-WEB-1 | singapore web design services [C \| 70 \| KD 20 \| $0.00 \| M13.1 \| A] | web design singapore price [T \| 260 \| KD 24 \| $6.89 \| M4 \| B]<br>web design and development services [C \| 70 \| KD 21 \| $0.00 \| M13.1 \| B]<br>freelance web designer singapore [C \| 210 \| KD 17 \| $5.86 \| B4, M4 \| A]<br>freelance web developer singapore [C \| 90 \| KD 13 \| $6.32 \| B4 \| A]<br>freelance web design singapore [C \| 40 \| KD 18 \| $7.71 \| M4 \| B]<br>freelance web designers in singapore [C \| 30 \| KD 12 \| $6.59 \| M4 \| B] | R: SME website design package Singapore price<br>R: five page website quote Singapore |
| SG-ADS-1 | facebook ad agency [IC \| 50 \| KD 24 \| $7.53 \| M13.3 \| B] | — | R: Meta ads retainer Singapore excluding ad spend |

Planned implementation
- **SG-SEO-1** (/sg): What paid work adds beyond free Google tools, eligibility (one location; a second location or integration changes the quote), access needed, the monthly report and its limits (calls and offline sales), and a one-location example. 3,600 is provisional: check live results and the shorter "local seo singapore" (390) before expanding. No grant claims.
- **SG-WEB-1** (/sg): One natural heading and the five-page SGD scope, contrasted with the campaign page. Volumes are small (30 to 260).
- **SG-ADS-1** (/sg): No new section. Check actual leads before prioritising. Write "Meta ads management", not "agency".

Held: 2 of 14 A+B records

| Reason | Phrases `[vol, screen]` | Why held |
|---|---|---|
| SCOPE | custom web design services [50, A]; singapore web design company list [170, B] | custom design: the fixed price covers a standard five-page build, so the phrase would over-promise; directory or list query, not a provider search |

## Deferred opportunities

| Opportunity | Reason | What would unlock it |
|---|---|---|
| The 72 proposed phrases in the briefs (all markets) | Needs live SERP check: no volume or KD | Run each in Semrush for its country and compare with the result page |
| "local seo services singapore" 3,600, "seo services abu dhabi" 4,400, "website design dubai" 3,600 | Needs live SERP check: unusually high, some from the 4 December export only | Re-pull current data, read the results, compare the shorter variants before expanding |
| City and region local SEO or web design terms outside Hyderabad (all markets) | City relevance: no office, proof or local client | Verified local work to show and distinct content; still no city pages by default |
| Law firms, auto dealers, moving companies, HVAC beyond one example | Needs proof: no case study or sector offer | A real example and an owner for it |
| "web design services singapore" 2,900 (KD 54), "web design company dubai" 1,900 (KD 53) | Low fit now: very high difficulty, screen Later | Authority and examples; reassess after 90 days of Search Console data |
| UK Meta ads terms, "facebook ads agency uk" 720, London ads | Needs live SERP check and lead evidence (screen Check, or held as London) | Observed Meta ads enquiries by country |
| Landing page and Meta ads terms in UAE, Singapore, Canada (10 to 90 searches) | Low volume | Observed enquiries before dedicated copy |
| French copy for Montreal, Arabic or bilingual UAE pages | Language: delivery capacity not verified | Confirm who writes and supports it |
| Website redesign, e-commerce, custom app, CRM, multi-location, custom web design | Scope: custom quote, not the standard package | Route to /website-redesign-services or a custom brief |
| Retired clinic and healthcare terms (18 Hold rows in the ledger) | Scope: offer retired | Owner decision, not keyword volume |
| White-label, reseller, jobs, login and ad-library queries | Scope: not direct customers | A defined partner offer |
| "facebook ads manager" 110,000 (India) | Scope: navigational to Meta tooling | None; keep excluded |

## Notes
- No cluster claims a ranking, lead count or local presence. Search Console showed 364 impressions and four clicks (all India) for 14 November to 11 December 2026; judge changes against that and later Search Console data, not against these volumes.
- Where a page already answers its buyer question, improve the supporting example before the title (research rule: change the title or the offer in a test, not both).
