# Studio Phase 4: indexing, trust, hubs and entity (agent C)

Prepared 15 December 2026 against the Phase 4 candidate based on f3f64a9. The Google checks below describe the existing production site.

**Evidence labels.** STATIC = read from source in this repo and checked by a focused `node --test` file or `tsc`. MEASURED = read from a tool on a stated date (only the saved Search Console numbers and agent A's inspection file are MEASURED here). PROPOSED = a choice that needs live data or the founder. Nothing below was verified on the live site or in a built page; the lead's full gate (route, UI-contract and browser checks) is what proves rendered output.

## Codex live recheck on 15 December 2026

This read-only recheck supersedes the access notes below. No indexing requests or validations submitted.

- The [sitemap report](https://search.google.com/search-console/sitemaps?resource_id=sc-domain%3Areddystack.com) showed success, 126 discovered URLs and a last read of 14 December.
- The [Pages report](https://search.google.com/search-console/index?resource_id=sc-domain%3Areddystack.com) was dated 11 December. All known URLs showed 101 indexed and 54 excluded. The submitted filter showed 84 indexed and 35 excluded (30 discovered, two crawled, three redirects). These counts describe a different date and scope from the sitemap. Do not infer seven missing pages or 54 defects.
- Current URL Inspection put five of the seven previously requested pages on Google: /affordable-website-development, /about, /faq, /website-development-under-10000 and /affordable-website-development-for-startups.
- /seo-services was unknown to Google, with no last crawl or referring sitemap shown in its inspection. /website-redesign-services was discovered and unindexed. Both live URLs returned HTTP 200, self-canonical and index, follow. Both were present in the live sitemap. These checks do not establish the reason Google has yet to index them.
- Inspection also confirmed the homepage, /in, /ae, /us, /uk, /ca, /sg, /pricing, /calculator, /website-development, /service/meta-ads, /service/seo-local-seo, /landing-page-development-for-lead-generation and /how-much-does-a-website-cost-in-india are on Google.
- After deployment, inspect both outstanding URLs again and compare the crawl date with the release. Use Test Live URL if needed. Avoid duplicate submissions while earlier requests are pending. Review actual contextual links before changing routes or canonical targets.

## 1. Defects found and fixed (STATIC)

| Route | Issue | Evidence | Fix | Remaining Google action | Verification |
|---|---|---|---|---|---|
| /works, /portfolio, /portfolio/* | Breadcrumb schema said "Work" and "Portfolio"; the page shows "Works" and "Portfolio notes" | `works/page.tsx`, `portfolio/page.tsx`, `[slug]/page.tsx` vs `PageHero crumbs` | Schema names now match the visible crumbs | None. Recrawl picks it up | `check-seo-routes` already requires visible breadcrumbs when schema exists; names compared by eye on the build |
| /about/rahul-reddy-adelli (83 impr, pos 7.6, 1 click) | Page still described the retired offer ("Diagnose, Build, Prove, Scale", "six unrelated service packages", paid acquisition, creative) | `seo-pages.json` entry, 3rd highest page by impressions | Rewritten around the four services: who does the work, how delivery works, client work versus demo, how to get a written quote. `updatedAt` 2026-12-15 (real content change, so the sitemap lastmod moves with it) | Optional: request indexing after deploy (founder, in Search Console) | `entitySeo.test.ts` "founder profile describes the four-service offer" |
| all pages | Founder entity was built five different ways (org, about, profile, guides, posts), with a different jobTitle and sameAs on one `@id` | `siteConfig.ts`, `seoContent.ts` | One `founderPerson` node in `siteConfig.ts`; every page spreads it or references it with the same name and url | None | `entitySeo.test.ts` (founder, ids) and a new per-page check in `scripts/check-seo-routes.mjs` |
| all pages (layout JSON-LD) | `sameAs` listed X, Telegram (Organization) and LinkedIn, GitHub (founder) with no evidence they exist (research F10; LinkedIn "not located") | `docs/STUDIO-SEARCH-AND-AI-VISIBILITY.md` 2.3 | `siteConfig.verifiedProfiles` now lists only Instagram (found, linked from the site, 9 followers). The other four come back after the founder confirms them (appendix A). Their visible links in the blog sidebar are unchanged | None | `entitySeo.test.ts` "schema claims only what the site can show" |
| /guides (BlogPosting on `seo-pages.json` guides) | Node typed BlogPosting but id ended `#webpage` (research F3) | `seoContent.ts` | Guide node id is `#blogposting` | None | `check-seo-routes` ids stay on the canonical host |
| older blog posts | `mainEntityOfPage` pointed at a `#webpage` node that is never emitted (F2) | `siteConfig.ts` | Now the post URL, as guides do | None | static read |
| /ae /us /uk /ca /sg | No `WebPage` node: Service, FAQPage and BreadcrumbList floated unattached | `CountryHubPage.tsx` | `hubWebPageSchema`: `@id` `#webpage`, `inLanguage`, `isPartOf` website, `about` organization, `mainEntity` the Service, `breadcrumb` the BreadcrumbList. Offers gain `seller` = organization | None | `entitySeo.test.ts` "hub schema nodes link up"; `check-seo-routes` requires `#webpage #service #faq #breadcrumb` on each hub |
| /in | `og:locale` was `en_US` while the hub group says `en-IN` | `in/page.tsx` | `en_IN` | None | static read |
| /in | Three JSON-LD blocks were not `<`-escaped, and the page prints database FAQ text | `in/page.tsx` | Escaped like the other hubs | None | static read |
| `MarketServicePage.tsx` | `.replace(/</g, '<')` in a TS string is a no-op (`'<'` is `<`) | file | `'\\u003c'`. Latent: no service pair has `page: true`, so nothing renders it today | None | static read |
| `MarketConfig.ts` | `marketCurrency` comment said form budgets are US dollars; they follow each hub's own currency (`hubBudgetOptions`, and ui-contracts asserts AED on /ae) | `contactOptions.ts` | Comment corrected. The function still only feeds the phone-bar "quote" flag | None | `entitySeo.test.ts` budget/currency check |
| llms.txt | Stale lines ("accountability model", "one digital growth problem"), inconsistent founder name (research F6, F7), no plain facts for an answer engine | route file | Rewritten lines, and a short Facts block (founder does the work, remote, no customer-facing office, markets, four services, client versus demo labels) | None | static read; `/llms.txt` returns the same text after build |
| /works, /portfolio, /portfolio/* | No sitemap `lastmod` although all three changed | `sitemap.ts` | 2026-12-15 on the three entries; kept off pages with no real edit (/service, /process, /terms, /revision-policy) | Optional resubmit after deploy | `markets.test.ts` still forbids `new Date()` in the sitemap |

### Checked and left alone (STATIC)

- **Robots.** `*` and the named crawlers (Googlebot, GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended) share one policy: allow `/`, block `/admin` and `/api/`. llms.txt, sitemap and every public page are crawlable. No change: nothing to justify it.
- **Retired routes.** `/au /nz /ie` are not in `marketPlan`, not in the sitemap and 404 (`check-seo-routes` asserts 404 and noindex). Search Console still shows `/au` (26 impressions). A 404 is the intended answer; do not redirect it to /in or any hub.
- **Redirect chains.** All redirect destinations in `next.config.mjs` are final pages: no destination is itself a source (new test). Legacy `ai` URLs are single 308 hops. Search Console still shows impressions on `/service/ai-ugc-videos` (23) and `/blog/ai-ugc-videos/*`; they are served by those 308s and fade as Google recrawls. Not touched.
- **Canonicals.** Every route file here sets a self canonical on `https://www.reddystack.com`; hubs add the shared hreflang group (six hubs plus `/` as x-default). `hreflangProblems` returns `[]` for all six hubs (new test).
- **Sitemap.** Contains the six hubs, `/about/rahul-reddy-adelli` (through `seoPages`), portfolio pages and intent pages; excludes retired routes. Hub lastmod is the per-hub `updatedAt`, bumped to 2026-12-15 on all six because each hub's copy changed.
- **Query URLs in the sitemap** (`/community?view=learn`, `?view=stack`). They carry their own self canonical (`community/page.tsx:35`). Builders is out of this brief; flagged as a live check (research F11).
- **Server-rendered headings.** Hub h1 and FAQ text come from `hubCopy`, rendered on the server. BillBuilder and the forms are client components; the hub prose, local notes and FAQ are server-rendered (read from the component tree, not from built HTML).
- **Orphans and depth.** Not exhaustively verified: route directories under `src/app/(site)` were matched by eye to the sitemap sources, and live crawl depth is `check-seo-routes`' job (not run here). The new footer link ("Founder profile") puts `/about/rahul-reddy-adelli` one click from every page (it was two clicks, through /about).
- **Duplicate metadata.** `entitySeo.test.ts` asserts unique titles and descriptions across `pageSeo` and the five hubs.
- **Live URL Inspection (agent A, `docs/research/phase-4/live/url-inspection.md`).** MEASURED by agent A: not refreshed on 2026-12-15 (access failed). Saved record only: all six hubs indexed, /pricing indexed, the landing-page offer indexed, seven pages with a priority crawl requested. Last-crawl dates and Google-selected canonicals were not captured. Nothing here changes those statuses, and my edits create no new exclusions: no noindex, no removal, no canonical or redirect change.

## 2. Country hubs

Source of every price: `hubPrices` in `src/content/countryHubs.ts` (the owner's 2026-12-04 list). Nothing was converted or typed in as a literal; titles, descriptions, FAQs and schema all interpolate it. India reads the D1 list as before.

| Market | Priority | What changed (all STATIC) |
|---|---|---|
| /in | website prices, business websites, local SEO | Description now leads with the rupee list: landing page, business website, SEO a month (the placeholders are filled from D1 at render). Related-pages row under the SEO answer: what a website costs in India, business website development, local SEO. `og:locale` en_IN |
| /us | Facebook ads management, landing pages, small business websites | Title and description lead with web design, local SEO and Facebook ads (the answer block was already Facebook ads at the fee). New FAQ: landing page versus small business website, with both prices and delivery times. Related row: landing pages, small business website, contractors |
| /uk | small business website design, pricing, SEO | Description now quotes landing page, five-page website and local SEO prices in pounds. Title unchanged (it already carries "web design packages"). Related row: website, local SEO, SEO |
| /ae | local SEO, business websites, Google Business Profile | Description names Google Business Profile and the three prices in AED. New FAQ on eligibility: Google lists businesses that meet customers or serve an area, so an online-only business may not qualify and we say so. Related row |
| /ca | local SEO, business websites | Description shows the three prices in C$. Related row |
| /sg | local SEO, business websites | Description shows the three prices in S$. Related row |

Added to all five hubs (and shown as visible FAQ, which is also the FAQPage markup): **"Do you have clients in X?"** answers honestly that the site shows no case study from that country, that the examples are labelled, and what can be checked (ReelsXpress client build, labelled personal projects, public prices, written scope). **"How do payment and time zones work?"** gives the process as the site states it (advance books the work, rest on delivery, written quote first), says plainly that the site takes no payments so the method is agreed in the quote (no provider is claimed, none exists in the repo), and states the time difference as arithmetic: India is UTC+5:30 all year, so the UK is 5:30 behind in winter and 4:30 in British Summer Time, US Eastern 10:30 or 9:30, Pacific 13:30 or 12:30, Toronto and Vancouver likewise, the UAE 1:30 and Singapore 2:30 ahead of India.

Already in place and checked: remote-delivery statement in every hub, preselected package links (`/contact?source=/us&service=meta-ads`, and each BillBuilder card carries `source` and `service`), local currency in the contact budgets (`hubBudgetOptions`), no office, no AU/NZ/IE, no new country-service route (`MarketConfig` `page: false` for every pair).

### Metadata before and after (a hypothesis, not a result)

Search Console gives page-level numbers only (MEASURED 2026-12-14, 3 months): /us 73 impressions, position 8.2, 0 clicks; /uk 26 at 13.2; /ca 25 at 15.0; /sg 21 at 17.0; /ae 19 at 22.3. It has no per-page query data, so these edits are a hypothesis: a snippet that names the offer and shows prices will win more clicks than one that names the category. Re-read the same page rows in Search Console after 28 days.

| Page | Before | After |
|---|---|---|
| /us title | Web Design & Local SEO for US Service Businesses \| ReddyStack | Web Design, Local SEO & Facebook Ads for US Business \| ReddyStack (64) |
| /us description | Web design for US service businesses with local SEO, ZIP-code quote forms and clear coverage. Fixed website prices in USD. Built remotely by Rahul. | Small business web design, local SEO and Facebook ads management for US businesses. Landing page $199, website $449, ads $249 a month, in USD. |
| /uk description | Fixed-price web design in pounds for UK small businesses. Clear service areas, postcode quote forms and local SEO. Work directly with Rahul. | Fixed-price web design for UK small businesses: landing page £159, five-page website £359, local SEO £159 a month. Work directly with Rahul. |
| /ae description | Website design and local SEO for UAE service businesses. Show where you work and make WhatsApp quotes easier. Fixed website prices in AED. | Business websites, local SEO and Google Business Profile help for UAE service businesses. Landing page AED 729, website AED 1,649, SEO AED 729 a month. |
| /ca description | Canadian-dollar website packages for local service businesses. Explain coverage, collect postal codes and route estimate requests. Built remotely by Rahul. | Business websites and local SEO for Canadian service businesses: landing page C$279, website C$619, SEO C$279 a month. Built remotely by Rahul. |
| /sg description | Mobile-first web design for Singapore SMEs with local SEO, appointment enquiries and fixed prices in SGD. Work directly with Rahul. | Mobile-first business websites and local SEO for Singapore SMEs: landing page S$269, website S$599, SEO S$269 a month. Work directly with Rahul. |
| /in description | Website design and local SEO for Indian businesses. Landing pages from {landing}, with WhatsApp and form enquiries. Fixed rupee pricing from ReddyStack. | Website prices in rupees for Indian businesses: landing page {landing}, business website {website}, SEO {seo} a month. WhatsApp and form enquiries. |
| /portfolio title and description | Personal Builds & Demos \| ReddyStack. "Review clearly labelled ReddyStack build work, including websites, product interfaces, and automation projects without invented client or performance claims." (MEASURED 106 impr, pos 4.7, 0 clicks) | Portfolio: Websites and Tools Built by Rahul Reddy \| ReddyStack. "Websites, landing pages and tools built by Rahul Reddy Adelli, each labelled personal or demo work with what was built and its limits. Client work is on Works." The old text led with what the page does not claim |
| /contact title and description | Contact ReddyStack \| Get More Enquiries for Your Business. "Tell Rahul Reddy Adelli about your website, SEO or Meta ads project. Based in Hyderabad: call or WhatsApp +91 70327 84208, or send the form." (MEASURED 72 impr, pos 7.2, 0 clicks) | Get a Quote from Rahul Reddy \| ReddyStack Contact. "Ask Rahul Reddy Adelli for a written quote on a website, local SEO or Meta ads. Use the form, email or WhatsApp +91 70327 84208. Works remotely from Hyderabad." A contact page earns clicks mostly from brand and quote searches, so the title now says what the visit gets. No reply time is promised |
| /works description | ReddyStack work, clearly separated into labelled client work and portfolio projects. No invented results or relabelled demos. | The ReelsXpress booking platform and admin tools Rahul Reddy built as a freelancer, kept apart from his personal and demo projects. Each is labelled; no invented results. |

The /us title no longer matches its h1 word for word ("Web design and local SEO for US service businesses"); that is deliberate and h1 is untouched (HomeHero and `check-ui-contracts` pin it).

## 3. Trust pages

| Page | Change |
|---|---|
| /about | Two new sections: "Client work, personal builds and demos" (three cards: client work = ReelsXpress booking platform and admin tools; personal and demo builds; what is not published yet, with how to ask for a past-client call) and "How to get a written quote" (three steps, no invented reply time). Employer history untouched: the owner decision is still pending |
| /about/rahul-reddy-adelli | Rewritten (section 1). Sections: who does the work, how delivery works, client work versus demo, how to get a written quote, business information |
| /works | Breadcrumb name and description (section 2). FAQ and layout unchanged |
| /portfolio and the six project pages | Intro names the author. Each project page gets a "What this page shows, and what it does not" panel: what it demonstrates (the project's own overview line), that no paying client, live traffic, rankings, bookings or revenue is claimed, and the related ReddyStack service with whether it is a priced package (business website, landing page) or a custom quote (MVP builds, automation). `CreativeWork.creator` is now the founder, not the studio, since these are his personal builds |
| /contact | Intro asks for a written quote; "What happens next" step three says the quote states what is included, what is not and when you review it. No reply time is promised |
| Footer | Trust line names Rahul Reddy Adelli; new "Founder profile" link in the More column |

What I did not do: invent what was built, features, stack, outcomes or testimonials for the six projects. The repo holds only each project's design intent and its "not claimed" statements, so per-project "features" and "technical decisions" would be invention. Appendix A lists the evidence the founder needs to supply before those fields can be written truthfully.

## 4. Entity and answer-engine visibility

| Item | State after this change (STATIC) |
|---|---|
| Organization | `@id` `https://www.reddystack.com/#organization`, name ReddyStack, url, logo, telephone `+917032784208` (same digits as the displayed +91 70327 84208, the WhatsApp link and the settings default; a test also scans the source for any other +91 number), email, `founder` = the founder node, `areaServed` Worldwide, `address` locality Hyderabad and country IN only |
| Not claimed | No street address, postal code, `LocalBusiness`, `AggregateRating` or `Review` (a test greps the schema). Google Business Profile is on hold and the business has no customer-facing office (`docs/BUSINESS_PROFILE.md`) |
| Person | One node, `@id` `/about/rahul-reddy-adelli#person`, name "Rahul Reddy Adelli", jobTitle Founder, url. Reused by Organization, AboutPage, ProfilePage, guide authors and posts |
| WebSite | `@id` `#website`, publisher = organization. Every WebPage, hub and guide node points at it with `isPartOf` |
| WebPage / hubs | Hubs now emit WebPage, Service, FAQPage and BreadcrumbList that reference each other by `@id` |
| Service and Offer | Hub offers use the hub's own `hubPrices`/`hubCurrency` (AED, USD, GBP, CAD, SGD); India offers come from D1. SEO and Meta ads carry a monthly `UnitPriceSpecification`. The site-wide OfferCatalog states no price ("See public prices on the pricing page") |
| FAQ markup | Only on pages that show the same questions: hubs, /in, /works, the cost guide. The hub FAQ array is the single source for both the page and the markup. Not added anywhere for a rich result |
| Article | Guides: BlogPosting with the founder as author and the organization as publisher; posts likewise |
| sameAs | Instagram only on the Organization; none on the founder until confirmed (appendix A) |
| llms.txt | Keeps its structure; descriptions refreshed and a Facts block added so an answer engine gets the same plain statements as the About page. It never says "AI" |
| Crawler policy | Unchanged and justified above |

Still open for the founder or a live check: LinkedIn, GitHub, X and Telegram ownership; whether the Clutch listing should be corrected before it is added to `sameAs` (research 2.3); whether to keep `knowsAbout` items that are custom-quote work.

## 5. Tests (STATIC, run on this working tree)

New file `src/data/entitySeo.test.ts` (11 tests): one founder entity and name; stable organization and website ids; sameAs limited to verified profiles with a locality-only address and no ratings; one phone number everywhere (including a scan of the source for any other +91 number); hub currency in prices, schema offers and contact budgets; hub schema nodes link up; hreflang pairs valid and reciprocal for all six hubs plus `/`; unique titles and descriptions with sane lengths and no "AI"; hub FAQs answer payment and time zone with no invented provider and no other market's price; retired routes out of the sitemap and no redirect pointing at another redirect; the founder profile describes the four-service offer.

To make `siteConfig.ts` and `MarketSeo.ts` importable by `node --test` their imports are now relative with the `.ts` extension, as `priceText.ts` and `attribution.ts` already do.

Runs: `node --test` on `entitySeo`, `seoChecks`, `hreflang`, `seoPages`, `hubFocus`, `markets`, `money`, `priceText`, `contactOptions`: 50 tests, 50 pass (results at the foot of the report). `npx tsc --noEmit --incremental false`: clean at the time of the run.

## Appendix A. Founder evidence checklist

Nothing below is public until the founder supplies it. Until then the site says "no result, testimonial or rating is published" and `sameAs` stays short.

1. **Profiles.** Confirm each is live and yours: LinkedIn (`linkedin.com/in/rahulreddyadelli`, not found by research), GitHub (`AdelliRahulReddy`), X (`reddystack`), Telegram (`reddy_stack`). Send the working URL; add it to `siteConfig.verifiedProfiles`. Instagram is already confirmed.
2. **ReelsXpress (client work).** Written permission to name the client and show it; the live URL; three screenshots (booking page on a phone, admin list, confirmation); what you built in a few plain sentences (pages, admin actions); the stack as used; a one-line quote from the client if they agree. Without permission it stays labelled as a freelance build with no screenshot.
3. **Any second client.** Same list, plus the dates. If a past client will take a call, say so; the About page already offers to ask.
4. **Outcomes.** Only numbers the client agrees to share, with the period and the source (their own dashboard or invoice). No estimate, no screenshot of a tool you cannot show.
5. **Personal projects (KalyamRam, GitWall App, Bachelor Brother, Multi-Format Converter, Telegram Auto-Reply Bot, ReelsXpress concept).** For each: the live or repo URL, a screenshot, what it does in three bullets, the stack, one decision you made and why, what is unfinished. This is what lets "what was built, features, technical decisions" be written without guessing.
6. **Testimonials.** Written consent from the person, their name and role as they want it shown, and the date. None are published today and `clientResults` is empty on purpose.
7. **Business facts.** Whether registration status, GST and the HCLTech employer history should stay on the About page (owner decision, still pending). Whether to say you run ReddyStack alongside other work, which explains written updates and no daily calls.
8. **Profiles outside the site.** Corrected Clutch listing, and the citations in `docs/research/phase-3/claude/business-citations.csv`, before any are added to `sameAs`.

## Appendix B. Handoff notes

- **Agent B.** I rewrote only the `/about/rahul-reddy-adelli` object in `seo-pages.json` (one atomic edit; your other entries are untouched). `seoContent.ts` now gives guides the id `#blogposting`. Intent pages still default `areaServed` to Worldwide while their offers are in rupees (research F5); not changed.
- **Agent D.** `marketCurrency` is only a phone-bar flag; form budgets already follow each hub's currency. `contactOptions.ts` untouched.
- **Agent E.** `HomeHero`, `HeroMotion`, fonts and `layout.tsx` untouched; the layout JSON-LD still reads `organizationSchema` and `websiteSchema`, now with a shorter `sameAs`.
- **Lead gate.** Please run `check-seo-routes` (new per-page entity assertions), `check-ui-contracts` (hub h1, examples and footer are unchanged) and `check-file-size` (`HomeView.tsx` untouched). Re-read the nine Search Console rows above after 28 days.
- **Out of scope but noticed.** Public pages for AI-named services redirect to renamed paths, so the public site no longer shows "AI" on those URLs; `docs/BUSINESS_PROFILE.md` still lists "AI UGC-style" services in its internal draft and should be edited before anyone pastes it into a Google listing.
