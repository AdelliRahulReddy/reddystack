# Keyword research workbook (Semrush)

Started 2026-12-04. Goal: find the searches that bring **paying enquiries
soonest**, then point each one at the right page. The owner pulls the data in
Semrush; this file says exactly what to pull, how to score it, and where each
keyword goes on the site.

Rules:
- **No made-up numbers.** Every volume, KD % and CPC comes from a Semrush
  export with its date and database. An empty cell stays empty.
- Seed lists below are **guesses to test**, not data.
- The public site never says "AI": skip AI seeds even if they have volume.
- This replaces the "Candidate queries" column in `docs/MARKET_SEO_PLAN.md`
  section 1 once the data is in.

## 0. What we sell (match keywords to this, nothing else)

| Service | India | US | UK | UAE | Canada | Singapore | Page today |
|---|---|---|---|---|---|---|---|
| Landing page | ₹5,999 | $199 | £159 | AED 729 | C$279 | S$269 | `/landing-page-development-for-lead-generation`, hubs |
| Business website (up to 5 pages) | ₹19,999 | $449 | £359 | AED 1,649 | C$619 | S$599 | `/website-development`, hubs |
| SEO (monthly) | ₹9,999 | $199 | £159 | AED 729 | C$279 | S$269 | `/seo-services`, `/service/seo-local-seo`, hubs |
| Meta ads (monthly) | ₹14,999 | $249 | £199 | AED 919 | C$349 | S$339 | `/service/meta-ads`, hubs |
| Automations, dashboards, anything else | custom quote | | | | | | `/service/business-automation` (URL only) |

Our edge to look for in the search results: low fixed prices shown upfront,
fast delivery (5 to 7 days), you own everything, one named founder.

## 1. Semrush setup (once)

- Databases: **IN** (India), **US**, **UK**, **AE** (UAE), **CA** (Canada),
  **SG** (Singapore). Device: mobile for India and UAE, desktop elsewhere.
- Free accounts get about 10 lookups a day: do India first, then the country
  with the most enquiries in Admin (enquiries are tagged by market).
- Save every export in `docs/keywords/` named
  `<market>-<report>-<YYYY-MM-DD>.tsv` (tab separated; Semrush CSV exports
  are fine too), for example `in-magic-2026-12-04.tsv`. Exports hold no
  passwords, so they can go in Git.

## 2. The exports, in order

Do these per market. Steps A to C are the important ones; D to F add depth.

### A. Keyword Magic Tool (one run per seed in section 3)
1. Keyword Research > Keyword Magic Tool, pick the database, type the seed.
2. Filters:
   - **Intent:** Commercial + Transactional (add Informational only for the
     blog list in step F).
   - **KD %:** up to 29 ("easy"). Run a second pass at 30 to 49 for later.
   - **Volume:** 20 and up (India: 30 and up).
   - **Exclude keywords:** free, template, course, job, jobs, salary,
     internship, wordpress theme, wix, shopify theme, ai, chatgpt, tutorial,
     pdf, logo.
3. Export with columns: Keyword, Intent, Volume, Trend, KD %, CPC, Competitive
   Density, SERP Features, Number of Results.

### B. Keyword Overview (bulk check of the shortlist)
Paste the best 100 from step A (Keyword Overview > bulk) to get the same
columns on one sheet, plus the **top 10 results** for the 20 best. The top
10 tells us whether small freelancers rank (good, we can win) or only big
directories like Clutch, Upwork, Fiverr and GoodFirms (harder: a page alone
will not win it).

### C. Competitors who rank and look like us
1. For each market, search 3 core seeds on Google in that country (Semrush
   > Keyword Overview shows the SERP) and note 3 to 5 **small** sites that
   rank: freelancers and small studios, not marketplaces.
2. Competitive Research > Organic Research > each competitor > Positions,
   filtered to Commercial + Transactional, KD up to 49. Export.
3. Gap Analysis > Keyword Gap: reddystack.com vs up to 4 of them. Export the
   **Missing** and **Untapped** tabs.

