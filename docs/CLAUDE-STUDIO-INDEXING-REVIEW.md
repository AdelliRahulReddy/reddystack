# Studio Phase 2A: indexing recovery review for Codex

**14 December 2026 · Claude · local only. Nothing was committed, pushed, deployed, submitted or resubmitted.**

> **Phase 2A.2 update · Codex.** Section 20 supersedes previous price fallback, enquiry routing and verification details. Sections 10 and 12 use the latest local measurements.

## 1. Executive summary

> **Corrected in Phase 2A.1.** Corrections are in section 19. Where an earlier statement here was wrong, it has been replaced, not kept beside the correction.

**The 33 URLs.** The spec file was not attached during Phase 2A. Codex has since supplied Google's 33 exclusions from its 14 December Search Console snapshot. They are marked in section 4, and the mapping is in section 19.

**Finding 1: no on-site technical blocker.** Every sitemap URL, including all 33, returns 200, is indexable, declares a self canonical on www, is in the sitemap and is at most 2 clicks from `/`. Local eligibility cannot show why Google chose not to index a page.

**Finding 2: guide discovery was uneven, but that is not shown to be the cause of the exclusions.**
- Each guide's "related guides" block always picked the first two guides in its category, so 25 of the 57 category guides had only 2 contextual inbound links.
- The fix: related guides now take the next two in the category, wrapping round. The minimum went from 2 to 4, with no extra links per page.
- This is a discovery and navigation improvement only. Of the 22 "discovered, not indexed" URLs, only 3 are guides that use this block, and only 4 of the 25 previously weak guides are among the 33 exclusions for any reason.
- Most of the 33 are service, landing, portfolio, policy and long-form blog pages.

**What changed, in short:**
- **Sitemap:** the six hubs and /pricing declare their real edit date (2026-12-14, was 2026-12-07 and 2026-12-13). Hub dates come from a per-hub `updatedAt` kept by hand, never the build time.
- **Overlapping website pages:** each has a distinct purpose.
  - The under-Rs. 10,000 page names the actual one-page offer at the D1 landing price.
  - **Phase 2A.1:** it switches to honest budget guidance whenever that price is not live below Rs. 10,000.
- **Contextual links:** a few added, in both directions, between the commercial pages and to the "not showing on Google" guide.
- **/service/seo-websites (Phase 2A.1):** now says the build is one-time, lists what the website and landing packages include, and keeps monthly SEO separate.
- **Country FAQs (Phase 2A.1):** rewritten as plain factual answers.
- **Keywords (updated in Phase 2A.2):** of the 90 mapped records:
  - 5 use the exact wording.
  - 57 match the term heuristic, including variants.
  - 90 have a matching package and enquiry on the page.
  - "Covered" is no longer used as one class (section 10).

**Gate:** the full release suite passed once on the corrected candidate (section 19). No ranking, indexing or conversion outcome is claimed.

## 2. Baseline and final working changes

> Phase 2A.1 added three builds: the corrected candidate (189 s), a local ₹12,000 evidence build (148 s) and the final candidate (163 s). See 19.2 and 19.7.

**Baseline:** `86800f3` on `dev`. The working tree was clean when Phase 2A started.

**Final candidate:** the working-tree changes in section 3.

**Isolated build:** `.wrangler/release-check-13`.
- `remote:false`; local D1 `reddystack-layout-preview`.
- `src` synced (`diff -rq` clean).
- `next-env.mjs` exports empty.
- Served on 127.0.0.1:8788.

**Builds:** two in total. A third would have been needed only if the source changed again.

| Build | When | Log |
|---|---|---|
| Baseline audit | the existing build of `86800f3` app code | `audit-before.json` |
| Mid-sprint candidate | 256 s | `build.log` |
| Final candidate, after one more rendering change | 192 s | `build-final.log` |

**Evidence:** everything is under `.wrangler/phase2a/`:
- `audit-before.json` and `audit-final.json`;
- `kw-records.json`, `kw-coverage-before.json` and `kw-coverage-final.json`;
- `url-table.md` and `kw-tables.md`;
- `gate.log`, `shots/`;
- the scripts `audit.mjs`, `kw-parse.mjs`, `kw-classify.mjs`, `kw-report.mjs` and `shots.mjs`.

**Not mine:** `docs/research/` (untracked Phase 3 research from another agent) was read for context only and left untouched.

## 3. Files modified

