# Studio Phase 3B: conversion audit

**Status, 14 December 2026: implemented in the launch candidate (not committed, not deployed).** The audit below was written read-only against the Phase 3A.1 candidate. The table that follows records what the launch candidate actually changed, so a reviewer can check each finding against the code. Codex decisions A to G (launch brief, section 7) replaced the open questions in the original audit.

## What was implemented

| # | Finding | Implemented | Where |
|---|---|---|---|
| 1 | Global homepage has no price or country choice | The global hero links to "Prices for your country, in your currency ↘" (`#local-pricing`). No price is shown on `/`, so no global price is implied. The global service cards say "Priced per country". | `HomeHero.tsx`, `HomeView.tsx` |
| 2 | Contact budgets | A native select, "Show budgets for", with India — INR, United Arab Emirates — AED, United States — USD, United Kingdom — GBP, Canada — CAD, Singapore — SGD. It is shown to every visitor. It starts on the intended market (the last hub viewed in this visit, `rs-market`), else on "Choose a market (rupees shown)". An explicit choice is sent as `attribution.market` and remembered; first-touch landing page, channel and UTMs are untouched. A budget not offered in the new currency is cleared; services and written details are kept. | `ContactForm.tsx`, `attribution.ts`, `AttributionCapture.tsx`, `PhoneActionBar.tsx`, `contactOptions.ts` |
| 2a | `/ → /us → /service/meta-ads → contact` showed rupees | Fixed: the `/us` visit is stored as the intended market and the form opens on USD. Tested with real clicks in `scripts/check-browser.mjs`. | as above |
| 3 | Meta ads body contradicted the offer | Rewritten to decision C: setup, standard ad images, weekly optimisation, weekly written report; ad spend paid to Meta; filming, complex video, paid assets and out-of-scope work quoted in writing. No quantities. New sections "What the Facebook ads management fee covers" and "Where the ads send people". | `serviceDetailData/adManagement.ts` (Meta entry only) |
| 4 | "Zero Retainer Lock-in" undefined | Replaced by "Written Scope & Pricing" (decision A). `/pricing` gains "Before you compare: what a website price includes". No cancellation promise. | `homeSections.ts`, `PricingView.tsx` |
| 5 | Timelines hard-coded or missing | A `{delivery:<slug>}` token reads `services.delivery_time` from D1. A sentence whose token is empty is dropped (decision G). Hard-coded timelines were removed from the homepage promise, the default FAQ and the landing page copy. | `priceText.ts` (+ test), `homeSections.ts`, `plainOffer.ts`, `websiteBudgets.ts`, `websitePlanning.ts` |
| 5a | Rupee prices typed in copy | The default FAQ and the `/in` meta description now use `{price:<slug>}` tokens from D1. | `plainOffer.ts`, `siteMetadata.ts`, `in/page.tsx`, `faq/page.tsx` |
| 6 | `/website-development` FAQ repeated the affordable page | Replaced by timeline, "what do I supply and what is handed over", and a short affordable answer with a link. Process steps made concrete. | `websiteBudgets.ts` |
| 7 | `/seo-services` and `/service/seo-local-seo` overlap | Roles separated: `/seo-services` is the monthly package and who it suits; the local page covers Business Profile, Maps, what the owner provides, what stays theirs, what is never promised and how enquiries are counted. | `startupWebsites.ts`, `searchServices.ts` |
| 8 | Hub phrases | Added to hub FAQs in natural wording (US, UK, CA, AE, SG). No new routes. | `countryHubs.ts`, `hubFocus.ts` |
| 9 | Landing page | Facebook/Instagram ad fit, "when is a landing page enough", timeline from D1. | `websitePlanning.ts` |
| 11 | `/affordable-website-development` | "Low-cost website design works when the scope is small…" | `websiteBudgets.ts` |
| 12 | `/calculator` | Title "Website Cost Calculator for India, in Rupees"; intro sentence; link to country prices. No logic change. | `siteMetadata.ts`, `calculator/page.tsx` |
| 13 | Cost guide | One sentence with "website building cost in India" and "website development costs". Title, H1 unchanged. | `websitePlanning.ts` |
| 14 | `/pricing` | Sub-line "Website design pricing, SEO and Meta ads fees for India, all public." H1 unchanged. | `PricingView.tsx` |
| — | Analytics market consistency | The homepage form now reports the same market as the server record (`enquiryMarket`). | `HomeEnquiryForm.tsx` |
| — | Founder schema | Every Person node with the founder `@id` now carries the same name. | `siteConfig.ts` |

