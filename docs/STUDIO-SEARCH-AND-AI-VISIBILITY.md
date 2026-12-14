# Studio search and answer-engine visibility

Status: review draft, 14 December 2026. Read-only: code was read, not changed. No live site, search tool or answer engine was queried for this document. "Answer engine" means ChatGPT, Google AI Overview and AI Mode, Gemini and Perplexity. This file is internal. Public copy never uses the word "AI".

## 1. Search readiness summary

### Verified by reading code

| Area | Finding | Where |
|---|---|---|
| Server rendering | Page files and the home, hub and view components have no `"use client"`. They are async server components reading D1, so text and JSON-LD are in the first HTML | `src/app/(site)/page.tsx`, `in/page.tsx`, `src/components/country/CountryHubPage.tsx` |
| Site-level schema | `WebSite` + `Organization` are in the root layout head on every page | `src/app/layout.tsx:74-78` |
| Canonicals | Home, `/in`, hubs, blog posts, content pages, community views and market pages set a self canonical through `alternates.canonical` | `page.tsx` files; `src/data/MarketSeo.ts:22`; `src/components/seo/seoContent.ts:19`; `blog/[slug]/page.tsx:71` |
| Hreflang | One group of 7 URLs: `/` as `x-default`, plus `en-IN`, `en-AE`, `en-US`, `en-GB`, `en-CA`, `en-SG` for the six hubs. Built once and reused by home, `/in` and `hubMetadata`. The builder throws on bad codes (`en-UK`), duplicates and two codes to one URL | `src/data/MarketSeo.ts:8-12`, `src/lib/hreflang.ts`, `src/data/MarketConfig.ts` |
| Sitemap | Lists home, six published hubs (with the same language alternates), site pages, services, intent pages, 8 posts, portfolio, and the guides in `seo-pages.json`. `lastModified` only where a real date exists | `src/app/sitemap.ts` |
| Robots | Allows all, blocks `/admin` and `/api/`. Names search and answer-engine crawlers (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Googlebot, Google-Extended, PerplexityBot) and allows each. Points to the sitemap | `src/app/robots.ts` |
| Country-service routes | `/uk/<service>`, `/us/<service>` etc. return 404 unless `page: true` in MarketConfig. All are `false`. `dynamicParams = false` | `src/data/MarketConfig.ts`, `src/app/(site)/uk/[service]/page.tsx` |
| Retired markets | `/au`, `/nz`, `/ie` are removed (per MarketConfig header; GSC still shows `/au` impressions, so confirm the 404 live) | `MarketConfig.ts:1-12` |
| Legacy URLs | Old "ai-ugc" blog and service URLs redirect with 308 to the renamed pages, so old links and old GSC impressions are not lost | `next.config.mjs:28` |
| `llms.txt` | Generated from the same data as the site (core pages, hubs, packages, guides, projects, contact). Prices in intent pages are filled from the live list | `src/app/llms.txt/route.ts` |
| No false schema | No `LocalBusiness`, `ProfessionalService`, `Review`, `AggregateRating`, `streetAddress` or `postalCode` anywhere in `src` (grep). Matches the playbook rule | `docs/AI_SEO_PLAYBOOK.md` |

### Needs the live check

Nothing in this table is proven until run against the deployed site.

| Check | How |
|---|---|
| The HTML really contains text and JSON-LD without JavaScript | View-source or fetch of `/`, `/in`, `/uk`, one guide |
| Each canonical and hreflang tag renders as coded; return tags exist both ways | `node scripts/check-seo-routes.mjs` with `SEO_CHECK_BASE` set (it checks robots, sitemap, canonicals, hreflang pairs, redirects) |
| Pages that set no `openGraph` do not inherit `og:url` of the home page from the root layout (`layout.tsx:46`) | Spot-check `og:url` on 5 page types |
| Sitemap has no duplicate or blocked URLs | Same script; also GSC Sitemaps report |
| `/au`, `/nz`, `/ie`, and `/uk/seo-services` return 404 | Fetch |
| Rendered JSON-LD validates | Rich Results Test or schema validator, per template (section 2) |
| Index status of hubs (they show impressions at position 8 to 22, 0 clicks) | GSC URL Inspection, read-only |
| D1 prices equal the visible prices | Compare `/in`, `/pricing` and each JSON-LD price |