| Area | Files |
|---|---|
| Sitemap dates | `src/data/MarketConfig.ts` (per-hub `updatedAt`), `src/app/sitemap.ts`, `src/lib/markets.test.ts` (new test) |
| Guide discovery | `src/lib/relatedGuides.ts` (new), `src/lib/relatedGuides.test.ts` (new), `src/components/seo/seoContent.ts` |
| Commercial pages | `src/data/intentLandingPages/websiteBudgets.ts`, `startupWebsites.ts`, `websitePlanning.ts`, `localServices.ts`; route files for `/website-development-under-10000`, `/affordable-website-development` and `/affordable-website-development-for-startups` (now priced from D1); `/how-much-does-a-website-cost-in-india/page.tsx` (renders the page's `links` under the existing comparison link; main content, title, H1 and URL unchanged) |
| Service links | `src/data/serviceDetailData/searchServices.ts` |
| Hub FAQs | `src/content/countryHubs.ts` (one FAQ each on /ae, /us, /uk, /ca and /sg) |
| Articles | `src/data/blogPosts/webAndProductPosts.ts` (two posts) |
| Price safeguard (2A.1) | `src/lib/budgetPage.ts` (new), `src/lib/budgetPage.test.ts` (new), `src/data/intentLandingPages/under10000Guidance.ts` (new), `src/app/(site)/website-development-under-10000/page.tsx` |
| Service wording (2A.1) | `src/data/serviceDetailData/searchServices.ts` (/service/seo-websites intro, features, subtitle, new first FAQ) |
| Country FAQs (2A.1) | `src/content/countryHubs.ts` (all five new FAQs rewritten) |
| Handoff | this file, `PROGRESS.md` |

**Line counts:** largest touched file 371 lines (`websiteBudgets.ts`); every touched file is under 400.

**No new dependencies.** Builders is untouched.

## 4. All sitemap URLs and investigation findings

What every URL passed:
- status 200;
- a self-referencing canonical on www (the apex host redirects, confirmed by the SEO check's read-only apex test);
- `index, follow`;
- present in the sitemap;
- reachable from `/` within 2 clicks.

No redirect chains on sitemap URLs. URL forms are consistent: no trailing-slash or case variants appear in internal links.

Contextual inbound links are links in `<main>`, excluding navigation and breadcrumbs. They describe discovery paths, not Google's reasons.

The table comes from the corrected audit (Phase 2A.1). It parses each whole sitemap `<url>` element and compares canonicals against `https://www.reddystack.com`.



| URL (bold: one of Google's 33 exclusions) | Google status (Codex snapshot, 14 Dec) | Status | Canonical | Robots | In sitemap | Depth | Contextual inbound before → after | lastmod (final; was, where changed) |
|---|---|---|---|---|---|---|---|---|
| / | — | 200 | self (www) | index, follow | yes | 0 | 1 → 1 | 2026-12-13 |
| /in | — | 200 | self (www) | index, follow | yes | 1 | 7 → 7 | 2026-12-14 (was 2026-12-07) |
| /ae | — | 200 | self (www) | index, follow | yes | 1 | 16 → 17 | 2026-12-14 (was 2026-12-07) |
| /us | — | 200 | self (www) | index, follow | yes | 1 | 16 → 17 | 2026-12-14 (was 2026-12-07) |
| /uk | — | 200 | self (www) | index, follow | yes | 1 | 16 → 17 | 2026-12-14 (was 2026-12-07) |
| /ca | — | 200 | self (www) | index, follow | yes | 1 | 16 → 17 | 2026-12-14 (was 2026-12-07) |
| /sg | — | 200 | self (www) | index, follow | yes | 1 | 16 → 17 | 2026-12-14 (was 2026-12-07) |
| **/about** | Discovered | 200 | self (www) | index, follow | yes | 1 | 7 → 7 | none declared |
| /service | — | 200 | self (www) | index, follow | yes | 1 | 3 → 3 | none declared |
| /works | — | 200 | self (www) | index, follow | yes | 1 | 13 → 13 | none declared |
| /portfolio | — | 200 | self (www) | index, follow | yes | 1 | 2 → 2 | none declared |
| /blog | — | 200 | self (www) | index, follow | yes | 1 | 1 → 1 | none declared |
| /contact | — | 200 | self (www) | index, follow | yes | 1 | 9 → 9 | none declared |
| /industries | — | 200 | self (www) | index, follow | yes | 2 | 0 → 0 | 2026-12-05 |
| **/pricing** | Discovered | 200 | self (www) | index, follow | yes | 2 | 33 → 33 | 2026-12-14 (was 2026-12-13) |
| /calculator | — | 200 | self (www) | index, follow | yes | 1 | 2 → 2 | none declared |
| /process | — | 200 | self (www) | index, follow | yes | 1 | 7 → 7 | none declared |
| **/faq** | Discovered | 200 | self (www) | index, follow | yes | 1 | 7 → 7 | none declared |
| **/privacy-policy** | Discovered | 200 | self (www) | index, follow | yes | 1 | 0 → 0 | 2026-12-13 |
| **/terms** | URL is unknown to Google | 200 | self (www) | index, follow | yes | 1 | 1 → 1 | none declared |
| /revision-policy | — | 200 | self (www) | index, follow | yes | 1 | 1 → 1 | none declared |
| /service/meta-ads | — | 200 | self (www) | index, follow | yes | 1 | 17 → 17 | 2026-12-14 |
| /service/google-ads | — | 200 | self (www) | index, follow | yes | 2 | 12 → 12 | 2026-09-26 |
| /service/ad-creatives | — | 200 | self (www) | index, follow | yes | 2 | 12 → 12 | 2026-09-26 |
| /service/ugc-videos | — | 200 | self (www) | index, follow | yes | 2 | 12 → 12 | 2026-09-26 |
| /service/seo-local-seo | — | 200 | self (www) | index, follow | yes | 2 | 17 → 17 | 2026-12-14 |
| **/service/seo-websites** | Discovered | 200 | self (www) | index, follow | yes | 2 | 11 → 11 | 2026-12-14 |
| **/service/applications** | URL is unknown to Google | 200 | self (www) | index, follow | yes | 2 | 1 → 1 | 2026-09-22 |
| **/service/mvp-builds** | Discovered | 200 | self (www) | index, follow | yes | 2 | 1 → 1 | 2026-09-22 |
| /service/business-automation | — | 200 | self (www) | index, follow | yes | 2 | 3 → 3 | 2026-09-26 |
| /website-development | — | 200 | self (www) | index, follow | yes | 1 | 19 → 22 | 2026-12-14 |
| **/affordable-website-development** | Crawled | 200 | self (www) | index, follow | yes | 2 | 1 → 3 | 2026-12-14 |
| **/website-development-under-10000** | Discovered | 200 | self (www) | index, follow | yes | 2 | 1 → 5 | 2026-12-14 |
| **/app-development** | Discovered | 200 | self (www) | index, follow | yes | 2 | 1 → 1 | none declared |
| **/custom-web-application-development-services** | Discovered | 200 | self (www) | index, follow | yes | 2 | 3 → 3 | none declared |
| /how-much-does-a-website-cost-in-india | — | 200 | self (www) | index, follow | yes | 2 | 8 → 9 | 2026-12-13 |
| **/website-redesign-services** | Discovered | 200 | self (www) | index, follow | yes | 2 | 2 → 4 | 2026-12-14 |
| **/landing-page-development-for-lead-generation** | Discovered | 200 | self (www) | index, follow | yes | 2 | 5 → 6 | 2026-12-14 |
| **/affordable-website-development-for-startups** | Discovered | 200 | self (www) | index, follow | yes | 2 | 1 → 3 | 2026-12-14 |
| **/seo-services** | Discovered | 200 | self (www) | index, follow | yes | 1 | 7 → 7 | 2026-12-14 |
| **/mvp-development-for-startup-founders** | URL is unknown to Google | 200 | self (www) | index, follow | yes | 2 | 3 → 4 | none declared |
| /ppc-audit | — | 200 | self (www) | index, follow | yes | 2 | 5 → 5 | 2026-09-26 |
| /website-and-seo-services-hyderabad | — | 200 | self (www) | index, follow | yes | 2 | 5 → 6 | 2026-12-14 |
| /industries/dentists | — | 200 | self (www) | index, follow | yes | 1 | 10 → 10 | 2026-12-05 |
| /industries/contractors | — | 200 | self (www) | index, follow | yes | 1 | 10 → 10 | 2026-12-14 |
| **/blog/how-seo-websites-help-startups-get-better-leads** | Crawled | 200 | self (www) | index, follow | yes | 2 | 9 → 8 | 2026-12-14 |
| **/blog/landing-pages-vs-seo-websites-what-should-you-launch-first** | URL is unknown to Google | 200 | self (www) | index, follow | yes | 2 | 8 → 10 | 2026-12-14 |
| **/blog/when-to-build-an-application-instead-of-a-website** | Discovered | 200 | self (www) | index, follow | yes | 2 | 3 → 3 | 2026-09-22 |
| /blog/how-to-plan-application-features-before-development-starts | — | 200 | self (www) | index, follow | yes | 2 | 3 → 3 | 2026-09-22 |
| **/blog/how-to-scope-an-mvp-without-overbuilding** | Discovered | 200 | self (www) | index, follow | yes | 2 | 2 → 2 | 2026-09-22 |
| /blog/what-a-founder-led-mvp-launch-needs-before-release | — | 200 | self (www) | index, follow | yes | 2 | 3 → 3 | 2026-09-22 |
| /blog/automations-small-teams-can-actually-use | — | 200 | self (www) | index, follow | yes | 2 | 2 → 2 | 2026-09-22 |
| **/blog/prompt-engineering-for-business-workflows-that-save-time** | Discovered | 200 | self (www) | index, follow | yes | 2 | 2 → 2 | 2026-09-22 |
| /portfolio/kalyamram | — | 200 | self (www) | index, follow | yes | 2 | 6 → 6 | none declared |
| **/portfolio/multi-format-converter** | URL is unknown to Google | 200 | self (www) | index, follow | yes | 2 | 4 → 4 | none declared |
| **/portfolio/telegram-auto-reply-bot** | Discovered | 200 | self (www) | index, follow | yes | 2 | 2 → 2 | none declared |
| **/portfolio/gitwall-app** | Discovered | 200 | self (www) | index, follow | yes | 2 | 4 → 4 | none declared |
| **/portfolio/reelsxpress** | URL is unknown to Google | 200 | self (www) | index, follow | yes | 2 | 8 → 8 | none declared |
| **/portfolio/bachelor-brother** | Discovered | 200 | self (www) | index, follow | yes | 2 | 1 → 1 | none declared |
| /blog/meta-ads/facebook-ads-audit-checklist | — | 200 | self (www) | index, follow | yes | 2 | 12 → 12 | 2026-09-26 |
| /blog/meta-ads/facebook-ads-cost-india | — | 200 | self (www) | index, follow | yes | 2 | 13 → 13 | 2026-12-14 |
| /blog/meta-ads/facebook-ads-budget-small-business | — | 200 | self (www) | index, follow | yes | 2 | 11 → 6 | 2026-09-22 |
| /blog/meta-ads/facebook-ads-low-quality-leads | — | 200 | self (www) | index, follow | yes | 2 | 12 → 7 | 2026-09-22 |
| /blog/meta-ads/meta-pixel-vs-conversions-api | — | 200 | self (www) | index, follow | yes | 2 | 6 → 6 | 2026-09-22 |
| /blog/meta-ads/facebook-ads-vs-google-ads | — | 200 | self (www) | index, follow | yes | 2 | 2 → 4 | 2026-09-22 |
| /blog/meta-ads/facebook-ads-for-ecommerce | — | 200 | self (www) | index, follow | yes | 2 | 2 → 4 | 2026-09-22 |
| /blog/meta-ads/facebook-retargeting-strategy | — | 200 | self (www) | index, follow | yes | 2 | 2 → 4 | 2026-09-22 |
| /blog/meta-ads/meta-ads-reporting-metrics | — | 200 | self (www) | index, follow | yes | 2 | 2 → 4 | 2026-09-22 |
| /blog/meta-ads/facebook-ads-not-converting | — | 200 | self (www) | index, follow | yes | 2 | 2 → 4 | 2026-09-22 |
| /blog/google-ads/google-ads-audit-checklist | — | 200 | self (www) | index, follow | yes | 2 | 12 → 12 | 2026-09-26 |
| /blog/google-ads/google-ads-cost-india | — | 200 | self (www) | index, follow | yes | 2 | 11 → 11 | 2026-09-22 |
| /blog/google-ads/google-ads-for-local-businesses | — | 200 | self (www) | index, follow | yes | 2 | 11 → 6 | 2026-09-22 |
| /blog/google-ads/google-ads-negative-keywords | — | 200 | self (www) | index, follow | yes | 2 | 11 → 6 | 2026-09-22 |
| **/blog/google-ads/google-ads-conversion-tracking-checklist** | Discovered | 200 | self (www) | index, follow | yes | 2 | 6 → 6 | 2026-09-22 |
| /blog/google-ads/google-ads-keyword-match-types | — | 200 | self (www) | index, follow | yes | 2 | 2 → 4 | 2026-09-22 |
| /blog/google-ads/google-ads-landing-page-checklist | — | 200 | self (www) | index, follow | yes | 2 | 2 → 4 | 2026-09-22 |
| /blog/google-ads/google-ads-low-quality-leads | — | 200 | self (www) | index, follow | yes | 2 | 2 → 4 | 2026-09-22 |
| /blog/google-ads/google-ads-budget-planning | — | 200 | self (www) | index, follow | yes | 2 | 2 → 4 | 2026-09-22 |
| /blog/google-ads/google-ads-reporting-metrics | — | 200 | self (www) | index, follow | yes | 2 | 2 → 4 | 2026-09-22 |
| /blog/ad-creatives/ad-creative-brief-template | — | 200 | self (www) | index, follow | yes | 2 | 11 → 11 | 2026-09-22 |
| /blog/ad-creatives/facebook-ad-design-specs | — | 200 | self (www) | index, follow | yes | 2 | 11 → 11 | 2026-09-22 |
| /blog/ad-creatives/video-ad-script-template | — | 200 | self (www) | index, follow | yes | 2 | 11 → 6 | 2026-09-22 |
| /blog/ad-creatives/ad-hooks-examples | — | 200 | self (www) | index, follow | yes | 2 | 11 → 6 | 2026-09-22 |
| /blog/ad-creatives/ad-creative-testing-framework | — | 200 | self (www) | index, follow | yes | 2 | 6 → 6 | 2026-09-22 |
| /blog/ad-creatives/static-vs-video-ads | — | 200 | self (www) | index, follow | yes | 2 | 2 → 4 | 2026-09-22 |
| /blog/ad-creatives/creative-fatigue | — | 200 | self (www) | index, follow | yes | 2 | 2 → 4 | 2026-09-22 |
| /blog/ad-creatives/ad-copy-examples | — | 200 | self (www) | index, follow | yes | 2 | 2 → 4 | 2026-09-22 |
| **/blog/ad-creatives/video-ad-storyboard-template** | Discovered | 200 | self (www) | index, follow | yes | 2 | 2 → 4 | 2026-09-22 |
| /blog/ad-creatives/ad-creative-performance-metrics | — | 200 | self (www) | index, follow | yes | 2 | 2 → 4 | 2026-09-22 |
| /blog/ugc-videos/digital-presenter-vs-human-ugc | — | 200 | self (www) | index, follow | yes | 2 | 11 → 11 | 2026-09-22 |
| /blog/ugc-videos/digital-presenter-video-workflow | — | 200 | self (www) | index, follow | yes | 2 | 11 → 11 | 2026-09-22 |
| /blog/ugc-videos/product-demo-video-examples | — | 200 | self (www) | index, follow | yes | 2 | 11 → 6 | 2026-09-22 |
| /blog/ugc-videos/video-ad-script-template | — | 200 | self (www) | index, follow | yes | 2 | 11 → 6 | 2026-09-22 |
| **/blog/ugc-videos/ugc-style-video-cost** | Discovered | 200 | self (www) | index, follow | yes | 2 | 6 → 6 | 2026-09-22 |
| **/blog/ugc-videos/presenter-video-brand-consistency** | Duplicate, Google chose different canonical than user | 200 | self (www) | index, follow | yes | 2 | 2 → 4 | 2026-09-22 |
| **/blog/ugc-videos/ugc-style-video-disclosure** | URL is unknown to Google | 200 | self (www) | index, follow | yes | 2 | 2 → 4 | 2026-09-22 |
| /blog/ugc-videos/video-localization-checklist | — | 200 | self (www) | index, follow | yes | 2 | 2 → 4 | 2026-09-22 |
| /blog/ugc-videos/video-quality-checklist | — | 200 | self (www) | index, follow | yes | 2 | 2 → 4 | 2026-09-22 |
| /blog/ugc-videos/ugc-style-ad-examples | — | 200 | self (www) | index, follow | yes | 2 | 2 → 4 | 2026-09-22 |
| /blog/website-development/website-development-brief-template | — | 200 | self (www) | index, follow | yes | 2 | 9 → 9 | 2026-09-22 |
| /blog/website-development/business-website-launch-checklist | — | 200 | self (www) | index, follow | yes | 2 | 8 → 8 | 2026-09-22 |
| /blog/website-development/ecommerce-website-cost-india | — | 200 | self (www) | index, follow | yes | 2 | 8 → 6 | 2026-09-22 |
| /blog/website-development/landing-page-cost-india | — | 200 | self (www) | index, follow | yes | 2 | 9 → 8 | 2026-12-14 |
| /blog/website-development/website-redesign-checklist | — | 200 | self (www) | index, follow | yes | 2 | 7 → 7 | 2026-09-22 |
| /blog/website-development/landing-page-conversion-tracking | — | 200 | self (www) | index, follow | yes | 2 | 4 → 5 | 2026-09-22 |
| /blog/website-development/website-speed-optimization-checklist | — | 200 | self (www) | index, follow | yes | 2 | 2 → 5 | 2026-09-22 |
| /blog/seo-local-seo/local-seo-for-small-business | — | 200 | self (www) | index, follow | yes | 2 | 11 → 11 | 2026-09-22 |
| /blog/seo-local-seo/google-business-profile-optimization-checklist | — | 200 | self (www) | index, follow | yes | 2 | 13 → 13 | 2026-09-22 |
| /blog/seo-local-seo/local-seo-audit-checklist | — | 200 | self (www) | index, follow | yes | 2 | 11 → 6 | 2026-09-22 |
| /blog/seo-local-seo/local-seo-cost-india | — | 200 | self (www) | index, follow | yes | 2 | 16 → 11 | 2026-12-14 |
| /blog/seo-local-seo/local-citations-guide | — | 200 | self (www) | index, follow | yes | 2 | 6 → 6 | 2026-09-22 |
| /blog/seo-local-seo/how-to-request-google-reviews | — | 200 | self (www) | index, follow | yes | 2 | 2 → 4 | 2026-09-22 |
| /blog/seo-local-seo/service-area-business-seo | — | 200 | self (www) | index, follow | yes | 2 | 4 → 6 | 2026-09-22 |
| /blog/seo-local-seo/local-business-schema | — | 200 | self (www) | index, follow | yes | 2 | 2 → 4 | 2026-09-22 |
| **/blog/seo-local-seo/why-website-not-showing-on-google** | URL is unknown to Google | 200 | self (www) | index, follow | yes | 2 | 2 → 7 | 2026-09-22 |
| /blog/seo-local-seo/google-search-console-setup | — | 200 | self (www) | index, follow | yes | 2 | 2 → 4 | 2026-09-22 |
| /blog/meta-ads | — | 200 | self (www) | index, follow | yes | 2 | 2 → 2 | 2026-09-26 |
| /blog/google-ads | — | 200 | self (www) | index, follow | yes | 2 | 2 → 2 | 2026-09-26 |
| /blog/ad-creatives | — | 200 | self (www) | index, follow | yes | 2 | 2 → 2 | 2026-09-22 |
| /blog/ugc-videos | — | 200 | self (www) | index, follow | yes | 2 | 2 → 2 | 2026-09-22 |
| /blog/website-development | — | 200 | self (www) | index, follow | yes | 2 | 8 → 8 | 2026-09-22 |
| /blog/seo-local-seo | — | 200 | self (www) | index, follow | yes | 2 | 5 → 5 | 2026-09-22 |
| /about/rahul-reddy-adelli | — | 200 | self (www) | index, follow | yes | 2 | 67 → 67 | 2026-09-22 |

## 5. Fixes completed per URL

| URL | Fix |
|---|---|
| **/website-development-under-10000** | **Purpose:** the one offer that fits under Rs. 10,000: the landing page at `{price:landing-page-basic}`.<br>**Content:** intro, highlights, inclusions, a "What does not fit" section, price and FAQs rewritten around the real package and its limits: one page; several pages need the business website (`{price:website}`); stores, logins and dashboards are custom; monthly SEO is separate; domain and hosting are paid directly.<br>**Route:** now loads D1 prices.<br>**Form:** the enquiry preselects `landing-page-basic`.<br>**Other:** `areaServed` India; `updatedAt` 2026-12-14.<br>**Links:** 4 contextual links out; inbound 1 → 5. |
| **/affordable-website-development** | **Purpose:** a package chooser for small budgets. When to choose the landing page and when the business website. Monthly SEO, redesign and custom work kept separate.<br>**Prices and form:** D1 prices with price cards, currency links to the hubs, and the enquiry preselects `website`.<br>**Content:** new FAQ "What is the cheapest ReddyStack website?". Related guide switched to the landing page versus website comparison.<br>**Links:** inbound 1 → 3. |
| **/affordable-website-development-for-startups** | **Purpose:** match the build to the startup's evidence: landing page to test one message, business website once customers compare services, MVP when a product is needed.<br>**Prices:** D1 prices.<br>**Links:** linked to the MVP page and the comparison article; inbound 1 → 3. |
| **/website-redesign-services** | Inbound 2 → 4, from /affordable-website-development and /service/seo-websites. Content already reworked on 14 December. |
| **/service/seo-websites** | Two related links added: redesign, and "Live but not on Google?". Its role ("how the build is delivered") is unchanged. |
| **/blog/seo-local-seo/why-website-not-showing-on-google** | Linked from /seo-services and /service/seo-local-seo, where a buyer with that problem reads, plus the related-guides ring. Inbound 2 → 7. |
| **/blog/landing-pages-vs-seo-websites-what-should-you-launch-first** | Added a quick decision rule (landing page, small website or redesign) and the package distinction, without figures: blog strings cannot hold price tokens. `updatedAt` 2026-12-14. Inbound 8 → 10. |
| **/blog/how-seo-websites-help-startups-get-better-leads** | Added how to separate the one-time SEO-ready build from monthly SEO when comparing quotes, and which package suits a startup at which stage. `updatedAt` 2026-12-14. No results or testimonials invented. |
| **/portfolio/reelsxpress** | No change needed: 8 contextual inbound links from relevant service pages. Portfolio pages carry no lastmod; none was invented. |
| **/blog/ugc-videos/presenter-video-brand-consistency** | Canonical verified (section 8). Inbound 2 → 4 via the ring. |
| **/pricing**, **/seo-services**, **/landing-page-development-for-lead-generation** | **Not resubmitted.**<br>/pricing: lastmod corrected to 2026-12-14.<br>/seo-services: one link to the not-on-Google guide. |
| /website-development (protected) | Title, H1, URL and price-led opening unchanged. Three links added to the budget pages. |
| /how-much-does-a-website-cost-in-india | Main content, title, H1 and URL unchanged. Two links rendered under the existing comparison link. |
| Six hubs | **Sitemap:** lastmod 2026-12-07 → 2026-12-14.<br>**FAQs:** one new FAQ on /ae, /us, /uk, /ca and /sg saying who does the work, using each hub's own prices. No local office claimed.<br>**Titles:** held. |
| /website-and-seo-services-hyderabad | FAQ "Who does the website development and SEO work?" (D1 prices). |
| All 25 previously under-linked category guides | The related-guides ring gives every one of them inbound links from two sibling guides. This is a discovery improvement; 4 of the 25 are among Google's 33 exclusions. |

## 6. Internal linking before and after

| URL | Contextual inbound before → after |
|---|---|
| /website-development-under-10000 | 1 → 5 |
| /affordable-website-development | 1 → 3 |
| /affordable-website-development-for-startups | 1 → 3 |
| /website-redesign-services | 2 → 4 |
| /blog/seo-local-seo/why-website-not-showing-on-google | 2 → 7 |
| /blog/ugc-videos/presenter-video-brand-consistency | 2 → 4 |
| /blog/landing-pages-vs-seo-websites-what-should-you-launch-first | 8 → 10 |
| /website-development | 19 → 22 |
| Category guides (57) | minimum 2 → 4; 25 guides were at 2 |

Every new link:
- is a server-rendered `<a>` with descriptive anchor text, inside the page's existing related-links or FAQ structure;
- is not in a footer link block;
- is not a navigation change.

One count went down: /blog/how-seo-websites-help-startups-get-better-leads, 9 → 8. /affordable-website-development now points its related guide at the comparison article instead. The full per-URL before and after is in section 4.

## 7. Sitemap modification date corrections

| URL | Before | After | Reason |
|---|---|---|---|
| /in, /ae, /us, /uk, /ca, /sg | 2026-12-07 (one shared constant) | 2026-12-14, from each hub's `updatedAt` in `marketPlan` | 86800f3 added a buyer section and FAQs to every hub |
| /pricing | 2026-12-13 | 2026-12-14 | 86800f3 changed its description and copy |
| 3 budget pages, 2 articles | none or 2026-09-22 | 2026-12-14 | Substantive edits in this phase |

Preserved:
- 126 unique URLs;
- hreflang alternates and x-default (7 x-default entries);
- country URLs;
- Builders URLs;
- redirects.

New test in `src/lib/markets.test.ts`:
- every published hub has a real, past `YYYY-MM-DD` date, no earlier than its last content release;
- `sitemap.ts` never calls `new Date()` or `Date.now()`;
- hub lastmod comes from each hub.

The test compares against the local date: UTC is still the day before in India early in the morning, which made the first version fail falsely.

## 8. Canonical and redirect evidence

| Check | Result |
|---|---|
| `/blog/ai-ugc-videos/ai-video-brand-consistency` | **308**, in one hop, to `/blog/ugc-videos/presenter-video-brand-consistency` (`next.config.mjs` permanent redirect) |
| New URL | 200 |
| New URL canonical | `https://www.reddystack.com/blog/ugc-videos/presenter-video-brand-consistency` (self) |
| In sitemap | yes |
| Internal links to any `/blog/ai-ugc-videos/` URL across all 126 rendered pages | **0** |
| Redirect definitions and `check-seo-routes` legacy redirect assertions | unchanged and passing |

Google's choice of the old canonical should clear as it recrawls the redirect. I found no on-site cause.

## 9. Commercial intent and overlap review

| Page | Distinct customer purpose | Package and enquiry preselect |
|---|---|---|
| /website-development (protected, indexed) | The main business website package: up to 5 pages | website |
| /service/seo-websites | How the website build is delivered (process, structure, SEO setup) | website |
| /affordable-website-development | Choosing between the landing page and business website on a small budget | website |
| /website-development-under-10000 | The one-page landing page, the only offer under Rs. 10,000, and its limits | landing-page-basic |
| /affordable-website-development-for-startups | Which build matches a startup's stage of evidence | website |
| /website-redesign-services | Rebuilding an existing site, quoted after review | website |
| /how-much-does-a-website-cost-in-india | Price comparison of one page against five (unchanged) | both |

What each service is, as the pages now say it:
- **Landing page:** one page, one offer.
- **Business website:** up to 5 pages.
- **SEO-ready website development:** the one-time build quality inside both website packages.
- **Recurring SEO:** monthly, separate.
- **Redesign:** quoted after review.
- **Custom development:** applications, automations and MVPs, quoted.

Safeguards:
- **Prices:** every figure comes from a D1 token, and no hardcoded price was added. A rendered scan of all 126 pages found 0 unfilled tokens.
- **Untouched:** country pricing, enquiry source, package preselection and calculator behaviour (all verified in section 14). No new URLs.

## 10. All 90 mapped keyword coverage results (updated in Phase 2A.2)

**What was wrong.** The Phase 2A classifier removed modifiers (affordable, pricing, agency, company, place names) before matching, and counted a phrase as COVERED when its reduced terms appeared in a title or heading. 41 of the 47 "COVERED" results rested on that. Those classes are withdrawn.

**Method** — The supplementary word and geographic columns use the Phase 2A.1 heuristic, including prefix and synonym matches. They cannot establish intent coverage. [The repeatable check](../scripts/check-studio-keywords.mjs) verifies whole-word phrases and real enquiry anchors by service cluster and source page.
- **Row set:** 90 mapped records from the adoption plan.
- **Rendered pages:** each owner page and its supporting pages, on the corrected build.
- **Separate columns:** each kind of evidence is its own column with its own total; none is merged into one class.
  - **Exact wording:** the whole phrase with every modifier, and where it appears.
  - **Terms absent** lists terms the heuristic did not find. Check actual copy before deciding whether to edit.
  - **Commercial offer:** the page carries an enquiry link preselecting the matching package.
  - **Geographic:** whether a place named in the phrase is named on the page.
  - **Supporting pages:** each one is marked "exact" or "all terms" where that holds.
- **Decision is not a coverage class.** Held means the cluster was deliberately left unchanged. It is a separate column.

**Reading the results:**
- Semantic coverage does not need exact wording, and no exact phrase was forced into copy.
- Most missing terms are provider-type words. A one-founder business should not call itself an agency or company, so those stay gaps by design.
- None of this is a ranking, impression or conversion claim.

| Evidence dimension | Result across the 90 mapped records |
|---|---|
| Exact wording (whole phrase, every modifier kept) | title 1, H1 1, heading 0, body 3, **none 85** |
| Term stems found before synonym expansion | 50 |
| Approximate term matches with variant expansion | **57** all terms; 33 most terms; 0 few |
| Commercial offer: the page links an enquiry preselecting the matching package | 90 (verified service and source) |
| Geographic: phrase names a place | 35; the page names it in all 35 (other 55 have no place; market comes from the country page) |
| Decision: cluster intentionally held, no edit | 22 records in 8 clusters (11 of them missing a term) |
| Decision: implemented in an earlier phase | 68 |

### All 90 mapped records

| # | Keyword | Market | Vol. | Cluster | Owner | Exact wording | Terms absent (modifiers kept) | Commercial offer | Geographic | Supporting pages | Decision | Remaining gap |
|---|---|---|---:|---|---|---|---|---|---|---|---|---|
| 1 | seo packages india | India | 880 | IN-SEO-1 | /in | none | none | offer + enquiry for seo | names india | /seo-services (all terms), /pricing (all terms), /service/seo-local-seo (all terms) | Implemented in an earlier phase | no exact wording |
| 2 | affordable seo packages in india | India | 110 | IN-SEO-1 | /in | none | none | offer + enquiry for seo | names india | /seo-services (all terms), /pricing, /service/seo-local-seo (all terms) | Implemented in an earlier phase | no exact wording |
| 3 | affordable seo packages india | India | 110 | IN-SEO-1 | /in | none | none | offer + enquiry for seo | names india | /seo-services (all terms), /pricing, /service/seo-local-seo (all terms) | Implemented in an earlier phase | no exact wording |
| 4 | seo package services | India | 110 | IN-SEO-1 | /in | none | none | offer + enquiry for seo | no place in phrase; page serves India | /seo-services (all terms), /pricing (all terms), /service/seo-local-seo (all terms) | Implemented in an earlier phase | no exact wording |
| 5 | affordable seo services | India | 480 | IN-SEO-1 | /in | none | none | offer + enquiry for seo | no place in phrase; page serves India | /seo-services (all terms), /pricing, /service/seo-local-seo (all terms) | Implemented in an earlier phase | no exact wording |
| 6 | affordable seo services for small business | India | 320 | IN-SEO-1 | /in | none | small | offer + enquiry for seo | no place in phrase; page serves India | /seo-services (all terms), /pricing, /service/seo-local-seo (all terms) | Implemented in an earlier phase | no exact wording; absent: small |
| 7 | best seo services in india | India | 480 | IN-SEO-1 | /in | none | best | offer + enquiry for seo | names india | /seo-services, /pricing, /service/seo-local-seo | Implemented in an earlier phase | no exact wording; absent: best |
| 8 | local seo services india | India | 590 | IN-SEO-2 | /service/seo-local-seo | none | none | offer + enquiry for seo | names india | /in (all terms), /seo-services (all terms), /blog/seo-local-seo/local-seo-cost-india (all terms) | Implemented in an earlier phase | no exact wording |
| 9 | local seo services | India | 1900 | IN-SEO-2 | /service/seo-local-seo | title | none | offer + enquiry for seo | no place in phrase; page serves India | /in (all terms), /seo-services (exact), /blog/seo-local-seo/local-seo-cost-india (exact) | Implemented in an earlier phase | none found |
| 10 | local seo services in india | India | 140 | IN-SEO-2 | /service/seo-local-seo | none | none | offer + enquiry for seo | names india | /in (all terms), /seo-services (all terms), /blog/seo-local-seo/local-seo-cost-india (all terms) | Implemented in an earlier phase | no exact wording |
| 11 | local seo services for small business | India | 260 | IN-SEO-2 | /service/seo-local-seo | none | none | offer + enquiry for seo | no place in phrase; page serves India | /in, /seo-services (all terms), /blog/seo-local-seo/local-seo-cost-india (all terms) | Implemented in an earlier phase | no exact wording |
| 12 | seo price in india | India | 1000 | IN-SEO-3 | /blog/seo-local-seo/local-seo-cost-india | none | none | offer + enquiry for seo | names india | /in (all terms), /service/seo-local-seo (all terms), /pricing (all terms) | Implemented in an earlier phase | no exact wording |
| 13 | seo package prices | India | 170 | IN-SEO-3 | /blog/seo-local-seo/local-seo-cost-india | none | none | offer + enquiry for seo | no place in phrase; page serves India | /in (all terms), /service/seo-local-seo (all terms), /pricing (all terms) | Implemented in an earlier phase | no exact wording |
| 14 | local seo services in hyderabad | India | 1300 | IN-HYD-SEO | /website-and-seo-services-hyderabad | body | none | offer + enquiry for seo | names hyderabad | /in (all terms), /service/seo-local-seo (exact) | Implemented in an earlier phase | none found |
| 15 | seo services in hyderabad | India | 1300 | IN-HYD-SEO | /website-and-seo-services-hyderabad | body | none | offer + enquiry for seo | names hyderabad | /in (all terms), /service/seo-local-seo (exact) | Implemented in an earlier phase | none found |
| 16 | seo company in hyderabad | India | 880 | IN-HYD-SEO | /website-and-seo-services-hyderabad | none | none | offer + enquiry for seo | names hyderabad | /in, /service/seo-local-seo | Implemented in an earlier phase | no exact wording |
| 17 | seo expert in hyderabad | India | 480 | IN-HYD-SEO | /website-and-seo-services-hyderabad | body | none | offer + enquiry for seo | names hyderabad | /in, /service/seo-local-seo | Implemented in an earlier phase | none found |
| 18 | best seo services in hyderabad | India | 720 | IN-HYD-SEO | /website-and-seo-services-hyderabad | none | best | offer + enquiry for seo | names hyderabad | /in, /service/seo-local-seo | Implemented in an earlier phase | no exact wording; absent: best |
| 19 | website development company in hyderabad | India | 1000 | IN-HYD-WEB | /website-and-seo-services-hyderabad | none | none | offer + enquiry for website | names hyderabad | /website-development, /pricing | Implemented in an earlier phase | no exact wording |
| 20 | web designing services in hyderabad | India | 260 | IN-HYD-WEB | /website-and-seo-services-hyderabad | H1 | none | offer + enquiry for website | names hyderabad | /website-development, /pricing | Implemented in an earlier phase | none found |
| 21 | web design services for small business | India | 110 | IN-WEB-1 | /website-development | none | none | offer + enquiry for website | no place in phrase; page serves India | /in, /website-development-under-10000 (all terms), /how-much-does-a-website-cost-in-india (link only) | Implemented in an earlier phase | no exact wording |
| 22 | facebook ads management pricing | United States | 110 | US-ADS-1 | /us | none | none | offer + enquiry for meta-ads | no place in phrase; page serves United States | /service/meta-ads (all terms), /pricing (all terms) | Implemented in an earlier phase | no exact wording |
| 23 | hire facebook ads expert | United States | 140 | US-ADS-1 | /us | none | expert | offer + enquiry for meta-ads | no place in phrase; page serves United States | /service/meta-ads, /pricing | Implemented in an earlier phase | no exact wording; absent: expert |
| 24 | hire landing page designer | United States | 70 | US-LP-1 | /us | none | designer | offer + enquiry for landing-page-basic | no place in phrase; page serves United States | /landing-page-development-for-lead-generation | Held: cluster intentionally unchanged | no exact wording; absent: designer |
| 25 | affordable web design | United States | 2900 | US-WEB-1 | /us | none | none | offer + enquiry for website | no place in phrase; page serves United States | /website-development (all terms), /service/seo-websites, /industries/contractors | Held: cluster intentionally unchanged | no exact wording |
| 26 | affordable web design for small business | United States | 1300 | US-WEB-1 | /us | none | small | offer + enquiry for website | no place in phrase; page serves United States | /website-development (all terms), /service/seo-websites, /industries/contractors | Held: cluster intentionally unchanged | no exact wording; absent: small |
| 27 | affordable website design | United States | 2400 | US-WEB-1 | /us | none | none | offer + enquiry for website | no place in phrase; page serves United States | /website-development (all terms), /service/seo-websites, /industries/contractors | Held: cluster intentionally unchanged | no exact wording |
| 28 | small business web design services | United States | 1000 | US-WEB-1 | /us | none | small | offer + enquiry for website | no place in phrase; page serves United States | /website-development (all terms), /service/seo-websites (all terms), /industries/contractors (all terms) | Held: cluster intentionally unchanged | no exact wording; absent: small |
| 29 | cheap website design for small business | United States | 140 | US-WEB-1 | /us | none | small | offer + enquiry for website | no place in phrase; page serves United States | /website-development (all terms), /service/seo-websites, /industries/contractors | Held: cluster intentionally unchanged | no exact wording; absent: small |
| 30 | local seo services | United States | 27100 | US-SEO-1 | /us | none | none | offer + enquiry for seo | no place in phrase; page serves United States | /service/seo-local-seo (exact), /seo-services (exact) | Held: cluster intentionally unchanged | no exact wording |
| 31 | best local seo service | United States | 720 | US-SEO-1 | /us | none | best | offer + enquiry for seo | no place in phrase; page serves United States | /service/seo-local-seo, /seo-services | Held: cluster intentionally unchanged | no exact wording; absent: best |
| 32 | affordable local seo services | United States | 2400 | US-SEO-1 | /us | none | none | offer + enquiry for seo | no place in phrase; page serves United States | /service/seo-local-seo (exact), /seo-services (all terms) | Held: cluster intentionally unchanged | no exact wording |
| 33 | hvac local seo services | United States | 260 | US-SEO-2 | /industries/contractors | none | none | offer + enquiry for seo | no place in phrase; page serves United States | /us, /service/seo-local-seo | Implemented in an earlier phase | no exact wording |
| 34 | small business web design services | United Kingdom | 110 | UK-WEB-1 | /uk | none | small | offer + enquiry for website | no place in phrase; page serves United Kingdom | /website-development (all terms), /service/seo-websites (all terms), /industries/contractors (all terms) | Implemented in an earlier phase | no exact wording; absent: small |
| 35 | web design company uk | United Kingdom | 1300 | UK-WEB-1 | /uk | none | company | offer + enquiry for website | names uk | /website-development, /service/seo-websites, /industries/contractors | Implemented in an earlier phase | no exact wording; absent: company |
| 36 | web design services | United Kingdom | 3600 | UK-WEB-1 | /uk | none | none | offer + enquiry for website | no place in phrase; page serves United Kingdom | /website-development (all terms), /service/seo-websites (all terms), /industries/contractors (all terms) | Implemented in an earlier phase | no exact wording |
| 37 | web design company | United Kingdom | 6600 | UK-WEB-1 | /uk | none | company | offer + enquiry for website | no place in phrase; page serves United Kingdom | /website-development, /service/seo-websites, /industries/contractors | Implemented in an earlier phase | no exact wording; absent: company |
| 38 | electrician website design | United Kingdom | 320 | UK-WEB-2 | /industries/contractors | none | none | offer + enquiry for website | no place in phrase; page serves United Kingdom | /uk (all terms) | Implemented in an earlier phase | no exact wording |
| 39 | local seo services | United Kingdom | 5400 | UK-SEO-1 | /uk | none | none | offer + enquiry for seo | no place in phrase; page serves United Kingdom | /service/seo-local-seo (exact), /seo-services (exact) | Implemented in an earlier phase | no exact wording |
| 40 | local seo services in uk | United Kingdom | 1300 | UK-SEO-1 | /uk | none | none | offer + enquiry for seo | names uk | /service/seo-local-seo (all terms), /seo-services (all terms) | Implemented in an earlier phase | no exact wording |
| 41 | local seo marketing services | United Kingdom | 480 | UK-SEO-1 | /uk | none | marketing | offer + enquiry for seo | no place in phrase; page serves United Kingdom | /service/seo-local-seo, /seo-services | Implemented in an earlier phase | no exact wording; absent: marketing |
| 42 | local business seo service | United Kingdom | 140 | UK-SEO-1 | /uk | none | none | offer + enquiry for seo | no place in phrase; page serves United Kingdom | /service/seo-local-seo (all terms), /seo-services (all terms) | Implemented in an earlier phase | no exact wording |
| 43 | seo services for local businesses | United Kingdom | 110 | UK-SEO-1 | /uk | none | none | offer + enquiry for seo | no place in phrase; page serves United Kingdom | /service/seo-local-seo (all terms), /seo-services (all terms) | Implemented in an earlier phase | no exact wording |
| 44 | local seo services for small businesses | United Kingdom | 170 | UK-SEO-1 | /uk | none | small | offer + enquiry for seo | no place in phrase; page serves United Kingdom | /service/seo-local-seo (exact), /seo-services (all terms) | Implemented in an earlier phase | no exact wording; absent: small |
| 45 | local seo service | United Kingdom | 1600 | UK-SEO-1 | /uk | none | none | offer + enquiry for seo | no place in phrase; page serves United Kingdom | /service/seo-local-seo (all terms), /seo-services (all terms) | Implemented in an earlier phase | no exact wording |
| 46 | local seo agency | United Kingdom | 3600 | UK-SEO-1 | /uk | none | agency | offer + enquiry for seo | no place in phrase; page serves United Kingdom | /service/seo-local-seo, /seo-services | Implemented in an earlier phase | no exact wording; absent: agency |
| 47 | local seo service company | United Kingdom | 140 | UK-SEO-1 | /uk | none | company | offer + enquiry for seo | no place in phrase; page serves United Kingdom | /service/seo-local-seo, /seo-services | Implemented in an earlier phase | no exact wording; absent: company |
| 48 | local seo services for businesses | United Kingdom | 210 | UK-SEO-1 | /uk | none | none | offer + enquiry for seo | no place in phrase; page serves United Kingdom | /service/seo-local-seo (all terms), /seo-services (all terms) | Implemented in an earlier phase | no exact wording |
| 49 | local organic seo services | United Kingdom | 110 | UK-SEO-1 | /uk | none | organic | offer + enquiry for seo | no place in phrase; page serves United Kingdom | /service/seo-local-seo, /seo-services | Implemented in an earlier phase | no exact wording; absent: organic |
| 50 | seo services for local business | United Kingdom | 260 | UK-SEO-1 | /uk | none | none | offer + enquiry for seo | no place in phrase; page serves United Kingdom | /service/seo-local-seo (all terms), /seo-services (all terms) | Implemented in an earlier phase | no exact wording |
| 51 | best local seo services | United Kingdom | 260 | UK-SEO-1 | /uk | none | best | offer + enquiry for seo | no place in phrase; page serves United Kingdom | /service/seo-local-seo, /seo-services | Implemented in an earlier phase | no exact wording; absent: best |
| 52 | plumbing contractor local seo services | United Kingdom | 260 | UK-SEO-2 | /industries/contractors | none | none | offer + enquiry for seo | no place in phrase; page serves United Kingdom | /uk, /service/seo-local-seo | Held: cluster intentionally unchanged | no exact wording |
| 53 | local seo services dubai | United Arab Emirates | 170 | AE-SEO-1 | /ae | none | none | offer + enquiry for seo | names dubai | /service/seo-local-seo, /seo-services | Implemented in an earlier phase | no exact wording |
| 54 | small business seo services | United Arab Emirates | 90 | AE-SEO-1 | /ae | none | small | offer + enquiry for seo | no place in phrase; page serves United Arab Emirates | /service/seo-local-seo (all terms), /seo-services (all terms) | Implemented in an earlier phase | no exact wording; absent: small |
| 55 | seo services abu dhabi | United Arab Emirates | 4400 | AE-SEO-1 | /ae | none | none | offer + enquiry for seo | names abu dhabi | /service/seo-local-seo, /seo-services | Implemented in an earlier phase | no exact wording |
| 56 | web design services abu dhabi | United Arab Emirates | 320 | AE-WEB-1 | /ae | none | none | offer + enquiry for website | names abu dhabi | /website-development | Implemented in an earlier phase | no exact wording |
| 57 | website design abu dhabi | United Arab Emirates | 590 | AE-WEB-1 | /ae | none | none | offer + enquiry for website | names abu dhabi | /website-development | Implemented in an earlier phase | no exact wording |
| 58 | web design company abu dhabi | United Arab Emirates | 320 | AE-WEB-1 | /ae | none | none | offer + enquiry for website | names abu dhabi | /website-development | Implemented in an earlier phase | no exact wording |
| 59 | web design services in dubai | United Arab Emirates | 210 | AE-WEB-2 | /ae | none | none | offer + enquiry for website | names dubai | /website-development | Implemented in an earlier phase | no exact wording |
| 60 | website design dubai | United Arab Emirates | 3600 | AE-WEB-2 | /ae | none | none | offer + enquiry for website | names dubai | /website-development | Implemented in an earlier phase | no exact wording |
| 61 | web developer dubai | United Arab Emirates | 320 | AE-WEB-2 | /ae | none | developer | offer + enquiry for website | names dubai | /website-development | Implemented in an earlier phase | no exact wording; absent: developer |
| 62 | freelance web designer dubai | United Arab Emirates | 140 | AE-WEB-2 | /ae | none | designer | offer + enquiry for website | names dubai | /website-development | Implemented in an earlier phase | no exact wording; absent: designer |
| 63 | freelance web developer dubai | United Arab Emirates | 50 | AE-WEB-2 | /ae | none | developer | offer + enquiry for website | names dubai | /website-development | Implemented in an earlier phase | no exact wording; absent: developer |
| 64 | web design & development services | United Arab Emirates | 30 | AE-WEB-2 | /ae | none | development | offer + enquiry for website | no place in phrase; page serves United Arab Emirates | /website-development | Implemented in an earlier phase | no exact wording; absent: development |
| 65 | small business seo services | Canada | 480 | CA-SEO-1 | /ca | none | none | offer + enquiry for seo | no place in phrase; page serves Canada | /service/seo-local-seo (all terms), /seo-services (all terms) | Implemented in an earlier phase | no exact wording |
| 66 | local seo services for small business | Canada | 390 | CA-SEO-1 | /ca | none | none | offer + enquiry for seo | no place in phrase; page serves Canada | /service/seo-local-seo (all terms), /seo-services (all terms) | Implemented in an earlier phase | no exact wording |
| 67 | local seo services canada | Canada | 170 | CA-SEO-1 | /ca | none | none | offer + enquiry for seo | names canada | /service/seo-local-seo (all terms), /seo-services (all terms) | Implemented in an earlier phase | no exact wording |
| 68 | local seo service | Canada | 880 | CA-SEO-1 | /ca | none | none | offer + enquiry for seo | no place in phrase; page serves Canada | /service/seo-local-seo (all terms), /seo-services (all terms) | Implemented in an earlier phase | no exact wording |
| 69 | local seo service provider | Canada | 140 | CA-SEO-1 | /ca | none | provider | offer + enquiry for seo | no place in phrase; page serves Canada | /service/seo-local-seo, /seo-services | Implemented in an earlier phase | no exact wording; absent: provider |
| 70 | local seo marketing services | Canada | 590 | CA-SEO-1 | /ca | none | none | offer + enquiry for seo | no place in phrase; page serves Canada | /service/seo-local-seo, /seo-services | Implemented in an earlier phase | no exact wording |
| 71 | local seo optimisation services | Canada | 140 | CA-SEO-1 | /ca | none | optimisation | offer + enquiry for seo | no place in phrase; page serves Canada | /service/seo-local-seo (all terms), /seo-services | Implemented in an earlier phase | no exact wording; absent: optimisation |
| 72 | local seo consultant services | Canada | 70 | CA-SEO-1 | /ca | none | none | offer + enquiry for seo | no place in phrase; page serves Canada | /service/seo-local-seo, /seo-services | Implemented in an earlier phase | no exact wording |
| 73 | local seo services agency | Canada | 90 | CA-SEO-1 | /ca | none | none | offer + enquiry for seo | no place in phrase; page serves Canada | /service/seo-local-seo, /seo-services | Implemented in an earlier phase | no exact wording |
| 74 | digital marketing company local seo services | Canada | 140 | CA-SEO-1 | /ca | none | none | offer + enquiry for seo | no place in phrase; page serves Canada | /service/seo-local-seo, /seo-services | Implemented in an earlier phase | no exact wording |
| 75 | meta ads agency | Canada | 210 | CA-ADS-1 | /ca | none | none | offer + enquiry for meta-ads | no place in phrase; page serves Canada | /service/meta-ads | Held: cluster intentionally unchanged | no exact wording |
| 76 | instagram ads agency | Canada | 110 | CA-ADS-1 | /ca | none | none | offer + enquiry for meta-ads | no place in phrase; page serves Canada | /service/meta-ads | Held: cluster intentionally unchanged | no exact wording |
| 77 | facebook ads management services | Canada | 70 | CA-ADS-1 | /ca | none | none | offer + enquiry for meta-ads | no place in phrase; page serves Canada | /service/meta-ads (all terms) | Held: cluster intentionally unchanged | no exact wording |
| 78 | affordable web design for small business | Canada | 90 | CA-WEB-1 | /ca | none | affordable | offer + enquiry for website | no place in phrase; page serves Canada | /website-development (all terms) | Held: cluster intentionally unchanged | no exact wording; absent: affordable |
| 79 | local seo services singapore | Singapore | 3600 | SG-SEO-1 | /sg | none | none | offer + enquiry for seo | names singapore | /service/seo-local-seo (all terms), /seo-services (all terms) | Implemented in an earlier phase | no exact wording |
| 80 | local seo singapore | Singapore | 390 | SG-SEO-1 | /sg | none | none | offer + enquiry for seo | names singapore | /service/seo-local-seo (all terms), /seo-services (all terms) | Implemented in an earlier phase | no exact wording |
| 81 | local seo agency | Singapore | 170 | SG-SEO-1 | /sg | none | agency | offer + enquiry for seo | no place in phrase; page serves Singapore | /service/seo-local-seo, /seo-services | Implemented in an earlier phase | no exact wording; absent: agency |
| 82 | small business seo services | Singapore | 110 | SG-SEO-1 | /sg | none | small | offer + enquiry for seo | no place in phrase; page serves Singapore | /service/seo-local-seo (all terms), /seo-services (all terms) | Implemented in an earlier phase | no exact wording; absent: small |
| 83 | singapore web design services | Singapore | 70 | SG-WEB-1 | /sg | none | none | offer + enquiry for website | names singapore | /website-development (all terms) | Held: cluster intentionally unchanged | no exact wording |
| 84 | web design singapore price | Singapore | 260 | SG-WEB-1 | /sg | none | none | offer + enquiry for website | names singapore | /website-development (all terms) | Held: cluster intentionally unchanged | no exact wording |
| 85 | web design and development services | Singapore | 70 | SG-WEB-1 | /sg | none | development | offer + enquiry for website | no place in phrase; page serves Singapore | /website-development (all terms) | Held: cluster intentionally unchanged | no exact wording; absent: development |
| 86 | freelance web designer singapore | Singapore | 210 | SG-WEB-1 | /sg | none | designer | offer + enquiry for website | names singapore | /website-development | Held: cluster intentionally unchanged | no exact wording; absent: designer |
| 87 | freelance web developer singapore | Singapore | 90 | SG-WEB-1 | /sg | none | developer | offer + enquiry for website | names singapore | /website-development | Held: cluster intentionally unchanged | no exact wording; absent: developer |
| 88 | freelance web design singapore | Singapore | 40 | SG-WEB-1 | /sg | none | none | offer + enquiry for website | names singapore | /website-development | Held: cluster intentionally unchanged | no exact wording |
| 89 | freelance web designers in singapore | Singapore | 30 | SG-WEB-1 | /sg | none | designers | offer + enquiry for website | names singapore | /website-development | Held: cluster intentionally unchanged | no exact wording; absent: designers |
| 90 | facebook ad agency | Singapore | 50 | SG-ADS-1 | /sg | none | agency | offer + enquiry for meta-ads | no place in phrase; page serves Singapore | /service/meta-ads | Held: cluster intentionally unchanged | no exact wording; absent: agency |

## 11. High-volume keyword coverage (manual, corrected in Phase 2A.1)

**Scope:** the 18 mapped country–keyword combinations above 1,000 estimated monthly searches, each judged by hand against the rendered page.

**Prices quoted** are the country prices in `countryHubs.ts` and the India D1 prices, as rendered.

**Verdict scale:**
- **Answered:** the buyer's question is answered on the page, with a priced offer.
- **Answered, modifier unmet:** the page answers the question but does not support one modifier.
- **Held:** the cluster is deliberately unchanged.

| # | Keyword (market, volume) | Buyer question | Rendered evidence on the owner page | Exact wording | Verdict |
|---|---|---|---|---|---|
| 1 | local seo services (US, 27,100) | Who can do local SEO for my US business, and for how much? | /us H1 "Web design and local SEO for US service businesses"; SEO card $199 a month with an enquiry preselecting SEO | none | Answered. **Held** (US-SEO-1, Meta ads test) |
| 2 | web design company (UK, 6,600) | Which company can design my business website, and what will it cost? | /uk H1 "Fixed-price website design and local SEO for UK businesses"; website £359 one time | none | **Answered, modifier unmet:** "company" does not appear; the page describes one founder, Rahul Reddy, which is accurate |
| 3 | local seo services (UK, 5,400) | Who does local SEO for UK businesses, and what is included? | /uk FAQ "Is local SEO the same as paying for ads?", answered with "your Google Business Profile, fixes and new content on your own pages, rank tracking and a plain monthly report", £159 a month | none | Answered |
| 4 | seo services abu dhabi (AE, 4,400) | Can someone do SEO for my Abu Dhabi business? | /ae H1 "Website design and local SEO for UAE businesses"; SEO AED 729 a month; Abu Dhabi is named only in a website example: "A website for an Abu Dhabi business, up to five pages for AED 1,649" | none | **Answered, modifier unmet:** place and service are each answered, but not together |
| 5 | web design services (UK, 3,600) | Who offers web design services for my UK business? | /uk: "Website design packages are priced in pounds; local SEO and Meta ads are available separately." | none | Answered |
| 6 | local seo agency (UK, 3,600) | Which agency can run my local SEO? | /uk local SEO offer at £159 a month; no "agency" claim | none | **Answered, modifier unmet:** "agency" is correctly not claimed |
| 7 | website design dubai (AE, 3,600) | What does website design cost in Dubai? | /ae FAQ "How much does website design cost in Dubai with you?", answered at AED 1,649 for up to 5 pages, remote delivery stated | none | Answered |
| 8 | local seo services singapore (SG, 3,600) | Who can do local SEO for a Singapore SME? | /sg H1 "Mobile-first web design and local SEO for Singapore SMEs"; "Local SEO pays for the work around them, for one location, priced in Singapore dollars"; S$269 a month | none | Answered |
| 9 | affordable web design (US, 2,900) | Where can I get web design at a low, clear price? | /us: "Each package lists what is included, priced in US dollars and fixed in writing before work starts."; website $449 | none | **Answered, modifier unmet:** "affordable" is shown by the fixed public price, not by that word. **Held** (US-WEB-1) |
| 10 | affordable website design (US, 2,400) | Same as #9 | Same as #9 | none | **Answered, modifier unmet. Held** (US-WEB-1) |
| 11 | affordable local seo services (US, 2,400) | Is there local SEO I can afford, with a clear price? | /us SEO card $199 a month, fixed in writing | none | **Answered, modifier unmet. Held** (US-SEO-1) |
| 12 | local seo services (IN, 1,900) | Who offers local SEO in India, and what does it cost? | /service/seo-local-seo title "Affordable Local SEO Services for Small Businesses"; "Local SEO is ₹9,999 a month in India." | **title** | Answered |
| 13 | local seo service (UK, 1,600) | Same as #3 | Same as #3 | none | Answered |
| 14 | local seo services in hyderabad (IN, 1,300) | Is there a local SEO provider in Hyderabad, and what does it cost? | /website-and-seo-services-hyderabad H1 "Local SEO and web designing services in Hyderabad, from a Hyderabad founder."; FAQ "Do you offer local SEO services in Hyderabad?", answered at ₹9,999 a month | **body** | Answered |
| 15 | seo services in hyderabad (IN, 1,300) | Same as #14 | Same as #14 | **body** | Answered |
| 16 | affordable web design for small business (US, 1,300) | Can a small business get affordable web design? | /us addresses "US service businesses"; "small" and "affordable" do not appear | none | **Answered, modifier unmet** ("small", "affordable"). **Held** (US-WEB-1) |
| 17 | web design company uk (UK, 1,300) | Same as #2, in the UK | Same as #2; the UK is named throughout | none | **Answered, modifier unmet** ("company") |
| 18 | local seo services in uk (UK, 1,300) | Same as #3 | Same as #3 | none | Answered |

**Summary:**
- Every one of the 18 has a page that answers the buyer's question with a priced offer and an enquiry preselecting the matching package.
- 10 are answered without reservation. One of them, #1, is in a held cluster.
- 8 leave a modifier unmet: affordable, small, company, agency, or Abu Dhabi together with SEO. 4 of those 8 are in held US clusters.
- 3 of the 18 have the exact phrase on the page (#12, #14, #15).
- Phase 2A reported "17 of 18 COVERED". That claim is withdrawn.


## 12. Remaining keyword gaps

**Mapped records with a gap** are listed per row in section 10 ("Remaining gap"). The patterns:
- **No exact wording (85 of 90).** This is expected and is not a fault. No phrase will be forced in.
- **Provider-type words** (agency, company, designer, developer, expert, provider; 14 instances). The honest description is one founder, Rahul Reddy. Leave these as gaps unless the business model changes.
- **"small" or "small business"** (8 rows, mostly /us and /uk). /us says "service businesses". A natural "small businesses" mention is a candidate only after the held US test ends.
- **"best"** (4 rows): a superlative the site does not claim. Leave it.
- **Commercial links** now pass for all 90 records. Both mixed-service pages have a direct website quote link and a separate SEO enquiry link.
- **Abu Dhabi + SEO:** /ae names Abu Dhabi only in a website example, so "seo services abu dhabi" is answered by place and by service separately, not together.

**Mapped records in held clusters (22, of which 11 lack a term).** These are held by decision, not left uncovered:
- US-LP-1, US-WEB-1 and US-SEO-1: the US Meta ads offer test;
- UK-SEO-2;
- CA-ADS-1 and CA-WEB-1: Canada leads with SEO;
- SG-WEB-1 and SG-ADS-1: low priority.
Revisit them after the 28-day read, and only where Search Console shows impressions.

**The 79 originally deferred records** are separate from all of the above. They were not part of the 90 and were not implemented, per the brief:
- 74 city phrases: there is no genuine local presence outside Hyderabad;
- 3 sector phrases;
- 2 scope phrases.
They stay deferred until research supports a real page.

## 13. Mobile and desktop screenshots

> Phase 2A.1 screenshots are listed in section 19.7.

Full-page captures of the final candidate in `.wrangler/phase2a/shots/`. 6 routes × 390 and 1440 × motion and reduced motion = 24 images:
- /website-development-under-10000;
- /affordable-website-development;
- /affordable-website-development-for-startups;
- /how-much-does-a-website-cost-in-india;
- /us;
- /blog/landing-pages-vs-seo-websites-what-should-you-launch-first.

**Reviewed by eye:** `website-development-under-10000-390-reduced` and `affordable-website-development-1440-motion`. They use the existing dark bento system, prices come from D1, the new FAQ, cards and links render, and there is no overflow.

**On the full-page capture:** the KalyamRam portfolio card image is not loaded, because it is lazy-loaded below the fold. The page code is unchanged there.

**No before images:** the baseline build was replaced by the candidate, so before/after comparison is by the audits in sections 4 and 6.

## 14. Test commands and timings

> This table is the Phase 2A run. The gate on the corrected Phase 2A.1 candidate is in section 19.7.

All against the isolated Worker on 127.0.0.1:8788, final candidate. Log: `.wrangler/phase2a/gate.log`.

| Command | Exit | Time | Result |
|---|---|---|---|
| `npm run lint` | 0 | 51 s; 34 s on the final-source rerun | clean |
| `node scripts/check-contact.mjs` | 0 | 2 s | validation, Turnstile, attribution, quota, isolation; no email |
| `npm test` | 0 | 4 s; 3 s on the rerun | 77 tests: 77 pass, 0 fail, 0 skipped |
| `npm run typecheck` | 0 | 10 s; 10 s on the rerun | clean |
| `npm run check:size` | 0 | 2 s | clean |
| `npm audit` | 0 | 4 s | 0 vulnerabilities |
| `SEO_CHECK_APEX=https://reddystack.com node scripts/check-seo-routes.mjs` | 0 | 21 s | 126 pages: status, directives, robots, canonical, hreflang, social cards, legacy redirects, apex. 126/126 reachable, deepest 2. Contact links: 172 anchors on 93 pages, 10 slugs, each preselecting exactly its package |
| `node scripts/check-ui-contracts.mjs` | 0 | 2 s | clean |
| `node scripts/check-browser.mjs` | 0 | 1,088 s | see the list below |
| `git diff --check` | 0 | 0 s | clean |

What `check-browser.mjs` covered:
- no-JS content;
- the cost guide and the India calculator preselection;
- mobile contact journeys with mocked sends;
- 16 Pricing jumps;
- 19 FAQ loads;
- Builders: navigation, lesson progress, tools;
- reduced motion.

**Builds:** 256 s and 192 s (section 2).

**Focused tests during development, per `docs/TESTING.md`:**
- `node --test src/lib/markets.test.ts` (first run: one false failure from UTC dates, fixed);
- `src/lib/relatedGuides.test.ts`;
- hubFocus, seoPages and markets: 13 of 13.

**Retries:** none in the gate. The final lint, test and typecheck rerun covers one rendering change made after the first offline pass; that change was in the build the server checks used.

**Other final-build scans:**
- all 126 pages: 0 unfilled price tokens, 0 links to old URLs, no "AI";
- audit: 0 non-200, maximum depth 2.

## 15. Remaining risks

- **The cause of the 33 exclusions is not established.** All 33 are locally eligible. The related-guide change touches only a few of them. Most are service, landing, portfolio and policy pages, several with 0–1 contextual inbound links. That is an observation, not a diagnosis.
- **Indexing remains Google's decision.** Better discovery and content do not guarantee indexing.
- **The under-Rs. 10,000 page is now guarded** (Phase 2A.1, section 19). The page is prerendered, and a price save in the admin panel revalidates it. A price change made directly in D1, without the admin panel, reaches the page only at the next build or revalidation, the same as every other price on the site.
- **Search Console data looks stale for two "crawled, not indexed" pages.** /affordable-website-development and /blog/how-seo-websites-help-startups-get-better-leads show impressions at average positions 4.5 and 8.4 in `docs/research/phase-3/claude/gsc-observations.md`. Check URL Inspection before acting further.
- **Blog posts cannot carry price tokens,** so the two edited articles describe packages without figures.
- **Hub FAQs add answer length** to pages that are already long (FAQ accordions, collapsed by default).

## 16. Recommendations for 7, 14 and 28 days

- **Day 7:** URL Inspection, read only, for the 13 named URLs and a sample of the 25 previously under-linked guides. Confirm the sitemap read shows the new hub lastmod. Do not request indexing again for the three already requested.
- **Day 14:** Page indexing report: count of "discovered, not indexed", against the baseline of 22. Check that the old UGC canonical has cleared. Check impressions for /website-development-under-10000 and /affordable-website-development.
- **Day 28:** per-market impressions, clicks, CTR and position for the cluster phrases in section 10, against the 28 days before release. Decide the held hub title tests. Re-run `kw-classify.mjs` on any content change. Do not credit rankings to coverage without Search Console evidence.

## 17. Requiring founder approval

1. Commit, push and deploy of this candidate, after Codex review.
2. Whether to keep a page targeted at "under 10000" given that it relies on the landing page price staying under Rs. 10,000.
3. Running the held hub title tests after the offer test.

No Search Console action is needed from this phase.

## 18. Items requiring Codex review

1. The 33-URL mapping in sections 4 and 19, and the corrected wording that the related-guide change is a discovery improvement, not a cause.
2. `src/lib/relatedGuides.ts`: the ring order follows `seo-pages.json` order; check it against editorial intent.
3. Copy on the three budget pages and the five new hub FAQs. Honesty points to check:
   - "web developer", "web designer" and "freelance" describing a one-founder studio;
   - "Facebook ads expert" phrasing;
   - no local office claimed.
4. The corrected keyword method (section 10). The Phase 2A manual reclassifications are withdrawn.
5. Whether `/how-much-does-a-website-cost-in-india` rendering `page.links` counts as preserving its main content.

## 19. Phase 2A.1 corrections

**14 December 2026 · Claude · local only. Nothing committed, pushed, deployed, submitted or resubmitted. Production D1 untouched. Phase 3 research files (`docs/research/`) untouched.**

Baseline for this sprint: the Phase 2A working tree, kept as it was. The source for Codex's findings is `Codex-Phase2A-review.md` and `Studio-2A-keyword-review.csv` (14 December).

### 19.1 Findings and resolutions

| # | Codex finding | Resolution | Files |
|---|---|---|---|
| 1 | The causal claim is not supported: only 3 of the 22 "discovered" URLs use related guides, and only 4 of the 25 weak guides are among the 33 | Claim withdrawn in sections 1, 4, 5, 15 and 18, and in `PROGRESS.md`. The related-guide change is described as a discovery and navigation improvement. The links are kept. | this file, `PROGRESS.md` |
| 2 | Six hub lastmod cells were missing in section 4; the audit used the apex host | `audit.mjs` now parses each whole `<url>` element and compares against `https://www.reddystack.com`. Section 4 shows all six hubs at **2026-12-14 (was 2026-12-07)**, /pricing at 2026-12-14 (was 2026-12-13). 126/126 self-canonical. The sitemap code is unchanged. | `.wrangler/phase2a/audit.mjs` (scratch) |
| 3 | 41 of the 47 "COVERED" results rested on reduced heading tokens | Method replaced (section 10). Exact wording, terms (modifiers kept), commercial offer, geography, supporting pages, decision and gap are now separate columns. The 18 high-volume rows were reviewed by hand with rendered evidence (section 11). The 79 deferred records are kept apart from the 22 held records (section 12). | `.wrangler/phase2a/kw-v2.mjs`, `kw-v2-report.mjs` (scratch) |
| 4 | The Singapore FAQ said "Unlike most freelancers" | Replaced: "Who will I work with, and where are they based?", answered with Rahul Reddy, remote from Hyderabad, no Singapore office, fixed public prices (S$599 website), scope in writing before payment. The other four FAQs had similar faults and were rewritten too (19.3). | `src/content/countryHubs.ts` |
| 5 | Under-₹10,000 claims must stop when the price reaches ₹10,000 or is unavailable | A D1-driven safeguard, tested at every boundary (19.2) | `src/lib/budgetPage.ts`, `src/lib/budgetPage.test.ts`, `src/data/intentLandingPages/under10000Guidance.ts`, `src/app/(site)/website-development-under-10000/page.tsx` |
| 6 | Keep the one-time website distinct from monthly SEO; sample sibling links | /service/seo-websites now says it is a one-time build. A new first FAQ, "Is monthly SEO included in the website price?", names the website and landing prices from D1, what each includes, and monthly SEO at its D1 price. "Online stores" was removed, because stores are custom quotes, not a package. The cost guide is unchanged. The sibling sample is in 19.5. | `src/data/serviceDetailData/searchServices.ts` |
| 7 | Reuse evidence | The baseline crawl, the first keyword parse and the Phase 2A screenshots were reused. "Before" lastmods come from `git show 86800f3:src/app/sitemap.ts`, not a re-crawl. | — |

### 19.2 Under-₹10,000 price safeguard

**Rule** (`packageFitsBudget`): the page may present the one-page offer only when all of these hold for `landing-page-basic` in the live D1 price list:
- the package exists;
- it is active;
- it is priced in INR;
- the price is a number strictly below 10,000.

Otherwise `budgetPage` swaps in `under10000Guidance` for every field that describes the offer:
- metadata description, headline, intro and highlights;
- the fit, included and process sections;
- the why paragraphs, pricing text and final CTA;
- the FAQs, price cards and contact preselect.

What the guidance version does and keeps:
- It never states a landing page price in text. The price cards show whichever packages are live, at their real D1 prices.
- The enquiry preselects `website`.
- The URL, title and H1 wording ("Website development under 10000") stay the same. No redirect, no noindex.
- Structured data is built from the same merged page, so the FAQ and service schema switch with it.
- An unavailable price list counts as "does not fit": the page makes no claim rather than a stale one.

**When it takes effect:**
- The route is prerendered.
- A price save in the admin panel revalidates the whole site (`revalidatePath('/', 'layout')`), so the page switches on its next render.
- A direct D1 edit outside the admin panel takes effect at the next build, like every other price on the site.

**Boundary tests** (`src/lib/budgetPage.test.ts`). They load the **real** page record from `websiteBudgets.ts`, with image imports stubbed by a Node module hook.

| Scenario (fixture) | Offer shown | Text / metadata / FAQ | Contact preselect | Result |
|---|---|---|---|---|
| ₹5,999, active, INR | yes | intro "landing page package at ₹5,999", description with ₹5,999 | landing-page-basic | pass |
| exactly ₹10,000 | no | guidance; no ₹ figure for the landing page; FAQ "Not as a ReddyStack package…" | website | pass |
| ₹12,000 | no | as above | website | pass |
| switched off (₹5,999, inactive) | no | as above | website | pass |
| missing from the price list | no | as above | website | pass |
| price list unavailable (null) | no | as above, no unfilled tokens, no "our listed price" | website | pass |
| priced in USD | no | as above | website | pass |

In each non-fitting case, the test also asserts that all 18 offer-describing fields differ from the real page's filled values, and that the path is unchanged.

**Rendered check on the candidate build (₹5,999, isolated local D1):** the page renders the offer.
- title "Website Development Under 10000 | ReddyStack";
- meta description with ₹5,999;
- FAQPage schema first answer "Yes, if one page is enough… ₹5,999";
- service schema offer `price: 5999`;
- every contact link preselects `landing-page-basic`;
- 0 unfilled tokens.

**Rendered check above the threshold.** This used a separate evidence build with the isolated local D1 landing price set to ₹12,000, then restored to ₹5,999. Production D1 was not touched.

| Field | Rendered |
|---|---|
| title | "Website Development Under 10000 \| ReddyStack" (URL and title unchanged) |
| description | "Planning a website on a budget under Rs. 10,000? What that budget can and cannot cover…" |
| H1 | "Website development under 10000: what that budget can and cannot cover." |
| FAQPage schema, first answer | "Not as a ReddyStack package at the moment…" |
| Service schema offers | 12000, 19999 (the real live prices) |
| ₹ figures on the page | ₹12,000 and ₹19,999, only on the price cards |
| Contact preselect | website |
| Offer wording, unfilled tokens | none |
| Robots / canonical | index, follow / self |

Screenshots: `shots/website-development-under-10000-{390,1440}-guidance-12000.png`.

That review found two near-identical headings in the guidance version. The process heading was renamed to "Three steps before you ask for a quote".

**Build note.** The first two evidence builds failed with `SQLITE_BUSY_RECOVERY`: the local fixture update had left an uncheckpointed journal, which both build workers tried to recover at once. Checkpointing the local file fixed it. This affects only local fixture edits, not the site.

### 19.3 Country FAQ review

| Hub | Before (Phase 2A) | Problem | Now |
|---|---|---|---|
| /sg | "Is this like hiring a freelance web designer?" … "Unlike most freelancers…" | Unsupported comparison; forced keywords | "Who will I work with, and where are they based?": Rahul Reddy designs and builds himself, remotely from Hyderabad, India; no Singapore office; fixed public prices (S$599 website); scope in writing before you pay |
| /ae | "Are you a freelance web developer or an agency?" … "as you would with a freelance web designer" | Forced wording | "Who will build my website?": Rahul Reddy builds it himself from Hyderabad; fixed price in dirhams (AED 1,649); scope in writing |
| /us | "If you want to hire a Facebook ads expert…" | "Expert" claim; forced wording | Same question kept (a real buyer question). Meta ads $249 a month, covers Facebook and Instagram, run by Rahul; landing page $199 |
| /uk | "Is local SEO marketing the same as…" … "and reviews" | Forced wording; review management is not in the SEO package | "Is local SEO the same as paying for ads?", with the SEO package's actual inclusions; £159 a month |
| /ca | "Who provides the local SEO? Is this a digital marketing agency?" … "local SEO consultant" … "one priority service page at a time" | Forced wording; scope not in the package | "Who does the local SEO work?": Rahul, remotely from Hyderabad; not a full digital marketing agency; package inclusions; C$279 SEO, C$349 Meta ads |

**Accuracy:**
- Every answer uses the hub's own price variable from `countryHubs.ts`.
- No local office is implied.
- SEO inclusions match the hub SEO card (Google Business Profile, on-page fixes and new content, rank tracking, monthly report).

**FAQ and structured data agree.** On /sg, /ae, /us, /uk and /ca, every FAQPage `mainEntity` question is in the visible FAQ, and the rewritten question is in both.

**Trade-off, stated plainly:** this removes wording that Phase 2A's keyword audit had credited: "freelance web designer", "Facebook ads expert", "local SEO marketing" and "provider". Those rows now show the gap in section 10. The phrases were not put back.

### 19.4 Corrected 33-URL mapping

All 33 URLs in Codex's snapshot match the final local crawl: 200, `index, follow`, self canonical on www, in the sitemap, depth 1–2. The status per URL is in section 4.

| Google status (snapshot) | Count | Related-guide block? | Phase 2A/2A.1 change |
|---|---:|---|---|
| Discovered, not indexed | 22 | 3 (conversion-tracking checklist, storyboard template, UGC video cost) | Storyboard 2→4; others unchanged. Commercial pages: under-10000 1→5, affordable-startups 1→3, redesign 2→4, landing page 5→6 |
| URL unknown to Google | 8 | 2 (UGC disclosure 2→4, not-on-Google 2→7) | /landing-vs-seo 8→10, /mvp 3→4; /terms, /service/applications, /portfolio/multi-format-converter and /portfolio/reelsxpress unchanged |
| Crawled, not indexed | 2 | 0 | /affordable-website-development 1→3 and content rework; startup SEO article 9→8 with added content |
| Duplicate, Google chose a different canonical | 1 | 1 (presenter video 2→4) | Redirect from the old URL verified (section 8) |

**Observation only, not a diagnosis or a fix in this sprint:** several excluded pages have 0–1 contextual inbound links:
- /privacy-policy (0);
- /terms (1);
- /service/applications (1);
- /service/mvp-builds (1);
- /app-development (1);
- /portfolio/bachelor-brother (1).

A later sprint could add relevant links to the application and MVP pages. Policy pages are commonly left unindexed and need no action.

### 19.5 Related-guide relevance sample

Six excluded or previously weak guides and the two guides each one now suggests (before the rule that skips links a page already has):

| Guide | Suggested next |
|---|---|
| video-ad-storyboard-template | ad-creative-performance-metrics, ad-creative-brief-template |
| ugc-style-video-disclosure | video-localization-checklist, video-quality-checklist |
| presenter-video-brand-consistency | ugc-style-video-disclosure, video-localization-checklist |
| why-website-not-showing-on-google | google-search-console-setup, local-seo-for-small-business |
| google-ads-conversion-tracking-checklist | google-ads-keyword-match-types, google-ads-landing-page-checklist |
| facebook-ads-not-converting | facebook-ads-audit-checklist, facebook-ads-cost-india |

All twelve suggestions stay within the same topic and buyer stage. The ring follows `seo-pages.json` order, so relevance depends on that order staying topical.

### 19.6 Phase 2A.1 keyword totals (historical, superseded by section 20)

Before the Phase 2A.2 corrections, the audit recorded these results across 90 mapped terms.
- exact wording: 6;
- every term present, with only same-meaning wording allowed: 57;
- every term written as in the phrase: 50;
- matching package and enquiry on the page: 87;
- places named in the phrase and on the page: 35 of 35;
- held by decision: 22.

**High volume:** all 18 are answered with a priced offer. 8 leave a modifier unmet. 3 carry the exact phrase.

### 19.7 Final test evidence

The corrected candidate was built in `.wrangler/release-check-13`:
- `remote:false`, local D1 `reddystack-layout-preview`;
- `src` synced (`diff -rq` clean);
- `next-env.mjs` empty;
- build **EXIT 0 after 189 s**.

The gate ran once against 127.0.0.1:8788. Log: `.wrangler/phase2a/gate-2a1.log`.

| Command | Exit | Time | Result |
|---|---|---|---|
| `npm run lint` | 0 | 32 s | clean |
| `node scripts/check-contact.mjs` | 0 | 2 s | pass; no email sent |
| `npm test` | 0 | 3 s | **84 tests: 84 pass, 0 fail, 0 skipped** (77 + 7 boundary tests) |
| `npm run typecheck` | 0 | 9 s | clean |
| `npm run check:size` | 0 | 2 s | clean |
| `npm audit` | 0 | 4 s | 0 vulnerabilities |
| `SEO_CHECK_APEX=https://reddystack.com node scripts/check-seo-routes.mjs` | 0 | 19 s | 126 pages: status, directives, robots, one matching canonical, hreflang, social cards, legacy redirects, apex, depth ≤ 2 |
| `node scripts/check-ui-contracts.mjs` | 0 | 3 s | clean |
| `node scripts/check-browser.mjs` | 0 | 1,038 s | no-JS content, cost guide and calculator preselection, mocked contact journeys, 16 pricing jumps, 19 FAQ loads on /uk /us /ca /ae /sg, Builders, reduced motion |
| `git diff --check` | 0 | 0 s | clean |

**One source change after the gate:** a single heading string that renders only in the guidance version. After it, the final build was rebuilt (EXIT 0, 163 s; local D1, empty `next-env.mjs`, `src` synced). These were rerun, all exit 0:
- lint (25 s);
- `npm test`: 84/84 (3 s);
- typecheck (8 s);
- the SEO routes check (20 s);
- the UI contracts check (2 s);
- `git diff --check`.

The 17-minute browser check was not rerun, because the change does not render at the current price.

**Final preview:** 127.0.0.1:8788, isolated local D1, landing price restored to ₹5,999. The page renders the offer.

**Focused checks first, per `docs/TESTING.md`:**
- `node --test src/lib/budgetPage.test.ts`: 7/7, after the first version was found to test a stand-in object rather than the real record and was rewritten;
- `markets` and `hubFocus` tests: 6/6;
- `tsc --noEmit` and `eslint` on each changed file.

**Rendered checks on the candidate:**
- the under-10000 metadata, schema and preselect (19.2);
- /service/seo-websites FAQ prices ₹19,999, ₹5,999 and ₹9,999, with no "Online Stores";
- hub FAQ schema matches the visible FAQs (19.3);
- 126 pages: 0 non-200, 0 non-self-canonical, depth ≤ 2.

**Screenshots** (`.wrangler/phase2a/shots/`):
- **/sg:** `sg-faq-{390,1440}-{motion,reduced}.png`. The rewritten FAQ is expanded and the answer is visible, with no horizontal overflow, in all four.
- **Under-₹10,000 guidance at ₹12,000:** `website-development-under-10000-{390,1440}-guidance-12000.png`.
- **Reused from Phase 2A** for unchanged pages: the other 24 screenshots.
- **Not captured:** /service/seo-websites (text-only change, checked in HTML).

**Minor:** the existing /sg FAQ "Do you have a team in Singapore?" already says Rahul works remotely from India. The new question overlaps it, adding fixed prices and written scope. Codex may prefer to merge the two.

### 19.8 Risks recorded before Phase 2A.2

- **The cause of the exclusions is unknown.** Recrawl timing, site authority and content value are not measurable locally.
- **The price switch has a lag.** It is immediate through the admin panel; a direct D1 edit waits for the next build.
- Resolved in section 20. Hyderabad and contractors now support both website and SEO enquiries.
- **Some keyword wording was given up deliberately.** The hub FAQ rewrites remove phrases Phase 2A had credited (19.3).
- **Synonym choices are a judgement call.** The keyword method's allowed same-meaning wording is listed in section 10, so Codex can contest a row.

## 20. Phase 2A.2 local corrections and independent review

14 December 2026 · Codex · local candidate based on 86800f3. Section 19 records the earlier candidate. This section supersedes its enquiry, pricing and verification results.

### Buyer journeys

- Hyderabad and contractors now offer both “Request my SEO plan” and “Get my website quote”. The selected service and source page travel together. Four mocked browser journeys checked both choices on both pages across mobile and desktop, including budget, request and analytics. No enquiries were delivered.
- The Singapore FAQ combines team location, remote delivery, written scope, price and contact. The local HTML and FAQ schema each contain one team-location question.
- The under-₹10,000 offer requires an active, finite, positive INR landing page price below ₹10,000. At ₹10,000 and above the page explains the budget and still permits an enquiry about the active package. If unavailable, inactive, missing or invalid, the page opens a general enquiry with the source preserved. Valid alternative prices remain eligible. Four inbound links now describe the guide without promising availability.
- The isolated build used ₹5,999. Eleven budget tests cover the price logic. A separate local fixture check exercised the metadata, pricing, page mapping and structured data for nine cases including ₹9,999, ₹10,000, ₹12,000, zero, negative, absent, inactive and unavailable data. Only the current price was tested in this browser build.

### Keyword adoption

Run `node scripts/check-studio-keywords.mjs` with SEO_CHECK_BASE set to the isolated preview. It reads the [adoption plan](STUDIO-KEYWORD-ADOPTION.md) and checks server HTML for the expected package and source together. The package comes from the cluster, avoiding an accidental ads match on the end of Hyderabad. Whole words prevent “small businesses” from counting as “small business”.

Across 24 clusters and 11 destinations, 90 of 90 mapped records have the correct enquiry path, up from 87 previously reported. Five phrases appear verbatim. The 57 approximate matches in section 10 still use a heuristic. Section 11 covers 18 records above 1,000 estimated monthly searches, three of them verbatim. Another three are exactly 1,000. These figures measure copy and links. They cannot establish rankings, indexing or leads. Keep the 22 held records separate from the 79 deferred opportunities.

The separate Phase 3 review explains why the 6,978 new research rows are outside these implementation counts. No bulk keyword edits were made.

### Verification

One isolated OpenNext build with local fixtures, remote bindings disabled and empty bundled environment values completed in 241 seconds. OpenNext emitted the Windows platform and local queue warnings. The Worker served the checks at 127.0.0.1 on port 8788. The production database was untouched.

| Check | Evidence |
|---|---|
| Lint, types, size, contact, dependency audit | Passed, zero reported vulnerabilities. Separate lint passed for the new standalone keyword checker. |
| Unit tests | 88 passed, no skips |
| SEO and UI | 126 sitemap pages, 174 service anchors on 93 pages, 10 service slugs. UI contracts passed. |
| Visual and interaction | Four pages at 390 and 1440 pixels with both motion settings. 16 combinations checked for overflow and reviewed visually. Four mocked service journeys passed. |
| Full browser regression | Passed once in 16m 58s. Includes mobile Pricing and FAQ jumps, contact recovery, no-JavaScript content, Builders flows and reduced motion. |

Local logs and captures are under `.wrangler/phase2a2/`. No commit, push, deployment or Search Console action. Search Console exclusion causes remain unconfirmed.
