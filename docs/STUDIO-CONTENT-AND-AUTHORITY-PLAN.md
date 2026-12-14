# Studio content and authority plan

Status: planning draft, 14 December 2026. Nothing here is implemented. No external account, listing, profile or outreach has been touched. All drafts need founder approval before use (see section 12).

Scope: ReddyStack Studio, a founder-led digital studio run by Rahul Reddy Adelli from Hyderabad, India. Four standard packages only (landing page, business website of up to 5 pages, monthly local SEO, Meta ads management). Everything else is a custom quote. Markets: `/`, `/in`, `/ae`, `/us`, `/uk`, `/ca`, `/sg`.

## 1. Evidence and limits

| Source | Used for | Label |
|---|---|---|
| `docs/research/phase-3/claude/*.csv`, `gsc-observations.md` | volumes, GSC, backlinks, citations, AI prompts | SEMRUSH ESTIMATE, SEARCH CONSOLE OBSERVATION |
| `docs/STUDIO-PHASE-3B-KEYWORD-OWNERSHIP.md`, `docs/research/phase-3/claude/phase3b/` (`gap-check.mjs`, `selected.json`; `ranked.json` and `shortlist-all.csv` are regenerated into the ignored `.wrangler/phase3b/`) | 32 supporting, 65 future, gap counts | EDITORIAL ASSESSMENT on saved data |
| `src/data`, `src/content` | which pages exist | read from code |

- Phase 3B is not released yet. A phrase is "selected", not "adopted", until it shows in the rendered page.
- The Semrush gap file is competitor rankings. "ReddyStack not ranking" in it is an inference from 6 known keywords, not a per-query check (Codex review).
- GSC totals: 16 clicks, 1,020 impressions, avg position 23.1 over 3 months. All non-brand queries have 0 clicks.
- Volumes are never added across countries. CPC is compared only inside a market.

## 2. Existing content improvements

Rule: improve what exists, add internal links, answer the buyer question better. No new routes. Paths below were checked against `src/data/seo-pages.json`, `src/data/BlogPostsData.ts` and `src/app/(site)`.

"Today" = commercial links found in the page data. The 8 older posts in `src/data/blogPosts/` keep their text in data; no commercial link was found there, so confirm in the rendered page.