**Not changed, by decision:** finding 10 (`/industries/dentists` stays, decision B); the homepage website card stays one link, because a second link inside a card link is invalid HTML, and the landing page is one click further from `/website-development`, `/service` and `/pricing`; `/uk` links to `/industries/contractors` rather than a service page.

---

## Original audit (read-only, before implementation)


**Status.** Revised draft, 14 December 2026. This audit is read-only.

**Pages read.** A private copy of the Phase 3A.1 candidate, served on port 8795.
- It runs on the working tree at `0490b61`, which already includes the bento redesign.
- It uses local D1 fixtures.

**Evidence** (generated into the ignored `.wrangler/phase3b/`; the scripts are in `docs/research/phase-3/claude/phase3b/`):
- `pages-before/`: text extracts of the pages.
- `shots/`: screenshots.
- `market-journeys.json`: the contact journeys tested in a real browser.

**Fixture limit.** The local price fixtures have no service descriptions. Production `/pricing` shows the inclusions and the "Ready in" times (I read it once, as a public page). The supported timelines are:
- Landing page: 5 to 7 days.
- Business website: 2 to 3 weeks.

## Correction: contact budgets

My first draft said the contact form shows rupees only. **That was wrong.**
- I had read the server-rendered default, not the form after it loads in the browser.
- `ContactForm` picks the budget bands from `budgetHub(enquiryMarket(readAttribution(), sourcePage))`, and `hubBudgetOptions` covers USD, GBP, AED, CAD and SGD.
- The market comes from the page that sent the visitor to contact. If that page has no market, it comes from the first page of the visit. The stored attribution never holds a market.

Journeys tested in a real browser (`market-journeys.mjs`, nothing submitted):

| Journey | Budgets shown | Correct? |
|---|---|---|
| Direct to `/contact` (typed URL, bookmark, Google profile link) | ₹ only, with no way to change | **No.** An international visitor has no choice |
| Direct to `/contact?source=/` | ₹ | **No**, same reason |
| `/us` hub CTA | $ | Yes |
| `/us` first, then `/service/meta-ads`, then its CTA | $ (from the first page) | Yes |
| `/` first, then `/us`, then `/service/meta-ads`, then its CTA | ₹ | **No.** The visitor read US prices, but the global service page has no market and the first page was `/` |
| `/us` first, then `/uk`, then the hub CTA | £ (from the UK page) | Yes: the intended offer market wins and the first page stays recorded |
| `/uk` first, then `/in`, then `/website-development`, then its CTA | £ | Debatable. This is a rare path, and £ is not wrong |
| `/uk` first, then the header contact link | £ | Yes |

**Proposed fix.** This is the smallest explicit change that solves both reproduced journeys.
- **When it appears.** Only when `enquiryMarket(...)` returns no market. That covers both failing journeys, which resolve to an empty market. Visitors whose market is already known see no change, which matches Codex's "direct contact visitors only".
- **What it is.** A native `<select>` labelled "Show budgets in", with ₹ (India), $ (US), £ (UK), AED (UAE), C$ (Canada) and S$ (Singapore). It starts on ₹, which is today's behaviour.
- **What it changes.** Only the displayed bands, and so the budget title that is sent. The API already accepts every title (`contactBudgetTitles`). Switching currency clears any band already picked.
- **What it keeps.** First-touch `landing_page`, `source_page`, the attribution logic and the backend are unchanged. No IP lookup and no new required field.
- **Open question for Codex (doc C, decision 3).** When the visitor picks a currency, should the form also send that choice as `market`? `sanitizeAttribution` already treats a sent `market` as "an explicit choice" of intended market. It would only fill a market that is otherwise empty, never override one. Without it, exactly these leads arrive with a blank market, which weakens the by-market part of the measurement plan.
- **Tests.**
  - A unit test for the empty-market condition and the option mapping.
  - A rendered check of the two failing journeys.
  - A rerun of the Phase 3A.1 mocked CTA checks, to show known-market visitors are unaffected.