## 2. Structured data review

### 2.1 Types emitted and where they are built

| Type | Built in | Emitted on |
|---|---|---|
| `WebSite` (`@id` `/#website`) | `src/data/siteConfig.ts:101` | Every page (layout) |
| `Organization` (`/#organization`) with nested `Person` founder, `ContactPoint`, `PostalAddress`, `OfferCatalog` | `siteConfig.ts:54-99` | Every page (layout) |
| `WebPage` (home, `/in`) | `siteConfig.ts` `buildWebPageSchema` | `/`, `/in` |
| `AboutPage` + `Person` | `siteConfig.ts` `aboutPageSchema`, line 131 | `/about` |
| `ContactPage` + `ContactPoint` | `siteConfig.ts` `contactPageSchema`, line 157 | `/contact` |
| `ProfilePage` + `Person` (founder) | `src/components/seo/seoContent.ts:61-95` | `/about/rahul-reddy-adelli` |
| `BlogPosting` (8 older posts) | `siteConfig.ts` `buildBlogPostingSchema`, line 212 | `/blog/<slug>` |
| `BlogPosting` (58 guides), `CollectionPage` (topic hubs) | `seoContent.ts:61-95` | `/blog/<topic>/<guide>`, `/blog/<topic>` |
| `Service` + `Offer` (price from live list, one service slug) | `siteConfig.ts` `buildServiceSchema`, line 253 | `/service/<slug>` |
| `WebPage` + `Service` + `Offer` + `BreadcrumbList` in one `@graph` | `src/data/IntentLandingPagesData.ts:242` | Intent pages (`/website-development`, `/seo-services`, cost guide, Hyderabad, industries, etc.) |
| `Service` + `Offer` (hub prices, with `UnitPriceSpecification` for monthly) | `src/data/MarketSeo.ts:29-55` | `/ae`, `/us`, `/uk`, `/ca`, `/sg` |
| `OfferCatalog` + `Offer` (India list) | `src/app/(site)/pricing/page.tsx:36` | `/pricing` |
| `CreativeWork` | `siteConfig.ts` `buildCreativeWorkSchema`, line 294 | `/portfolio/<slug>` |
| `FAQPage` | `siteConfig.ts` `buildFAQPageSchema` | Home, hubs, intent pages, service pages, `/faq`, `/pricing`, `/works`, `/industries` |
| `BreadcrumbList` | `siteConfig.ts` `buildBreadcrumbSchema` | Most inner pages |

### 2.2 Consistency with visible content