| # | Existing page | Link to (commercial) | Buyer question to answer better | Evidence | Pri |
|---|---|---|---|---|---|
| 1 | `/how-much-does-a-website-cost-in-india` | `/calculator`, `/website-development`, `/landing-page-development-for-lead-generation`, `/pricing` | What does a 1-page vs 5-page site cost in India, and what is not included? Snippet-led title, price table matching `/in` | GSC 188 impr, pos 12.1, 0 clicks; "website cost in india" 480/KD19 | P0 |
| 2 | `/blog/website-development/landing-page-cost-india` | already links 4 pages; add `/in` | Is one page enough for my ads, or do I need five pages? | A01 cluster; "landing page design" IN 4.4K/KD38 | P1 |
| 3 | `/blog/website-development/ecommerce-website-cost-india` | `/contact` | Say plainly: online-store builds are custom quote only | Phase 3B holds ecommerce | P2 |
| 4 | `/blog/seo-local-seo/local-seo-cost-india` | already links `/pricing`, `/seo-services`, `/service/seo-local-seo`, `/website-and-seo-services-hyderabad`; add `/in` | What does a monthly fee buy, and what can no one promise? | local SEO cost cluster; positions 78-95 | P1 |
| 5 | `/blog/seo-local-seo/google-business-profile-optimization-checklist` | `/service/seo-local-seo` (present); add `/blog/seo-local-seo/service-area-business-seo` | Can a business without a shop front have a profile? Eligibility in plain words | GSC 60 impr, pos 64.6 | P1 |
| 6 | `/blog/seo-local-seo/how-to-request-google-reviews` | `/service/seo-local-seo` (present); add `/works` | How do I ask customers for reviews without breaking rules? | "request review google" pos 34, 140 vol (IN) | P2 |
| 7 | `/blog/seo-local-seo/why-website-not-showing-on-google` | add `/seo-services`, `/blog/seo-local-seo/google-search-console-setup` | My site is live but not found: what do I check first? | Existing; links `/service/seo-local-seo` only | P1 |
| 8 | `/blog/seo-local-seo/service-area-business-seo` | add `/industries/contractors` | How do trades without a shop rank locally? | contractor SEO US 1,000/KD27 (supporting) | P1 |
| 9 | `/blog/meta-ads/facebook-ads-cost-india` | has `/in`, `/service/meta-ads`; add `/pricing` | Fee vs ad spend, minimum spend, what the monthly fee covers | GSC 39 impr pos 55.6; "instagram ads cost" IN 1,600/KD49 | P0 |
| 10 | `/blog/meta-ads/facebook-ads-budget-small-business` | has `/service/meta-ads`; add `/blog/meta-ads/facebook-ads-cost-india`, `/pricing` | What is a sensible minimum monthly ad spend? | same cluster | P1 |
| 11 | `/blog/meta-ads/facebook-ads-not-converting` | has `/service/meta-ads`; add `/contact` | Why do my ads get clicks but no enquiries? | GSC "facebook ads not converting" 10 impr, pos 13.3 | P1 |
| 12 | `/blog/how-seo-websites-help-startups-get-better-leads` | `/affordable-website-development-for-startups`, `/website-development` | Landing page or full site first? | GSC 34 impr, pos 8.4 | P1 |
| 13 | `/blog/landing-pages-vs-seo-websites-what-should-you-launch-first` | `/landing-page-development-for-lead-generation`, `/website-development` | Which one should I buy first, by budget? | same | P1 |
| 14 | `/blog/website-development/website-development-brief-template` | `/contact` (add a short "send this brief" line) | What do I tell a developer before asking for a quote? | Phase 3 plan: checklist feeds enquiry form | P2 |
| 15 | `/about/rahul-reddy-adelli` | `/works`, `/portfolio/kalyamram`, `/portfolio/reelsxpress` | Who will do my work, and what has been built? Use one name form (section 8) | GSC 83 impr, pos 7.6 | P1 |
| 16 | `/portfolio/kalyamram`, `/portfolio/reelsxpress` | `/website-development`, `/landing-page-development-for-lead-generation` | Problem, what was built, outcome only if verified | A08 | P1 |

Hub pages (`/us`, `/uk`, `/ca`, `/ae`, `/sg`) are improved inside the hub, not by new pages (A02, P0 rows in `content-opportunities.csv`): package wording ("seo packages", "small business seo", "facebook ads management" beside "Meta ads management"), a fee-vs-ad-spend FAQ, and honest "what is included" lists.

Leave alone: the Google Ads, ad creative and UGC-style guides. They draw impressions (GSC takeaway 4) but are off the four packages. Do not expand them. Do not add the word "AI" to any of them.

## 3. New supporting articles

None were created in this sprint. Recommended future articles, at most three. Each needs founder approval first.

| # | Article | Buyer question | Evidence | Owner service | Why no page serves it | Cannibalisation check |
|---|---|---|---|---|---|---|
| 1 | One global "How much does a website cost" guide with market sections (US, UK, CA, AE, SG) | What should a small business pay in my currency, and what is a fair range? | US "how much does a website cost" 2.9K/KD41; UK 1.3K/KD5; CA 170/KD25; AE 30. Phase 3B supporting: "average cost of website design for small business" US 1,000/KD35, UK 390/KD4. Proposed A10 | `/website-development` (and hubs) | Only the India guide exists, in rupees. Hubs hold a short FAQ at most | Medium. Must not repeat `/how-much-does-a-website-cost-in-india` or hub FAQs. One page, no country copies. Hubs link to it; it links back to hub prices |
| 2 | Original pricing study: what small studios publish for websites, SEO and Meta ads in six markets | Is a published price normal, and what range do others show? | `competitors.csv` published_pricing column; few competitors publish fixed local prices (Growth doc); A11; also a linkable asset (section 7) | `/pricing` | No comparison data on site | Low. Different intent (research). Needs approval to publish competitor ranges, anonymised, with method |
| 3 | What an independent SEO consultant does each month (UK buyer view) | Consultant or package: what do I get for the monthly fee? | UK "seo consultant" 8,100/KD26 (strongest future candidate); "freelance seo consultant" 2,900/KD50 | `/uk` SEO section, `/service/seo-local-seo` | `/uk` has one SEO section; no consultant-angle page | High. Do this only if `/uk` does not rank after the Phase 3B recrawl (28 days). Prefer a hub section first. Hold otherwise |