## What works (keep)

- Every service page has the same first screen:
  - the H1;
  - a price line;
  - "Get a price for this", which opens `/contact` with the right service preselected (`website`, `seo`, `meta-ads`, `landing-page-basic`) and the source page recorded;
  - the "Outside India? See prices in…" row.
- The hub CTAs carry `source=/<hub>`, and their budgets match the hub's currency.
- The fee and the ad spend are separated wherever Meta ads appear.
- Ownership:
  - the domain, website and ad accounts stay in the client's name;
  - Meta access is given through permissions, never by sharing passwords.
- The contact form:
  - only a name and one contact method are required;
  - it has a honeypot and a challenge;
  - it warns against sending passwords;
  - it explains "What happens next".
- SEO honesty: "4 to 8 weeks" for first movement, and no ranking guarantee.

## Findings and planned changes

| # | Page | Observed | Planned change (smallest) |
|---|---|---|---|
| 1 | `/` (global) first screen | It shows what Studio does, the founder and the CTAs, but no price and no country choice. The hero already shows "Landing pages from {price}" on the hubs (`startingPrice`), but the global variant passes nothing. | Add one line under the H1, in the same style as the hubs: "Landing pages from ₹5,999 in India · prices in your currency ↘", linking to `#local-pricing`. The price comes from D1 (`landing-page-basic`), never hard-coded. The H1, layout, motion and enquiry flow do not change. |
| 2 | `/contact` | See the correction above. | The "Show budgets in" select. |
| 3 | `/service/meta-ads` | The body contradicts the approved offer (PRD.md, `countryHubs.ts`, `plainOffer.ts`, `hubFocus.ts`, `siteConfig.ts`): "Creative production … separate unless included", "supplied or commissioned creative", "review … at agreed intervals", "Ongoing optimisation, new creative … require an agreed scope", and the FAQ line "any extra creative production is quoted on its own". | Rewrite only those lines in `src/data/serviceDetailData/adManagement.ts` (Meta entry; the Google Ads entry stays as it is). Wording is below. |
| 4 | `/pricing` | The page does not say what renews or what is billed monthly against one-time. The homepage marquee says "Zero Retainer Lock-in", but nothing in PRD.md, RULES.md, the terms or the revision and cancellation page defines this. Those pages leave cancellation to the written agreement. | Add a short "Before you compare" list using only published facts: one-time against monthly; domain and hosting renew with your provider, in your name; ad spend goes to Meta; more pages, booking or online payments are a written custom quote; prices outside India are on the country pages. **No cancellation promise.** Flag "Zero Retainer Lock-in" for the founder (decision 1 in doc C). It stays unchanged until then. |
| 5 | `/website-development` | No timeline. Production says "Ready in: 2-3 weeks" for the business website and 5 to 7 days for a landing page, and the homepage already says "full sites in 2 to 3 weeks". The intro and the process steps are generic. | Show the timeline from the D1 field `services.delivery_time`, through a `{delivery:<slug>}` token beside `{price:<slug>}` in `priceText.ts`. **It is never hard-coded**, because every number is an admin setting. If the field is empty, the sentence is dropped, in the same way `pricedRows` drops rows without a price. The local fixture needs `delivery_time` filled to verify this. That goes only in the isolated copy's local D1, never production. Make the three process steps concrete (pages agreed, build and review, launch checks with the enquiry test). Add "hire website developer" and "website design and development services". Keep the H1. |
| 6 | `/website-development` FAQ | The "affordable" answer repeats the affordable page. | Shorten it and link to `/affordable-website-development`. |
| 7 | `/seo-services` and `/service/seo-local-seo` | Both are ₹9,999 a month. Both answer "local SEO for my city". | **`/seo-services`** keeps the role "the monthly SEO package: price, what one month includes, who it suits". Its local FAQ points to the local page. It takes "seo company in india" (as "founder-led studio, not an SEO company with account managers"), "seo services india", "on page seo services" and "seo consulting services india". **`/service/seo-local-seo`** keeps the role "Google Business Profile, Maps and service areas". It adds what the owner provides (photos, service list, review requests to real customers), what is never promised (a map-pack position or a review count), that Google Business Profile and Search Console stay in the owner's name and are free, and how enquiries are counted (forms counted, calls confirmed with you, taps listed apart). It takes "local seo company" as "local SEO specialist". |
| 8 | Hubs | `MarketConfig` sets `page: false`, so each hub carries all four services. | No new routes. The selected US, UK, CA, AE and SG phrases go into the existing hub copy (`hubFocus.ts`, `countryHubs.ts`) after the release, because `hubFocus.ts` is part of the pending Phase 3A.1 candidate. |
| 9 | Landing page | Works. `landing-page-basic` is preselected. | Leave it. No selected phrase (search volumes are too small). |
| 10 | `/service/seo-local-seo` links | It links to "SEO and website design for dentists", although the clinic offer is retired. `/industries/dentists` still exists and the homepage links to it. | Not changed in 3B. Logged as a risk for the founder. |
| 11 | `/affordable-website-development` | The intro already covers budget choice. | Add "low-cost website design" naturally to the intro. Never use "cheap" as a promise. |
| 12 | `/calculator` | It is indexable and in the sitemap, and the title is "Price Calculator". It renders only 72 words of server text and prices only in rupees. | Change the title (in `siteConfig.ts`) to name it as a website price and cost calculator in rupees. Add one intro sentence: "A website cost calculator for India…". Add one line linking visitors outside India to their hub. No calculator logic changes. |
| 13 | Cost guide (`/how-much-does-a-website-cost-in-india`) | The guide is clear. "website development costs" and "website building cost in india" are not on it. | One natural sentence in the intro. The page file is part of the pending Phase 3A.1 candidate, so this is done only after the release. |
| 14 | `/pricing` | The H1 is "Prices, in plain rupees". | Add "website price" and "website design pricing" in the sub-line and the "Before you compare" list (finding 4). The H1 stays. |