| Check | Result | Basis |
|---|---|---|
| India prices and currency | Consistent by construction. `/pricing`, intent pages and service pages read `listActiveServices` (the live D1 list) for both the visible price and the `Offer`. No rupee amount is hard-coded in `src/data`, `src/content` or `llms.txt` (grep) | Code read. Live values need the live check |
| Hub prices and currency | Consistent by construction. Visible hub copy and `hubServiceSchema` both read `hubPrices` and `hubCurrency` in `src/content/countryHubs.ts:72-81`. Price is parsed from the display string, so `C$279` becomes 279 CAD | Code read |
| Product list | `Organization.hasOfferCatalog` has the four packages and says "See public prices on the pricing page" (no price). Consistent | `siteConfig.ts:22-47` |
| Founder identity | Mixed. Person name is "Rahul Reddy Adelli" (`siteConfig.ownerName`), but blog posts feed the same `@id` a Person named "Rahul Reddy" (finding F1). `Organization.description` and `WebSite.description` use "Rahul Reddy" (finding F6) | See findings |
| `sameAs` | See 2.3 | |
| Ratings and reviews | None emitted. Clutch shows 0 reviews. Correct | grep |
| Address | `Organization.address` is `PostalAddress` with only `addressLocality: Hyderabad` and `addressCountry: IN` (`siteConfig.ts:76-79`). No street, no postal code, no `LocalBusiness`. Matches "Hyderabad, no office". Acceptable | Code read |
| Area served | Organization and Service say `Worldwide`; contact page lists `Hyderabad, India, Worldwide` (`siteMetadata.ts:39`). Matches the six-market remote offer | Code read |
| Languages | `ContactPoint.availableLanguage` English, Hindi, Telugu (`siteConfig.ts:87,176`). Visible on `/website-and-seo-services-hyderabad` ("English, Hindi or Telugu"). Not seen on other pages | Code read |
| Services outside the four packages | `Organization.knowsAbout` adds WhatsApp auto-replies, conversion optimisation, MVP and app development (`siteConfig.ts:90-96`). These are custom-quote work, not packages. Not wrong, but keep the visible pages saying "custom quote" | Code read |
| FAQ schema equals visible FAQ | Same data object feeds both on hubs (`CountryHubPage.tsx`) and on intent pages. `/` uses `globalFaqs.slice(0, 4)`; `/in` uses `faqItems.slice(0, 4)`. Only the first 4 are in schema | Code read; confirm HomeView shows the same 4 first |
| The word "AI" | Not present in `siteConfig.ts`, `siteMetadata.ts`, `src/content/*`, `llms.txt` route, `src/data/**` or `seo-pages.json` (word-match grep) | grep |

### 2.3 `sameAs` list

| URL | Attached to | Evidence in repo or research | Status |
|---|---|---|---|
| `https://www.instagram.com/reddy.stack/` | Organization | `business-citations.csv`: found, linked from own site, 9 followers | Verified existing (14 Dec research) |
| `https://x.com/reddystack` | Organization | None | Unverified |
| `https://t.me/reddy_stack` | Organization | None | Unverified |
| `https://www.linkedin.com/in/rahulreddyadelli` | Founder Person | Research "founder profile not located" | Unverified; not found by search |
| `https://github.com/AdelliRahulReddy` | Founder Person | None | Unverified |

Not in `sameAs` (good): the `google` and `youtube` entries in `socialLinks` are search-result URLs (`siteMetadata.ts:54,58`), not profiles. Clutch is not linked from the site, so it is not in `sameAs`. Add it only after the profile is corrected.

### 2.4 Findings (no code changed)