### D. What we already rank for
Organic Research > reddystack.com, each database > Positions. Export all.
Keywords at positions 4 to 20 are the fastest wins: improve the page that
already ranks instead of writing a new one.

### E. Position Tracking (set once, free plan allows a small project)
Projects > Position Tracking > reddystack.com, one campaign per market,
location = the country (India: Hyderabad as well), add the final top 20
keywords from section 5. This shows weekly movement.

### F. Questions (for FAQ and blog)
Keyword Magic Tool > the core seeds > **Questions** tab, Informational on,
KD up to 29. Export. These feed page FAQs (FAQ schema) and blog guides.

## 3. Seed keywords to run (guesses to test)

Add the city lists in section 4 to the seeds marked `+city`.

### India (database IN)
Website and landing page
- website development company `+city`
- website designer `+city`
- website design for small business
- website development cost in india
- website price india / website cost for small business
- landing page design / landing page developer
- landing page design price
- freelance web developer `+city`
- business website design
- website for doctors / clinics / restaurants / real estate / coaching / salon / gym `+city`
- website redesign services

SEO
- seo services `+city`
- local seo services
- seo company for small business
- seo price india / monthly seo package india
- google business profile optimization service
- seo expert `+city`

Meta ads
- facebook ads agency `+city`
- facebook ads expert / meta ads expert
- instagram ads agency
- facebook ads management price india
- lead generation agency `+city`
- real estate lead generation facebook ads

Automation (custom quote)
- whatsapp automation for business
- whatsapp chatbot for business
- lead management system for small business
- crm for small business india

### US (database US)
- web design for small business / small business web design
- affordable web design / cheap website design for small business
- landing page design service / landing page designer for hire
- website design cost for small business
- freelance web designer
- website for contractors / plumbers / roofers / landscapers / dentists / lawyers / restaurants
- local seo services for small business / seo for small business
- seo for contractors / seo for dentists
- facebook ads agency for small business / facebook ads management cost
- lead generation for contractors

### UK (database UK)
- web design for small business uk / small business website design
- affordable web design uk / cheap website design
- website design cost uk
- freelance web designer uk / web designer `+city`
- landing page design uk
- website for tradesmen / builders / plumbers / electricians / cafes
- local seo services uk / seo for small business uk
- facebook ads agency uk / facebook ads management uk

### UAE (database AE)
- web design company dubai / website development company dubai
- website design abu dhabi / sharjah
- affordable website design dubai / website design cost dubai
- landing page design dubai
- seo company dubai / seo services dubai / local seo dubai
- social media ads agency dubai / facebook ads agency dubai
- website for restaurant / real estate / clinic dubai
- whatsapp automation dubai / whatsapp chatbot uae

### Canada (database CA)
- web design for small business canada / web designer `+city`
- affordable web design `+city`
- website design cost canada
- small business seo `+city` / local seo canada
- facebook ads agency canada
- website for contractors / dentists / restaurants `+city`

### Singapore (database SG)
- web design singapore / website design company singapore
- affordable website design singapore / website design cost singapore
- website development singapore sme
- landing page design singapore
- seo agency singapore / seo services singapore / local seo singapore
- facebook ads agency singapore / social media ads singapore
- whatsapp chatbot singapore

## 4. City lists (for `+city` seeds)

- India: Hyderabad (home, run first), Secunderabad, Bangalore, Chennai,
  Mumbai, Pune, Delhi, Gurgaon, Noida, Kolkata, Ahmedabad, Vijayawada,
  Visakhapatnam, Warangal, Kochi, Coimbatore.
- US: New York, Los Angeles, Chicago, Houston, Dallas, Austin, Phoenix,
  Miami, Atlanta.
- UK: London, Manchester, Birmingham, Leeds, Glasgow, Bristol.
- UAE: Dubai, Abu Dhabi, Sharjah, Ajman.
- Canada: Toronto, Vancouver, Calgary, Montreal, Ottawa, Edmonton,
  Mississauga.
- Singapore: none (one city).

City pages are only built where we can say something true and useful for
that city. No copied "web design in <city>" pages: Google treats those as
doorway pages.

## 5. How to score and pick (fast leads first)

For each keyword in the merged sheet:

| Column | Values |
|---|---|
| Intent points | Transactional 3, Commercial 2, Informational 1 |
| Volume points | 20–99: 1, 100–499: 2, 500+: 3 |
| Ease points | KD 0–14: 3, 15–29: 2, 30–49: 1, 50+: 0 |
| Fit points | We sell exactly this at a shown price: 3; close (custom quote): 1; not ours: drop it |
| SERP points | Small sites in the top 10: 2; mixed: 1; only marketplaces and directories: 0 |

**Lead score = Intent × Fit × (Volume + Ease + SERP).** Highest first.

Also mark:
- **Paid test** if CPC is high but KD is also high: a search ad can bring
  enquiries this week while the page climbs.
- **Quick win** if we already rank 4 to 20 (step D).

Pick per market: the top 10 quick wins plus the top 10 new keywords. That is
the Position Tracking list (step E).

## 6. Results (pulled 2026-12-04, Semrush via NoxTools)

### Where reddystack.com stands today
| Measure | Value |
|---|---|
| Authority Score | 2 (Semrush says "lacks organic traffic") |
| Organic traffic | 0 |
| Organic keywords | 8 worldwide: US 5, IN 1, DK 1 |
| Rankings | IN: "request review google" #34 (blog). US: "meta ads insights purchases metric documentation" #30, "google ads keyword match types" #70, "google ads keyword match types broad phrase exact official" #79, "google my business seo checklist" #82, "google ads match types" #87 (all blog posts) |
| Referring domains / backlinks | 224 / 271 |
| AI search mentions | 0 |

**Quick wins: none.** Nothing that sells ranks 4 to 20; the only rankings are
blog posts at 30 to 87. With Authority Score 2, even KD 20 to 29 keywords
take months, so new pages must aim at **KD 0 to 20 first**.

### How to read the tables
- Data: Keyword Overview bulk check (one list per database) plus Keyword Magic
  Tool runs for India (`website design`, `seo services`, `ads agency`) and
  Singapore (`web design singapore`). Raw files are in `docs/keywords/`
  (`<market>-bulk-2026-12-04.tsv`, `<market>-magic-2026-12-04.tsv`). The
  magic files are filtered copies (KD ≤ 29, volume ≥ 30, junk words such as
  template/free/course removed), not full exports.
- Volume = monthly searches in that country. CPC is in USD.
- Intent: T transactional, C commercial, I informational, N navigational,
  IC mixed; blank = Semrush gave none. Buyer-worded keywords with no intent
  ("website designers in hyderabad") are scored as C and marked `C*`.
- **SERP** was checked only where it says so (4 India keywords). Elsewhere it
  says "not checked" and scores 0 for SERP, so those scores are a floor.
- Lead score = Intent × Fit × (Volume + Ease + SERP), section 5.
- Paid search in India is cheap for every term (CPC $0.2 to $1.6), so the
  "high CPC + high KD" paid-test rule only applies abroad.

### Traps (high volume, wrong buyer: do not target)
| Keyword | Market | Why |
|---|---|---|
| facebook ads management (110,000) | IN | People looking for Meta's Ads Manager tool |
| whatsapp business api (14,800) | IN | Developers wanting the API |
| seo pricing, local seo pricing | US/UK/CA | Tagged navigational: likely SEO tool price pages |
| digital marketing agency (all markets) | all | Broad; we sell four fixed services, not full-service |
| google ads agency (1,600, KD 14) | IN | Not on the price list (custom quote only) |
| whatsapp automation (3,600) | IN | Mostly tool shoppers; custom quote only |
| Foreign city terms ("web design toronto", "seo london", "web design dubai") | abroad | Map pack + local agencies; no office there; doorway risk. Paid test only |