### Meta ads: the planned wording (before → after)

| Where | Before | After |
|---|---|---|
| "What campaign work can include" paragraph | The proposal identifies the campaigns, assets, tracking checks and review frequency. Creative production and landing-page changes are separate pieces of work unless included in the scope. | The monthly fee covers campaign setup, the ad images for your campaigns, weekly optimisation and a weekly written report. Filming, complex video, paid stock or music, landing-page changes and anything outside the agreed scope are quoted separately before work starts. |
| Bullet 2 | Prepare campaign structure, agreed ad copy and supplied or commissioned creative. | Build the campaign structure, the ad copy and the ad images, made for your offer and in your brand colours. |
| Bullet 4 | Review delivery, spend, creative response and enquiry quality at agreed intervals. | Each week, review delivery, spend, how the ads perform and enquiry quality, then make changes and send a written report. |
| Access paragraph, 2nd sentence | Ongoing optimisation, new creative and extra campaigns require an agreed scope; a setup project does not silently include indefinite management. | The campaigns and ads stay in your ad account, so you can always see what ran, and the weekly reports are sent to you. A new offer or an extra campaign outside the agreed scope is quoted first. |
| Features / side list | Campaign planning and audience research · Facebook and Instagram campaign setup · Conversion tracking checks · Ongoing optimisation and agreed reporting | Facebook and Instagram campaign setup · Ad images made for you · Weekly optimisation · A weekly written report (the same four as the hubs) |
| FAQ 1 | …and any extra creative production is quoted on its own. | …The fee covers setup, ad images, weekly optimisation and a weekly written report. Filming, complex video or paid assets are quoted separately. |

No quantities, no "unlimited" and no ROAS or minimum budget. The H1 and the meta description stay as they are (the description already matches).

## Where each selected phrase goes (49 as planned; the final freeze is 48, see doc A)

Each phrase is a target for a natural sentence or section on its owner page. None is inserted as a bare string. The measured form comes from `selected.json`.