| ID | File:line | Issue | Severity | Suggested fix |
|---|---|---|---|---|
| F1 | `src/data/blogPosts/rahulAuthor.ts:4` with `src/data/siteConfig.ts:240-246` | The 8 older posts emit a `BlogPosting` author with `@id` of the founder Person but `name: "Rahul Reddy"`. The same `@id` is named "Rahul Reddy Adelli" in the layout, about and founder pages. Conflicting names for one entity | Medium | After the founder picks a name form, set `rahulAuthor.name` to `siteConfig.ownerName` (or reuse it) |
| F2 | `src/data/siteConfig.ts:237-239` | `BlogPosting.mainEntityOfPage` points to `<url>#webpage`, but no `WebPage` node with that `@id` is emitted on the 8 older post pages. Dangling reference | Low | Use the post URL as `mainEntityOfPage`, as `seoContent.ts:81` does for guides |
| F3 | `src/components/seo/seoContent.ts:61-69` | For guides, the node type is `BlogPosting` but its `@id` ends in `#webpage`. Type and id disagree; the older posts use `#blogposting`. Also no `image` on guides | Low | Use `#blogposting` for guides; add a hero `image` if one exists |
| F4 | `src/data/MarketSeo.ts:28` vs `:43-53` | Comment says "No address, prices or reviews", but the function emits `Offer` prices. The code matches the visible prices; the comment is wrong | Low (comment) | Fix the comment |
| F5 | `src/data/IntentLandingPagesData.ts:273-285` | Intent pages without an `areaServed` default to `"Worldwide"` while their `Offer` prices are the India list in INR (`prices` come from D1). Applies to global pages such as `/website-development` and `/landing-page-development-for-lead-generation`. The pages say rupee prices visibly (confirm). Service pages (`siteConfig.ts:270`) do the same | Low | Set `areaServed: "India"` on pages that show rupee prices only, or confirm the visible text states India pricing |
| F6 | `src/data/siteMetadata.ts:9` | `defaultDescription` ("Rahul Reddy runs ReddyStack Studio...") is the `Organization` and `WebSite` description, so the entity text uses the short name while the Person uses the full one | Low | Follow the founder name decision |
| F7 | `src/app/llms.txt/route.ts:25` | `llms.txt` calls the founder "Rahul Reddy" on the About line and "Rahul Reddy Adelli" on the Founder line (line 32) | Low | Same decision |
| F8 | `src/data/MarketConfig.ts:62` | `marketCurrency` returns USD for every non-India hub (used by form budgets), while hub pages show AED, GBP, CAD, SGD. Not schema, but a visible-currency mismatch inside the form | Check | Confirm how form budget currency is shown on AE, UK, CA, SG |
| F9 | `src/components/views/FounderView.tsx:14` | Founder fact "Works with: Businesses across India" while the site sells in six markets and the schema says Worldwide | Low | Reword at next edit |
| F10 | `src/data/siteConfig.ts:5-13` | Four `sameAs` URLs have no evidence (table 2.3); the LinkedIn founder URL was not found by research | Medium | Founder confirms each profile exists and is his; remove any that does not |
| F11 | `src/app/sitemap.ts:16-18` | Sitemap lists `/community?view=learn` and `?view=stack` (query URLs). They have their own self canonical in `community/page.tsx:35`, so valid, but check they are meant to be indexed | Check | Live check |

No finding blocks release. F1 and F10 are the ones that touch entity trust.

## 3. Answer-engine prompt mapping

Source: `ai-prompts.csv`, 60 prompts, 10 per market (IN, US, UK, CA, AE, SG). Every row says "NOT TESTED in Phase 3" and "PROPOSED OPPORTUNITY". The mapping below is by intent against the pages that exist. It does not show the page text answers the prompt; confirm that when checking.

Platforms to test, per the CSV: ChatGPT; Google AI Overview / AI Mode; Gemini; Perplexity.