### India
| Keyword | Volume | KD % | CPC | Intent | SERP (small sites?) | Our rank | Lead score | Target URL | Action | Source file |
|---|---|---|---|---|---|---|---|---|---|---|
| seo packages india | 880 | 12 | 0.57 | C | Yes: all top 10 under 10 ref. domains, dedicated "seo-packages" pages | none | 48 | `/seo-services` | improve page | in-bulk |
| seo services in hyderabad | 1,300 | 23 | 0.54 | C | Yes: #1 and #2 have 0 backlinks; local pack on top | none | 42 | new Hyderabad page | new city page (owner's OK) | in-bulk |
| best seo services in hyderabad | 720 | 12 | 0.59 | C | not checked | none | 30 | new Hyderabad page | same page | in-magic |
| website designers in hyderabad | 590 | 18 | 0.76 | C* | Mixed: price-led small sites, a freelancer page, Reddit, Justdial | none | 30 | new Hyderabad page | same page | in-bulk |
| seo price in india | 1,000 | 15 | 0.47 | C | not checked | none | 30 | `/seo-services`, `/pricing` | improve page | in-bulk |
| local seo services | 1,900 | 24 | 0.80 | C | not checked | none | 30 | `/service/seo-local-seo` | improve page | in-bulk |
| local seo services in hyderabad | 1,300 | 22 | 0.00 | C | not checked | none | 30 | new Hyderabad page | same page | in-magic |
| website development company in hyderabad | 1,000 | 29 | 0.61 | C | not checked | none | 30 | new Hyderabad page | same page | in-bulk |
| seo company in hyderabad | 880 | 22 | 0.50 | C | not checked | none | 30 | new Hyderabad page | same page | in-bulk |
| business website design | 320 | 24 | 0.37 | C | not checked | none | 24 | `/website-development` | improve page | in-bulk |
| seo expert in hyderabad | 480 | 22 | 0.55 | C | not checked | none | 24 | new Hyderabad page | same page | in-bulk |
| website design cost in india | 880 | 17 | 0.26 | I | Yes: Reddit, Quora, pages with 0 backlinks | none | 21 | `/how-much-does-a-website-cost-in-india` | improve page | in-magic |
| website design india price | 880 | 7 | 0.26 | I | not checked | none | 18 | `/how-much-does-a-website-cost-in-india` | improve page | in-magic |
| affordable local seo services | 3,600 | 14 | 0.00 | I | not checked | none | 18 | `/service/seo-local-seo` | improve page | in-magic |
| healthcare website design agency | 1,000 | 14 | 0.00 | I | not checked | none | 18 | new industry page | new industry page (owner's OK) | in-magic |
| real estate seo services | 590 | 10 | 1.15 | I | not checked | none | 18 | later industry page | later | in-magic |
| small business seo services | 1,000 | 28 | 0.67 | I | not checked | none | 15 | `/seo-services` | improve page | in-magic |
| website redesign services | 320 | 14 | 0.76 | I | not checked | none | 15 | `/website-redesign-services` | improve page | in-bulk |
| website cost in india / website price in india / website development cost in india | 390 / 390 / 210 | 18 / 17 / 17 | ~0.23 | I/N | not checked | none | 12 | `/how-much-does-a-website-cost-in-india` | improve page (same page) | in-bulk |
| outsource seo services india | 590 | 6 | 0.00 | IC | not checked | none | 12 | `/seo-services` | FAQ answer (foreign agencies) | in-magic |
| landing page design | 4,400 | 38 | 0.32 | I | not checked (likely design galleries) | none | 12 | `/landing-page-development-for-lead-generation` | check SERP first | in-bulk |
| facebook ads expert | 140 | 28 | 0.50 | I | not checked | none | 12 | `/service/meta-ads` | improve page | in-bulk |
| Tier-2 cities: website design in madurai (1,000 KD 17), chandigarh (880 KD 14), patna (880 KD 13), bhubaneswar (880 KD 19), jaipur (720 KD 10), vadodara (720 KD 17), bhopal (590 KD 10), lucknow (480 KD 12); seo services in noida (720 KD 11), ahmedabad (1,000 KD 23) | | | | C | not checked | none | | none | paid test only (no honest local page) | in-magic |

Meta ads demand in India is small on Google (facebook ad agency 140, meta
ads agency and meta ads expert: no data). Buyers find Meta ads help through
Meta and referrals, so `/service/meta-ads` only needs its title fixed.

### US
| Keyword | Volume | KD % | CPC | Intent | SERP (small sites?) | Our rank | Lead score | Target URL | Action | Source file |
|---|---|---|---|---|---|---|---|---|---|---|
| affordable web design | 2,900 | 14 | 9.97 | C | not checked | none | 36 | `/us` | improve page | us-bulk |
| seo for dentists | 4,400 | 20 | 26.00 | IC | not checked | none | 30 | new industry page | new industry page (owner's OK) | us-bulk |
| seo for contractors | 2,900 | 21 | 11.38 | IC | not checked | none | 30 | new industry page | new industry page (owner's OK) | us-bulk |
| affordable website design | 2,400 | 25 | 11.49 | C | not checked | none | 30 | `/us` | improve page | us-bulk |
| law firm website design | 4,400 | 32 | 43.33 | IC | not checked | none | 24 | none yet | later | us-bulk |
| cheap website design for small business | 140 | 29 | 17.67 | C | not checked | none | 24 | `/us` | improve page | us-bulk |
| local seo services | 27,100 | 47 | 12.74 | C | not checked | none | 24 | `/us` | paid test only | us-bulk |
| website redesign services | 3,600 | 23 | 0.00 | I | not checked | none | 15 | `/website-redesign-services` | improve page | us-bulk |
| dental website design | 2,400 | 21 | 26.00 | I | not checked | none | 15 | dentists page | same page | us-bulk |
| contractor website design | 1,900 | 22 | 8.80 | I | not checked | none | 15 | contractors page | same page | us-bulk |
| seo for plumbers | 2,900 | 19 | 18.10 | I | not checked | none | 15 | contractors page | same page | us-bulk |
| hvac website design / roofing website design / plumber website design | 1,600 / 1,000 / 590 | 26 / 19 / 23 | 17.46 / 13.08 / 11.99 | I | not checked | none | 15 | contractors page | same page | us-bulk |
| facebook ads agency | 5,400 | 28 | 26.60 | I | not checked | none | 15 | `/us` | improve page (title) | us-bulk |
| meta ads agency | 1,000 | 24 | 33.23 | I | not checked | none | 15 | `/us` | improve page (title) | us-bulk |
| landing page design services | 880 | 15 | 8.43 | I | not checked | none | 15 | `/us`, `/landing-page-development-for-lead-generation` | improve page | us-bulk |
| web design atlanta | 1,300 | 19 | 6.13 | C | not checked | none | | none | paid test only (city) | us-bulk |

### UK
| Keyword | Volume | KD % | CPC | Intent | SERP (small sites?) | Our rank | Lead score | Target URL | Action | Source file |
|---|---|---|---|---|---|---|---|---|---|---|
| web design company | 6,600 | 24 | 9.60 | C | not checked | none | 30 | `/uk` | improve page | uk-bulk |
| electrician website design | 320 | 18 | 4.18 | C | not checked | none | 24 | tradesmen page | new industry page (owner's OK) | uk-bulk |
| seo for tradesmen | 720 | 4 | 4.60 | I | not checked | none | 18 | tradesmen page | same page | uk-bulk |
| website design cost | 1,000 | 4 | 4.03 | I | not checked | none | 18 | `/uk` | improve page (FAQ with £ prices) | uk-bulk |
| meta ads agency | 1,300 | 11 | 12.27 | I | not checked | none | 18 | `/uk` | improve page (title) | uk-bulk |
| facebook ads agency uk | 720 | 12 | 6.91 | I | not checked | none | 18 | `/uk` | improve page (title) | uk-bulk |
| facebook ads agency | 2,900 | 22 | 10.50 | I | not checked | none | 15 | `/uk` | improve page | uk-bulk |
| website design packages | 880 | 17 | 4.28 | I | not checked | none | 15 | `/uk` | improve page | uk-bulk |
| seo for dentists | 1,600 | 16 | 10.96 | I | not checked | none | 15 | dentists page | same page | uk-bulk |
| instagram ads agency | 1,000 | 16 | 0.00 | I | not checked | none | 15 | `/uk` | improve page | uk-bulk |
| local seo services | 6,600 | 28 | 8.77 | I | not checked | none | 15 | `/uk` | improve page | uk-bulk |
| small business website design / web design for small business | 1,300 / 590 | 28 / 22 | 6.45 / 6.38 | I | not checked | none | 15 | `/uk` | improve page | uk-bulk |
| how much does a website cost uk | 880 | 21 | 2.87 | I | not checked | none | 15 | `/uk` FAQ | FAQ answer | uk-bulk |
| builders website design | 140 | 10 | 5.05 | I | not checked | none | 15 | tradesmen page | same page | uk-bulk |
| web design manchester / glasgow | 1,900 / 1,000 | 10 / 14 | 7.67 / 5.00 | C | not checked | none | | none | paid test only (city) | uk-bulk |

### UAE
| Keyword | Volume | KD % | CPC | Intent | SERP (small sites?) | Our rank | Lead score | Target URL | Action | Source file |
|---|---|---|---|---|---|---|---|---|---|---|
| website design abu dhabi | 590 | 10 | 5.51 | C | not checked | none | 36 | `/ae` | improve page (mention Abu Dhabi honestly: remote, all emirates) | ae-bulk |
| freelance web designer dubai | 140 | 12 | 3.73 | C | not checked | none | 30 | `/ae` | improve page | ae-bulk |
| website design dubai | 3,600 | 27 | 7.83 | C | not checked | none | 30 | `/ae` | improve page + paid test | ae-bulk |
| seo services abu dhabi | 4,400 | 19 | 10.54 | C | not checked | none | 30 | `/ae` | improve page + paid test | ae-bulk |
| web design company abu dhabi | 320 | 16 | 3.21 | C | not checked | none | 24 | `/ae` | improve page | ae-bulk |
| web developer dubai | 320 | 20 | 4.98 | C | not checked | none | 24 | `/ae` | improve page | ae-bulk |
| cheap website design dubai | 110 | 7 | 4.39 | I | not checked | none | 15 | `/ae` | improve page | ae-bulk |
| local seo dubai | 260 | 23 | 12.59 | I | not checked | none | 12 | `/ae` | improve page | ae-bulk |
| seo company dubai / seo agency dubai | 8,100 / 8,100 | 50 / 57 | 13.37 | C | not checked | none | | `/ae` | paid test only | ae-bulk |

No Semrush data for UAE Meta/Facebook/Instagram ads terms or WhatsApp terms.
In the UAE, "Dubai" is how people search for the whole country, so `/ae`
should say Dubai, Abu Dhabi and Sharjah plainly (served remotely).

### Canada
| Keyword | Volume | KD % | CPC | Intent | SERP (small sites?) | Our rank | Lead score | Target URL | Action | Source file |
|---|---|---|---|---|---|---|---|---|---|---|
| meta ads agency | 210 | 17 | 14.14 | IC | not checked | none | 24 | `/ca` | improve page (title) | ca-bulk |
| facebook ads agency | 480 | 21 | 6.85 | C* | not checked | none | 24 | `/ca` | improve page (title) | ca-bulk |
| instagram ads agency | 110 | 26 | 31.72 | C | not checked | none | 24 | `/ca` | improve page | ca-bulk |
| affordable seo services | 590 | 8 | 0.00 | I | not checked | none | 18 | `/ca` | improve page | ca-bulk |
| affordable web design | 720 | 22 | 2.65 | I | not checked | none | 15 | `/ca` | improve page | ca-bulk |
| seo for dentists / dental website design | 390 / 260 | 19 / 16 | 14.66 / 9.35 | I | not checked | none | 12 | dentists page | same page | ca-bulk |
| contractor website design / seo for contractors | 90 / 320 | 8 / 21 | 4.17 / 9.83 | I | not checked | none | 12 | contractors page | same page | ca-bulk |
| web design mississauga / web designer toronto | 1,000 / 590 | 29 / 25 | 6.43 / 6.41 | C | not checked | none | | none | paid test only (city) | ca-bulk |

### Singapore
| Keyword | Volume | KD % | CPC | Intent | SERP (small sites?) | Our rank | Lead score | Target URL | Action | Source file |
|---|---|---|---|---|---|---|---|---|---|---|
| web design singapore price | 260 | 24 | 6.89 | T | not checked | none | 36 | `/sg` | improve page | sg-magic |
| local seo singapore | 390 | 18 | 4.77 | C | not checked | none | 24 | `/sg` | improve page | sg-bulk |
| freelance web designer singapore | 210 | 17 | 5.86 | C | not checked | none | 24 | `/sg` | improve page (one named founder) | sg-bulk |
| cheap website design singapore | 170 | 28 | 4.68 | C | not checked | none | 24 | `/sg` | improve page | sg-bulk |
| best web design singapore | 260 | 16 | 8.33 | C | not checked (likely list articles) | none | 24 | directories | get listed | sg-magic |
| website design cost singapore | 260 | 8 | 4.64 | I | not checked | none | 15 | `/sg` | improve page (FAQ with S$ prices) | sg-bulk |
| responsive web design singapore | 880 | 15 | 0.00 | I | not checked | none | 15 | `/sg` | improve page (wording) | sg-magic |
| web design singapore / web designer singapore | 3,600 / 3,600 | 53 / n/a | 8.64 | C | not checked | none | | `/sg` | paid test only | sg-bulk |

PSG/EDG grant searches are tiny (20 a month), so skip grant pages for now.

**Action** is one of: *improve page* (it ranks or should), *new service page*
(turn on `/<country>/<service>` in `src/data/MarketConfig.ts`), *new
industry page* (for example websites for clinics), *FAQ answer*, *blog
guide*, *paid test only*, *skip*.

## 7. Where keywords go (page map)

| Buyer is looking for | Owning page | Notes |
|---|---|---|
| A website or developer in India, by city | `/website-development`, `/in` | City pages only after section 4 rule |
| A cheap or budget website in India | `/website-development-under-10000` | Merge the three budget pages if they compete (MARKET_SEO_PLAN section 3) |
| Website cost or price questions | `/how-much-does-a-website-cost-in-india`, `/pricing` | Prices on the page, with Offer schema |
| A landing page | `/landing-page-development-for-lead-generation` | |
| SEO services | `/seo-services`, `/service/seo-local-seo` | |
| Facebook or Instagram ads | `/service/meta-ads` | |
| Any service in the US, UK, UAE, Canada, Singapore | `/us`, `/uk`, `/ae`, `/ca`, `/sg` | A `/<country>/<service>` page only when one service shows clear demand there |
| An industry ("website for dentists") | new page per industry, shared across markets | Only industries with volume and something specific to say |
| How to, checklist, cost questions | `/blog/...` guides | Each links to the matching service page |

## 8. What brings leads before rankings do

Rankings take weeks to months. Meanwhile:
1. **Quick wins first:** improve the pages already at positions 4 to 20
   (titles, prices, FAQ answers for the questions in step F).
2. **Search ads on the top transactional keywords** where CPC is affordable
   (Semrush CPC column; the owner sets any budget). The landing pages and
   prices already exist.
   2026-12-04 data: India CPCs are $0.2 to $1.6 for every service term
   ("seo services in hyderabad" $0.54, "website development company in
   hyderabad" $0.61), so a small Google Ads test in India is cheap. Abroad,
   CPCs run $4 to $43 (US "law firm website design" $43), so test there only
   with the owner's budget.
3. **Meta ads in India** (what we sell, so we run our own).
4. **Google Business Profile:** on hold (`docs/BUSINESS_PROFILE.md`: online
   only, no customer-facing office). Revisit only if that changes.
   Note (2026-12-04 data): every Hyderabad keyword shows a map pack above the
   normal results, so without a profile the Hyderabad page competes only for
   the plain results below it.
5. **Directories where buyers compare:** Clutch, GoodFirms, Upwork, Fiverr
   profiles that link back to the matching hub. Free, and they often rank
   for the hard keywords themselves.

## 9. Hand-off back to the build

When the exports are in `docs/keywords/`, Claude:
1. merges them per market, fills section 6 and scores with section 5;
2. rewrites titles, descriptions, H1s and FAQs of the owning pages for the
   top keywords (plain words, prices kept);
3. proposes the new pages (service, industry, city) with the evidence, for
   the owner's yes before building;
4. updates `docs/MARKET_SEO_PLAN.md` section 1 with real demand.

## 10. Proposed changes from the 2026-12-04 data (owner's OK before building)

Ordered by how fast they can bring enquiries. Nothing here is built yet.

1. **`/seo-services`: make it the India "SEO packages" page.** Title, H1 and
   first section say "SEO packages in India from ₹9,999 a month", with what
   the month includes and the Offer schema. Targets: seo packages india (880,
   KD 12, top 10 all small sites), seo price in india (1,000, KD 15), small
   business seo services, affordable local seo services. Add an FAQ for
   foreign agencies (outsource seo services india, 590, KD 6).
2. **`/how-much-does-a-website-cost-in-india`: retitle to "Website design
   cost in India (2026 price list)"** with our ₹5,999 / ₹19,999 prices in the
   first screen. Targets: website design cost in india (880, KD 17; Reddit,
   Quora and 0-backlink pages rank), website design india price (880, KD 7),
   website cost / price in india.
3. **New page: Hyderabad** (a URL outside `/in/[service]`, for example
   `/website-and-seo-services-hyderabad`, so it never clashes with
   `hubServices()`). The founder is
   based there, so it is honest; one page only, no other Indian cities.
   Targets: seo services in hyderabad (1,300, KD 23, top two results have 0
   backlinks), local seo services in hyderabad (1,300), website development
   company in hyderabad (1,000), seo company in hyderabad (880), best seo
   services in hyderabad (720, KD 12), website designers in hyderabad (590,
   KD 18). Limit: map pack sits above it while the Business Profile stays on
   hold.
4. **Hub titles and FAQs (no new pages).**
   - `/uk`: add "website design cost" (1,000, KD 4) and "website design
     packages" (880, KD 17) wording with £ prices; "Meta ads agency" (1,300,
     KD 11) and "Facebook ads agency UK" (720, KD 12) in the ads card.
   - `/us`: lead with "affordable web design" (2,900, KD 14) and "affordable
     website design" (2,400, KD 25).
   - `/ae`: say "Dubai, Abu Dhabi and Sharjah" plainly (website design abu
     dhabi 590, KD 10; website design dubai 3,600, KD 27; seo services abu
     dhabi 4,400, KD 19).
   - `/ca`: "Meta ads agency" (KD 17), "Facebook ads agency" (KD 21),
     "affordable SEO services" (590, KD 8).
   - `/sg`: "web design Singapore price" (260, KD 24, transactional),
     "website design cost Singapore" (260, KD 8), "freelance web designer
     Singapore" (210, KD 17), "local SEO Singapore" (390, KD 18).
5. **Two industry pages, shared across all markets.** No IP detection: each
   shows India prices plus a "prices in your currency" row linking to `/us`,
   `/uk`, `/ae`, `/ca` and `/sg` (per-country versions are a later decision):
   - Dentists and clinics: seo for dentists (US 4,400 KD 20, UK 1,600 KD 16,
     CA 390 KD 19), dental website design (US 2,400 KD 21), healthcare
     website design agency (IN 1,000 KD 14).
   - Contractors and tradesmen: seo for contractors (US 2,900 KD 21), seo for
     plumbers (US 2,900 KD 19), contractor website design (US 1,900 KD 22),
     roofing / hvac website design, seo for tradesmen (UK 720 KD 4),
     electrician and builders website design (UK).
   These are not the retired clinic offer: same four services and prices,
   just written for one trade.
6. **Paid tests only (no pages):** foreign city terms, Indian tier-2 cities,
   and the high-KD head terms (local seo services US 27,100 KD 47, seo
   company dubai 8,100 KD 50).
7. **Position Tracking list (step E):** the score 24+ rows above, per
   market. Not set up yet.

Not done in this pull: SERP checks outside India, competitor gap reports
(step C), and Questions (step F). KD is missing on a few high-volume rows
(website designer dubai, web designer singapore, website for doctors IN, web
design company in hyderabad); Semrush's Update button fills them.