Considered and rejected: "Instagram ads cost India" (covered by item 9 in section 2), contractor SEO (owned by `/industries/contractors`), small business website checklist (covered by the brief template and launch checklist), website maintenance (held until sold as a quote item, A22).

## 4. Remaining content opportunities

### 4.1 The 32 supporting content opportunities (Phase 3B)

Method: "how much", "average" and cost-of-ad-spend questions. By market: IN 9, CA 7, US 6, SG 4, UK 3, AE 3. By owner: `/ca` 7, `/how-much-does-a-website-cost-in-india` 6, `/us` 6, `/sg` 4, `/uk` 3, `/ae` 3, `/service/meta-ads` 2, `/website-development` 1.

| Theme | Count (approx) | Examples (vol/KD) | Recommendation |
|---|---|---|---|
| India website cost wording | 6 | "website creation cost in india" 880/18; "website making cost in india" 720/25; "how much a website cost in india" 110/18 | Answer inside guide item 1. No new page |
| Website cost, US/UK/CA/SG/AE | about 12 | US "average cost of website design for small business" 1,000/35; UK 390/4; CA 110/39; SG "website creation cost" 140/45 | One global guide (article 1), plus a short FAQ on each hub |
| SEO cost, CA/SG/AE | about 8 | "how much does seo cost for a small business" CA 20; AE "how much seo services cost" 30 | Hub FAQ only. Volumes are small |
| Contractor SEO | 4 | US "seo company for contractors" 1,000/27; "seo services for contractors" 720/27; CA 70/11; UK "seo services for tradesmen" 110/13 | `/industries/contractors` owns it. Link from hubs. No city pages |
| Meta ads cost | 2 | IN "instagram ads cost" 1,600/49; "instagram ads price" 110/43 | Improve `/blog/meta-ads/facebook-ads-cost-india` and `/service/meta-ads` (item 9) |
| E-commerce cost | 1 | IN "e commerce website making cost in india" 170/22 | Custom quote only. Note in item 3, no new page |

The remaining 65 "future market opportunities" are US 32, CA 14, UK 11, AE 6, SG 2. They are KD 45 and above where one hub section is unlikely to rank. Theme: web design and SEO agency/consultant terms (UK "web design agency" 12,100/57; SG 5,400/54; AE "seo services in dubai" 4,400/50; CA "web design agency" 3,600/74). Recommendation: do nothing now. Review after the 28-day recrawl. Never write "agency" on the site; ReddyStack is not one (use the approved descriptions).

### 4.2 Competitor gaps (445 records)

`keyword-gap.csv`: 445 competitor-ranking records. By market: UK 121, US 93, SG 86, IN 58, CA 48, AE 39. By service: business website 181, SEO 167, adjacent digital marketing 86, Meta ads 9, lead generation 2. Research priority: HOLD 271, P2 69, P1 53, P3 43, P0 9.

With the country-aware match (`gap-check.mjs`): 41 records fall in a commercial cluster (website services 25, SEO 11, website price 3, local SEO 2; markets AE 14, IN 11, SG 10, UK 4, CA 1, US 1). Of those, 18 reach the keyword pool. The earlier 67/33 figures were wrong (country-blind). Label ReddyStack position "unknown", not "not ranking".

The 18 market-matched records, by theme:

| Theme | Records | Example (competitor, rank) | Recommendation |
|---|---|---|---|
| Web development/design company or agency, UAE | 6 | "web development company dubai" (digitalgravity.ae #1) | Not now. Agency wording is not truthful. UAE evidence is weak (no Dubai work). Hub copy says remote studio |
| Web design company, Singapore | 3 | "web design and development company" (verzdesign.com #2) | Not now. Same reason |
| Web development services/company, India | 3 | "website development services india" (weblinkindia.net #7) | `/website-development` already owns "website development services". Keep as a variation. Do not chase "company" |
| Local SEO, UK | 3 | "local seo agency uk" (localseoservicesuk.co.uk #1) | Candidate for the `/uk` local SEO section using "independent local SEO consultant" wording |
| SEO consultant services, UK | 1 | "consultant seo services" (cloudswitched.com #9) | Same as article 3 |
| Website design cost, UAE | 2 | "website design cost in dubai" (element8.ae #4) | Add AED ranges to `/ae` FAQ (P2) |

The other 23 in-cluster gap records were gated out (place names, "near me", superlatives, held offers).

## 5. Future country-service opportunities (assessment only)

No routes. `src/data/MarketConfig.ts` keeps `page: false` for every hub service, so `/uk/<service>` returns 404. Not recommended: Australia, New Zealand, Ireland, city pages, or six near-copies of one service page (A07).

| Candidate | Search intent | Country evidence | Differentiation | Commercial value | Cannibalisation | View |
|---|---|---|---|---|---|---|
| UK SEO | "seo consultant", packages, local SEO | 94 UK SEO rows; "seo consultant" 8,100/KD26; median KD 32; GSC `/uk` 38 impr, pos 50.8 | Strong: independent-consultant angle differs from the India package page | High (CPC about 9 to 14 GBP) | Low against `/seo-services`; medium against the `/uk` section | Strongest. Second step after article 3 |
| US SEO and local SEO | packages, small business, Maps | 90 SEO and 42 local SEO rows; median KD 27 to 33; GSC `/us` 261 impr, avg pos 23.4 for the country | Strong: package and Maps angle in USD | High (CPC about 14 to 27 USD) | Medium. The `/us` section would compete | Second |
| US website services | design, cost | 104 rows, median KD 35 | Medium | High | Medium | After SEO |
| CA SEO | packages, local | 90 rows, median KD 32 | Medium | Medium | Low | Later |
| AE SEO and web design | "seo services in dubai" 4,400/KD50 | Agency homepages rank; GSC `/ae` 19 impr | Weak without local proof | Medium | Low | Not until real Dubai work exists |
| SG all | web design KD 39 to 54 | `/sg` 21 impr, pos 17 | Weak | Medium | Low | Not yet |

Gate before any route is built: re-sample the SERP, confirm the hub section alone does not rank after the 28-day recrawl, and get written founder approval. Conversion data (enquiry attribution, A19) should come first.

## 6. Authority principles

- Earn links and listings that a real buyer could find and trust. Quality over count.
- No PBNs, no paid links, no link swaps, no bulk directory submissions, no "guest post" sellers.
- Use the same name, phone, email, location and service description everywhere (section 9).
- Do not disavow on toxicity labels alone (A15). Monitor only.
- Current profile (SEMRUSH ESTIMATE, 13 Dec): 224 referring domains, 271 backlinks, Authority Score 2. 220 of 224 domains are AS 0 to 10. About 210 of 271 backlinks carry link-selling anchors. They are unsolicited. These are not proof of harm, and low authority alone is not a reason to reject a source.

## 7. Backlink prospects (prioritised)

Source: `backlink-prospects.csv` (20 ranked), `directory-prospects-web.csv`, `backlink-analysis.csv` (309 gap domains; 23 match 4 of 5 competitors). Competitor match counts are Semrush estimates. Eligibility and cost are from the directory web check and are "not stated" where the page did not say.

Scoring: relevance (R), legitimacy (L), market (M), eligibility, cost, effort, spam risk, value (V). H/M/L.

| Pri | Domain | R | L | Market | Eligibility / cost | Effort | Spam risk | Value | Destination page | Note |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | clutch.co | H | H | All | Profile exists. Basic free; Verified USD 499/yr (optional). Reviews need real clients | Low | Low | H | `/` or `/about` | Correct first (section 8). Do not buy Verified without a decision |
| 2 | goodfirms.co | H | H | All | Free basic | Low | Low | M | `/` | Owner checks login; phone consistency (section 8) |
| 3 | designrush.com | H | M | US, UK, AE | Free listing terms unconfirmed; sponsorship is paid | Low | Low; pay-to-rank sections | M | `/` | Free listing only |
| 4 | techbehemoths.com | H | M | All | Free basic; 403 on check | Low | Low | M | `/` | Matches 3 of 4 Asia-ME/offshore competitors |
| 5 | techreviewer.co | M | M | US, IN | Free basic (verify) | Low | Low | M | `/` | |
| 6 | linkedin.com (company page + founder) | H | H | All | Free; created by the founder's own account | Low | Low | M | `/`, `/about/rahul-reddy-adelli` | No company page found; founder profile not located |
| 7 | crunchbase.com | M | H | All | Free basic; often nofollow | Low | Low | L-M | `/` | Real Hyderabad location only |
| 8 | behance.net | M | H | All | Free | Medium | Low | M | `/portfolio/kalyamram`, `/portfolio/reelsxpress` | Only real projects, labelled as in the portfolio |
| 9 | provenexpert.com | M | M | UK, EU, AE | Free tier (verify) | Low | Low | L-M | `/` | Only after real client reviews exist |
| 10 | Own pricing study, pitched to small-business newsletters and editors | H | H | All | Free; needs article 2 | High | Low | H | study page | Earned link; see template B |
| 11 | sulekha.com | L | M | IN | Free listing with +91 mobile; paid leads | Low | Low | L | `/in` | Do not buy leads without a decision |
| 12 | topdevelopers.co, superbcompanies.com, semfirms.com, vendry.io | M | L-M | Mixed | Free basic (verify); paid placement exists | Medium | Medium; pay-to-rank | L | `/` | Optional, after 1-9 |
| 13 | producthunt.com | L | H | Global | Free | Medium | Low | L | `/calculator` | Only for a genuine launch of the cost calculator |
| 14 | medium.com, hashnode.dev (republish with canonical) | M | H | All | Free | Medium | Low; nofollow | L | study page | Republish only original work, canonical to reddystack.com |
| 15 | getlisteduae.com, freelistingindia.in | L | L-M | AE, IN | Free (verify) | Low | Medium | L | `/ae`, `/in` | List as an India-based studio serving UAE clients. No UAE address or office |
| 16 | Google Business Profile | H (India local) | H | IN | Only if eligible (below) | Medium | High if rules broken | H | `/in` | Founder decision |

Hold or avoid:

| Source | Reason |
|---|---|
| topseos.com, 10seos.com | Pay-to-rank lists. Hold unless a free inclusion route is confirmed |
| sitelike.org, siteprice.org, video-bookmark.com, backlinkhouse.com, buyrankbacklinks.com, wayranks.com and other domains marked "spam/scraper pattern" in `backlink-analysis.csv` (13) | Scraper or link-selling pattern. Do not seek these. Do not disavow either (A15) |
| apsense.com, linkcentre.com, tntcode.com, funadvice.com and similar "review manually" domains with off-topic categories | Off-topic or adult categories. Do not pursue |
| 69 domains marked platform/mega-site (profile or UGC link only), such as yahoo.com, amazonaws.com | High authority but not a real endorsement. Skip |
| shopify.com, webflow.com partner programs | Only if ReddyStack builds on those platforms. It builds on Next.js. Skip |
| t-hub.co | Startup incubator; a services studio may not qualify |
| Google Partners | Needs managed Google Ads spend. Not a package. Skip |

Google Business Profile: `docs/BUSINESS_PROFILE.md` records that creation is on hold because delivery is online with no customer-facing office. Google requires a real location customers can visit, or a business that travels to customers (service-area, address hidden). Virtual offices and P.O. boxes are not allowed. Do not create a profile unless the founder confirms in-person service and a verifiable Hyderabad address.

## 8. Citation corrections (flag only, no edits made)

Source: `business-citations.csv`, checked 14 December 2026. Correct values are the site values: ReddyStack, +91 70327 84208, rahul@reddystack.com, Hyderabad, India.

| # | Platform | Evidence row | Issue | Correction needed | Who |
|---|---|---|---|---|---|
| 1 | GoodFirms | row "GoodFirms": found = no; profile fetch HTTP 403; search found no listing; evidence class "blocked-403 plus search-no-results (unverified, not proof of absence)" | An earlier check flagged a phone ending 2577 (also in A13 and prospect rank 7). Not confirmed or cleared. No evidence in the repo of any GoodFirms profile | Owner logs in, or searches manually. If a profile exists, set phone to +91 70327 84208, set name ReddyStack, and note the founder name form shown | Founder |
| 2 | Clutch | row "Clutch": services text "Website development, SEO and local SEO, Google Ads and Meta Ads management, ad creatives, AI UGC-style videos" | Contains the word "AI". Lists services that are not standard packages. Name shown as "Reddystack". Pricing "Undisclosed" while the site publishes prices. No phone | Remove "AI" wording. List the four packages; say other work is a custom quote. Set name to ReddyStack. Consider adding published starting prices and the phone. Keep "ad spend billed separately" (accurate) | Founder |
| 3 | Own site (reference row) | row "ReddyStack own site": founder shown as "Rahul Reddy" and "Rahul Reddy Adelli" | Name inconsistent on the owner's own pages. In code: `src/app/llms.txt/route.ts:25`, `src/data/blogPosts/rahulAuthor.ts:4`, `src/data/siteMetadata.ts:9`, `src/components/views/AboutView.tsx:31`, `src/components/home/HomeHero.tsx:67`, hub FAQs in `src/content/countryHubs.ts` | Founder picks one canonical form. Suggested: "Rahul Reddy Adelli" in full everywhere; "Rahul" only in running text | Founder, then engineer |
| 4 | Instagram | row "Instagram": display name "ReddyStack \| Digital Marketing"; no location or phone shown | "Digital Marketing" is not an approved description | Optional: rename to founder-led digital studio wording; add Hyderabad and the contact button | Founder |
| 5 | LinkedIn | rows "LinkedIn company" and "LinkedIn founder": no page found | The site's schema lists `linkedin.com/in/rahulreddyadelli` as the founder profile. The research could not locate it | Founder confirms the URL, or removes it from schema (see search doc) | Founder |
| 6 | Internal docs | `docs/BUSINESS_PROFILE.md:17,22,24`; `docs/AI_SEO_PLAYBOOK.md:7` | Stale: lead with Google Ads and "AI UGC-style" services, spell "Reddystack". Do not copy their description into any listing | Rewrite from the approved description (section 10) | Engineer, after approval |
| 7 | Research counts | `ai-visibility.csv` vs `prioritized-actions.csv` A17 | A17 says competitors have "9-169" mentions; the CSV shows 8 (ibact.digital) to 169 (digitalgravity.ae) | Use 8 to 169 | Engineer |
| 8 | Founder fact | `src/components/views/FounderView.tsx:14` | "Works with: Businesses across India" while hubs sell in six markets | Reword when the site is next edited | Engineer |

Not checked: Facebook page (not directly checked), Bing Places (unreadable), Sortlist, The Manifest, UpCity, DesignRush (no result), Justdial, IndiaMART.

## 9. Business directory opportunities

Only real-business listings that fit a founder-led remote studio. One listing per platform. Same details each time.

| Priority | Directory | Fit | Cost | Needs | Decision |
|---|---|---|---|---|---|
| 1 | Clutch (correct existing) | B2B studio directory | Free basic | Login | Founder |
| 2 | GoodFirms (check/correct) | B2B | Free | Login | Founder |
| 3 | LinkedIn company page | Entity anchor, free | Free | Founder account | Founder |
| 4 | DesignRush, TechBehemoths, Techreviewer | B2B | Free basic (verify) | Submission form | Founder |
| 5 | Crunchbase | Entity anchor | Free basic | Account | Founder |
| 6 | Sulekha | India local | Free; paid leads | +91 mobile | Founder; no lead spend |
| 7 | Google Business Profile | India local | Free | Eligibility (section 7) | Founder |
| 8 | Bing Places | Same rules as Google (unverified) | Free | Eligibility | Founder |
| Skip | Justdial, IndiaMART | Consumer or product marketplaces; weak fit for services; sales calls | | | |

## 10. Draft descriptions (for approval; not published anywhere)

Facts used only: founder-led, Hyderabad, remote, four packages, ad spend paid to Meta by the client, everything else custom quote. Re-check live prices before use.

Short (about 160 characters):

> ReddyStack Studio is a founder-led digital studio in Hyderabad, India. Rahul Reddy Adelli builds websites and runs local SEO and Meta ads for small businesses.

Long:

> ReddyStack Studio is a founder-led digital studio run by Rahul Reddy Adelli, working remotely from Hyderabad, India. It works as an independent website developer, website designer, SEO consultant, local SEO specialist and Meta ads management provider for small businesses in India, the UAE, the US, the UK, Canada and Singapore.
>
> Four standard packages have public prices: a landing page, a business website of up to five pages, monthly local SEO, and monthly Meta ads management. The Meta ads fee covers campaign setup, standard ad images, weekly optimisation and a weekly written report. Ad spend is paid by the client directly to Meta. Filming, complex video, paid assets and extra scope are quoted separately. Anything else is a custom quote.
>
> Phone and WhatsApp: +91 70327 84208. Email: rahul@reddystack.com. Website: https://www.reddystack.com

Rules: no "agency", no team, office, award, rating, review, client count, results or years-of-experience claims. No "AI". No address beyond "Hyderabad, India".

## 11. Draft outreach templates (not sent)

A. Directory profile correction (to a directory's support, if there is no edit form)

> Subject: Please update the ReddyStack Studio profile
>
> Hello, I run ReddyStack Studio, listed on your site. Please update the listing: name "ReddyStack", phone +91 70327 84208, services "websites, local SEO and Meta ads management", location "Hyderabad, India". The full description is below. Thank you.
> Rahul Reddy Adelli, ReddyStack Studio, https://www.reddystack.com

B. Pitch for the pricing study (only after the study is published and approved)

> Subject: Published prices for small-business websites and ads in six markets
>
> Hello [name], I looked at what small studios publish for website, SEO and Meta ads pricing in India, the UAE, the US, the UK, Canada and Singapore. The ranges and the method are here: [URL]. Most studios publish no price. If it is useful for your readers, you are welcome to link to it. I can answer questions on the method.
> Rahul Reddy Adelli, ReddyStack Studio, Hyderabad

C. Review request to a real client (founder sends personally; no incentive)

> Hi [client first name], thank you for working with me on [project]. If you are happy to, a short honest review on [Clutch/Google] would help other business owners. It takes about three minutes: [link]. Any feedback, good or critical, is welcome.
> Rahul

## 12. Recommended order

1. Founder confirms the canonical name form, and which listing logins exist (GoodFirms, Clutch, LinkedIn).
2. Correct Clutch; check GoodFirms (section 8). Prepare text only; the founder submits.
3. Release Phase 3A.1/3B hub and guide wording; recheck after 28 days.
4. Section 2 items 1, 9, 4, 5 first (internal links and answers; no new routes).
5. Create the LinkedIn company page and free B2B listings (priority 3 to 5 in section 9).
6. Turn the two portfolio projects into short case studies (A08); ask real clients for reviews (template C).
7. Article 1 (global cost guide), then article 2 (pricing study) after approval; pitch it (template B).
8. Review GSC and enquiry attribution monthly (A19). Only then consider a UK SEO route.

## 13. Approvals needed

| Approval | From | Needed for |
|---|---|---|
| Canonical founder name form | Founder | `llms.txt`, schema author, all listings |
| Edit/login access to Clutch and GoodFirms, and the corrections in section 8 | Founder | Citation fixes |
| Creating LinkedIn, Crunchbase and other listing accounts | Founder | Section 9 |
| Google Business Profile eligibility and a verifiable address | Founder | Section 7 |
| Publishing prices (starting prices on Clutch) | Founder | Listing text |
| New article 1 (global cost guide) and article 2 (pricing study, competitor ranges) | Founder | Section 3 |
| Any country-service route | Founder, with Codex review | Section 5 |
| Review requests to named clients | Founder | Template C |
| Any paid placement, Verified tier (USD 499/yr), paid leads | Founder | Not recommended now |
| Code edits to llms.txt, author name, hubs, internal links | Codex/lead engineer | Sections 2 and 8 |