| # | Prompt (short) | Best existing page | Gap note |
|---|---|---|---|
| 1 | best website developer in Hyderabad | `/website-and-seo-services-hyderabad` | "Best" cannot be claimed. No proof (0 reviews) |
| 2 | affordable website design, fixed prices, India | `/affordable-website-development`, `/in` | OK |
| 3 | business website cost in India | `/how-much-does-a-website-cost-in-india` | Best-matched page; GSC pos 12.1 |
| 4 | landing page for Google ads, India | `/landing-page-development-for-lead-generation` | OK |
| 5 | best local SEO for small business, India | `/service/seo-local-seo`, `/seo-services` | "Best" and "agency" not claimable |
| 6 | Meta ads, monthly fee, India | `/service/meta-ads`, `/in` | Fee vs ad spend answer to strengthen (plan item 9) |
| 7 | website under 20,000 rupees | `/website-development` | Business website price sits under 20,000 (confirm live) |
| 8 | website and SEO package for startup, India | `/affordable-website-development-for-startups` | OK |
| 9 | which Indian studios publish prices | `/pricing` | No comparison data (pricing study, article 2) |
| 10 | Facebook ads for local business, Hyderabad | `/service/meta-ads`, `/website-and-seo-services-hyderabad` | Hyderabad page is SEO-led |
| 11 | affordable website design, small business (US) | `/us` | |
| 12 | small business SEO packages, monthly price (US) | `/us` | Section wording is a P0 item (A02) |
| 13 | how much should a small business website cost (US) | `/us` FAQ | Gap: no global cost guide (article 1) |
| 14 | best Facebook ads agency, local service (US) | `/us`, `/service/meta-ads` | "Best", "agency" not claimable |
| 15 | landing page design for lead generation (US) | `/us`, `/landing-page-development-for-lead-generation` | Latter is India-priced |
| 16 | offshore web design with transparent pricing (US) | `/us` | Page says remote from Hyderabad; check the wording is explicit |
| 17 | contractor website and local SEO (US) | `/industries/contractors` | Check currency shown on this page |
| 18 | cheap but good local SEO (US) | `/us`, `/service/seo-local-seo` | "Cheap" is a gated word. Use "public price" |
| 19 | web design and SEO package, new business (US) | `/us` | |
| 20 | who manages Meta ads, small budget (US) | `/us`, `/service/meta-ads` | Minimum spend answer is thin |
| 21 | web design packages, small business UK | `/uk` | Title already "Web Design Packages" |
| 22 | affordable SEO packages UK monthly | `/uk` | |
| 23 | Facebook ads for small businesses UK | `/uk` | "agency" not claimable |
| 24 | how much does a website cost UK | `/uk` FAQ | Gap: no global cost guide |
| 25 | local SEO consultant for trades, UK | `/uk`, `/industries/contractors` | Consultant angle; strongest SEO candidate |
| 26 | landing page designer UK price | `/uk` | |
| 27 | best value web designer, startup UK | `/uk` | "Best value" not claimable |
| 28 | outsourced web design with fixed prices UK | `/uk` | |
| 29 | monthly SEO plan, what is included | `/uk`, `/service/seo-local-seo` | Deliverables list to strengthen (A03) |
| 30 | who can run Instagram ads UK | `/uk`, `/service/meta-ads` | Make sure "Instagram" appears with Meta ads |
| 31 | affordable web design Canada | `/ca` | |
| 32 | local SEO Canada monthly price | `/ca` | |
| 33 | Facebook ad management Canada | `/ca` | A02 adds "facebook ads management" wording |
| 34 | website design packages Canada | `/ca` | |
| 35 | how much does a website cost, Canada | `/ca` FAQ | Gap: global cost guide |
| 36 | SEO for small business Canada | `/ca` | "agency" not claimable |
| 37 | landing page design Canada | `/ca` | |
| 38 | web designer for contractors Canada | `/ca`, `/industries/contractors` | |
| 39 | Meta ads, fixed monthly fee, Canada | `/ca` | |
| 40 | website and SEO package Canada | `/ca` | |
| 41 | affordable website design Dubai | `/ae` | City word: hub is country-level; "Dubai" only in FAQ if truthful |
| 42 | website cost in Dubai | `/ae` FAQ | AED range FAQ is P2 |
| 43 | local SEO Dubai price | `/ae` | Weak; no Dubai work |
| 44 | Meta ads, Dubai, monthly fee | `/ae` | |
| 45 | best SEO company UAE | `/ae` | Not claimable |
| 46 | landing page design Dubai | `/ae` | |
| 47 | web development company UAE, fixed price | `/ae` | "Company" not claimable; use studio |
| 48 | outsourced web design for UAE | `/ae` | Remote wording is present in FAQ ("no UAE office") |
| 49 | Instagram ads management Dubai | `/ae` | |
| 50 | website and SEO package UAE | `/ae` | |
| 51 | web design Singapore price | `/sg` | |
| 52 | affordable SEO Singapore | `/sg` | |
| 53 | local SEO for SMEs, Singapore | `/sg` | |
| 54 | Facebook ads, Singapore, monthly fee | `/sg` | |
| 55 | website design Singapore under 1000 | `/sg` | Check S$599 website package shows |
| 56 | landing page design Singapore | `/sg` | |
| 57 | PSG grant website vendor alternatives | `/sg` | Gap: no PSG answer (P2). State plainly that ReddyStack is not a pre-approved vendor unless verified |
| 58 | outsourced web design for Singapore SME | `/sg` | |
| 59 | best digital marketing agency Singapore | None | Not an agency; do not target |
| 60 | Meta ads management Singapore | `/sg` | |