| Mkt | Measured phrase | Owner | Planned placement |
|---|---|---|---|
| AE | seo consulting services | /ae | AE hub, SEO section (hubFocus.ts / countryHubs.ts) |
| AE | website design dubai price | /ae | AE hub, price section |
| AE | web design price dubai | /ae | AE hub, price section |
| AE | web development | /ae | AE hub, website section |
| AE | responsive website design | /ae | AE hub, website section |
| CA | seo package | /ca | CA hub, SEO section |
| CA | facebook ad management | /ca | CA hub, Meta ads section |
| CA | seo pricing packages | /ca | CA hub, SEO section |
| CA | local seo packages for small businesses | /ca | CA hub, local SEO points |
| CA | local seo expert | /ca | CA hub, local SEO points |
| CA | seo for small businesses | /ca | CA hub, SEO section |
| CA | website design for small businesses | /ca | CA hub, website section |
| IN | low-cost website design | /affordable-website-development | Affordable page intro (finding 11) |
| IN | website price calculator | /calculator | Calculator intro sentence and title check (finding 12) |
| IN | website cost calculator | /calculator | Calculator intro sentence and title check (finding 12) |
| IN | website building cost in india | /how-much-does-a-website-cost-in-india | Cost guide heading or intro (finding 13) |
| IN | website development costs | /how-much-does-a-website-cost-in-india | Cost guide heading or intro (finding 13) |
| IN | website price | /pricing | Pricing H1 sub-line and the Before-you-compare list (finding 4) |
| IN | website design pricing | /pricing | Pricing H1 sub-line and the Before-you-compare list (finding 4) |
| IN | on page seo services | /seo-services | SEO packages page intro and FAQ (finding 7) |
| IN | affordable seo for small businesses | /seo-services | SEO packages page intro and FAQ (finding 7) |
| IN | seo services in india | /seo-services | SEO packages page intro and FAQ (finding 7) |
| IN | seo consulting services india | /seo-services | SEO packages page intro and FAQ (finding 7) |
| IN | local seo specialist | /service/seo-local-seo | Local SEO page intro (finding 7) |
| IN | hire website developer | /website-development | Website page intro and process (finding 5) |
| IN | website design and development services | /website-development | Website page intro and process (finding 5) |
| SG | website development costs | /sg | SG hub, price section |
| UK | small business seo packages | /uk | UK hub, SEO section |
| UK | local seo consultant | /uk | UK hub, local SEO points |
| UK | local seo package | /uk | UK hub, local SEO points |
| UK | seo consultant | /uk | UK hub, SEO section |
| UK | website design quote | /uk | UK hub, price and quote section |
| UK | website design package | /uk | UK hub, price and quote section |
| UK | seo packages | /uk | UK hub, SEO section |
| UK | facebook ads management | /uk | UK hub, Meta ads section |
| UK | hire website developer | /uk | UK hub, website section |
| UK | website designers for small business | /uk | UK hub, website section |
| UK | website design for small businesses | /uk | UK hub, website section |
| US | small business seo packages | /us | US hub, SEO section |
| US | seo pricing packages | /us | US hub, SEO section |
| US | website design quote | /us | US hub, price and quote section |
| US | monthly seo package | /us | US hub, SEO section |
| US | local seo package | /us | US hub, local SEO and Maps points |
| US | google maps seo services | /us | US hub, local SEO and Maps points |
| US | affordable web design packages | /us | US hub, price and quote section |
| US | small business website design services | /us | US hub, website section |
| US | professional website design for small businesses | /us | US hub, website section |
| US | facebook ads management | /us | US hub, Meta ads section (already present) |
| US | hire a website developer | /us | US hub, website section |

## Journeys (links in the rendered pages)

| Journey | Status |
|---|---|
| Home → service → pricing → contact | Linked. The landing page has no homepage card: it is reached through the "Website" card and `/service`. Add a contextual link in the website card text. |
| Hub → service → country pricing → contact | `/us` links to `/service/meta-ads`. `/ae`, `/ca` and `/sg` link to `/service/seo-local-seo`. `/uk` links to none. The service pages link back through the currency row. The budget currency is lost only when the first page was `/` (finding 2). |
| Blog → service → contact | Service pages link to their blog sections. The blog → service direction gets checked with `check-seo-routes.mjs` on the final candidate. |
| Cost guide → calculator → contact | The calculator is rupees only. That is fine for India. Outside India, the hubs carry the prices. |
| Portfolio → service → enquiry | Client work and demos are labelled. |

## Not changed

- The contact backend, anti-spam, required fields, first-touch attribution and market logic.
- No real submissions.
- No new prices, discounts, guarantees, cancellation promises, routes or services.