Summary: 59 of 60 map to a hub or a service page; only prompt 59 has no page, and it should not get one because ReddyStack is not an agency. Content gaps: no global cost guide (13, 24, 35, 42), no price comparison (9), no PSG answer (57). Prompts using "best", "agency", "company" or "cheap" (1, 5, 14, 23, 27, 36, 45, 47, 59) must not be answered by claiming those words; use the approved descriptions and public prices. Mapping is by intent only. Whether each page answers its prompt well is not yet checked.

## 4. Citation opportunities and entity consistency

Answer engines tend to repeat what several independent places say. The aim is the same facts everywhere, not volume.

### 4.1 Canonical entity record (from the repo)

| Field | Value | Source |
|---|---|---|
| Name | ReddyStack (Studio) | `siteMetadata.ts:5` |
| Founder | Rahul Reddy Adelli | `siteConfig.ownerName` |
| Phone | +91 70327 84208 | `siteMetadata.ts:33` |
| Email | rahul@reddystack.com | `siteMetadata.ts:32` |
| Location | Hyderabad, India. Remote. No street address | `siteMetadata.ts:35`, `docs/BUSINESS_PROFILE.md` |
| Services | Four packages, rest custom quote | `engagementOffers`, `siteConfig.ts:22` |
| Founded | April 2026 | `FounderView.tsx:13` |

### 4.2 Consistency matrix (14 Dec research and code)

| Place | Name | Founder form | Phone | Email | Location | Services | Issue |
|---|---|---|---|---|---|---|---|
| Site `/contact` | ReddyStack | "Rahul Reddy" (alt: Adelli) | yes | yes | Hyderabad | yes | Name form |
| Site `/about`, founder page | ReddyStack | Rahul Reddy Adelli | yes | yes | Hyderabad | yes | OK |
| `llms.txt` | ReddyStack | both forms | yes | yes | Hyderabad | four packages + guides | F7 |
| Schema (layout) | ReddyStack | Adelli | yes | yes | Hyderabad | four packages + knowsAbout | F1, F6 |
| Clutch | "Reddystack" | Adelli | not listed | n/a | Hyderabad | includes "AI", Google Ads | Fix (plan section 8) |
| GoodFirms | unknown | unknown | unverified, earlier flagged | unknown | unknown | unknown | Owner check |
| Instagram | "ReddyStack \| Digital Marketing" | not shown | not shown | n/a | not shown | Ads, SEO, websites | Wording |
| LinkedIn | none found | none found | n/a | n/a | n/a | n/a | Create/confirm |
| `docs/BUSINESS_PROFILE.md`, `docs/AI_SEO_PLAYBOOK.md` | "Reddystack" | Adelli | yes | yes | Hyderabad | stale (Google Ads, UGC-style) | Internal only; rewrite before reuse |

### 4.3 Citation sources worth earning (all free, all need founder action)

| Source | Why it can help an answer engine | Plan section |
|---|---|---|
| Clutch, GoodFirms, DesignRush, TechBehemoths, Techreviewer | Structured profiles that match "studio with prices" prompts | Authority plan 7 and 8 |
| LinkedIn company and founder pages | Entity confirmation | 7 |
| Crunchbase | Entity record | 7 |
| Original pricing study | A citable page with data. Competitors with many mentions publish original pages | Article 2 |
| Real client reviews on Clutch or Google | Competitors in `ai-visibility.csv` and the Growth doc have 79 to 249 reviews. ReddyStack has 0 | A09 |

## 5. Existing evidence vs unverified visibility

What is measured (`ai-visibility.csv`, Semrush AI Visibility, worldwide, 12 December 2026, SEMRUSH ESTIMATE):

| Domain | Mentions | Citations | Cited pages |
|---|---|---|---|
| reddystack.com | 0 | 0 | 0 |
| digitalgravity.ae | 169 | 166 | 65 |
| verzdesign.com | 137 | 109 | 59 |
| mediaonemarketing.com.sg | 128 | 233 | 173 |
| websites.ca | 78 | 34 | 23 |
| profiletree.com | 60 | 513 | 384 |
| digitalmarketingagency.sg | 38 | 479 | 302 |
| sociolabs.in | 18 | 116 | 70 |
| alakmalak.com | 9 | 20 | 12 |
| ibact.digital | 8 | 76 | 48 |

For reddystack.com, ChatGPT, AI Overview, AI Mode and Gemini are all 0 (source: Semrush Domain Overview, 13 December).

What is not known:

- No answer-engine visibility or citation has been measured as achieved. The only measured figure is zero.
- The 60 prompts were not run. `reddystack_mentioned`, `competitors_mentioned` and `sources_cited` are blank in all 60 rows.
- Semrush counts are modelled estimates, not logs.
- The Phase 3 research reports AI Overviews on 41 of 56 sampled commercial queries and a local pack on 22. That says answer boxes are common on these searches. It does not say ReddyStack appears in them.
- Brand query "reddystack.com" ranks 8.3 in GSC, not 1. This is a sign of a weak entity, an editorial assessment.
- Robots rules, structured data and `llms.txt` describe the site. They do not guarantee crawling, rich results or inclusion in an answer (`docs/AI_SEO_PLAYBOOK.md`).
- One GSC query was a long machine-written prompt, so automated agents do query Google and see ReddyStack pages. This is an observation, not a result.

Do not write "visible in AI answers", "cited by", or any ranking or mention claim anywhere until a dated test log supports it.

## 6. Measurement approach

| Step | What | Cadence | Owner |
|---|---|---|---|
| 1 | Baseline: run the 60 prompts logged out on the four platforms in `ai-prompts.csv`. Record date, region, platform, whether ReddyStack is named, who is named, and sources cited. Fill the blank columns in a copy of the CSV | Once now, then each quarter (A18) | Founder or Codex |
| 2 | Start with 12 prompts (two per market) as a monthly pulse | Monthly | Founder or Codex |
| 3 | Semrush AI Visibility for the domain and the 9 listed competitors | Monthly, same date basis | Codex |
| 4 | GSC: impressions, clicks and position for the India cost cluster, hubs and `/about/rahul-reddy-adelli`; brand query position | Monthly | Codex |
| 5 | Enquiry attribution by country, package, source page (A19) | Monthly | Claude (verify existing build) |
| 6 | Citation hygiene: re-check each listing against section 4.1 | After each listing change, then quarterly | Founder |
| 7 | Technical: `check-seo-routes.mjs` on the release candidate, then rich results test per template | Each release | Claude |

Rules for the log: one run per prompt per day, no personalised accounts, never re-run until a result looks good, keep every run. Treat one mention as noise. Look for a pattern across runs and platforms.

Success markers, in order: (1) profiles consistent; (2) brand query reaches position 1; (3) India cost guide earns clicks; (4) reviews exist; (5) named in test runs. Do not set a target number until the baseline exists.

## 7. Future improvements (all need approval)

1. Decide the founder name form, then fix F1, F6, F7 (one small change).
2. Remove or confirm each unverified `sameAs` link (F10).
3. Fix F2, F3 (schema node types) and F4 (comment). Low risk.
4. Run the live checks in section 1 and file the results.
5. Run the 60-prompt baseline before changing copy, so any later change can be compared.
6. Add a short, plain "who runs ReddyStack and what it sells" fact block to the founder page and `llms.txt`, using the canonical record in 4.1.
7. Corrected Clutch and GoodFirms listings, then LinkedIn and Crunchbase.
8. Case studies and real reviews (A08, A09) before any claim of results.
9. Review country-service routes only after the 28-day recrawl.

## 8. Approvals

| Item | Approver |
|---|---|
| Founder name form; which `sameAs` profiles are real | Founder |
| Code edits F1 to F11 | Codex review, then Claude implements |
| Running the prompt baseline and the live checks | Founder or Codex |
| Listing edits and new profiles | Founder (see content plan, section 13) |
