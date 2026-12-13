# ReddyStack Studio — One local implementation and review

Claude, you are the lead implementation engineer. Codex will review the code and evidence. Adelli Rahul Reddy owns release decisions. Complete the following work in one local assignment. This brief supersedes earlier instructions to stop between the FAQ fix, Phase 1B and keyword adoption. Keep changes logically separate for review. Do not stop at an audit, draft copy or plan. Implement, verify, correct failures and deliver one review packet.

The commercial goal is qualified Studio enquiries that turn into paying projects. Preserve Builders as the learning and tools experience. No commit, push, deployment, live form submission, real email, external profile or account edits, indexing requests, paid actions or production data changes.

## Start with the real checkout

- Read AGENTS.md, the referenced project documents, current TASKS and PROGRESS, and the applicable project skills. Include claude-seo, seo-audit, seo, seo-technical, relevant content, international SEO, marketing, UX and motion skills. Read the installed Next.js 16 guides for affected code before editing.
- Read docs/CLAUDE-PHASE-1A-REVIEW-PACKET.md, docs/CLAUDE-PHASE-1A-FAQ-FOLLOWUP.md, docs/CLAUDE-PHASE-1B-CONTACT-INTENT.md and docs/STUDIO-KEYWORDS-2026-12-13.md. Use the two detailed follow-up briefs as acceptance criteria. Retain existing work and all untracked evidence. Record branch, HEAD, status and baseline checks. Do not reset the checkout.
- Confirm local isolation before any build or preview. Inspect the real configuration and bindings, including REDDYSTACK_LOCAL_PREVIEW_CONFIG. Default builds can touch production D1. The previous Worker used .wrangler/release-check-13 and 127.0.0.1:8788. Verify it before reuse and refresh the isolated build after edits. Never deploy the scratch build. Keep secrets out of reports. Use Chrome control for browser work.
- If a particular data source is unavailable, record the limitation and complete the independent work. Never invent evidence.

## 1. Finish mobile navigation

Reproduce the first FAQ click on a fresh /uk and /us before scrolling. Codex measured the heading near −271px at 390×844, skipping three questions. A second click landed near +188px. Making the preceding #who section visible in browser memory fixed the first landing. Trace deferred layout in src/styles/studio.css, HomeView.tsx and SiteHeader.tsx. Apply the smallest reliable correction.

Test direct FAQ and Services → FAQ, pointer and keyboard, first and repeat clicks, normal and reduced motion, 360×800 and 390×844. Verify settled heading position below the sticky header, first question, focus, hash, Back and same-hash history. Spot-check /ae, /ca and /sg. Preserve all 16 passing Pricing runs. Avoid global overrides, hardcoded offsets, timing hacks or repeated forced scrolls.

Restore the 360px Builders lesson test alongside 390px. Scroll the partly visible control into view, verify an unobstructed hit target, perform a normal browser click and verify persistence after reload. Keep assertions meaningful. Recheck after the content edits below because they can change layout.

## 2. Preserve buyer intent from link to stored enquiry

Baseline was 123 affected anchors on 74 pages. Recount raw anchors and distinct source URLs. Follow CTA generation through contact page, ContactForm, enquiryChoices, API validation, stored enquiry and owner notification.

- Preserve exact active selections. Resolve seo-websites → website and seo-local-seo → seo where active. Update internal CTA generation where appropriate while keeping existing inbound links functional.
- Preserve google-ads, ad-creatives, ugc-videos, applications, mvp-builds and business-automation as six distinct custom requests. Show a clear removable selection. Never substitute Meta ads for Google Ads or silently choose Not sure yet. Do not add priced packages.
- Keep the four current offers and custom requests distinct. Preserve explicit brief, buyer-written required message, source page, attribution, country, currency, budgets, validation, consent and clean canonical. Unknown values must not preselect anything.
- The API validates service titles against active choices. Keep that validation. Use a narrow shared allowlist for custom intent with trusted server labels. Show that legitimate selections reach the stored fields and owner notification, and deselected or unknown values do not. Use synthetic data with mocked persistence and delivery. Exercise real handler or shared validation and formatting logic. A fabricated success response alone is insufficient.
- Replace the generic pressed-button warning in the SEO checker with checks for the exact intended selection or custom context. A pressed budget must never satisfy them. Verify all eight old slugs, current options, unknown input, explicit briefs, edits, deselection, hydration, failure recovery and mobile journeys. Fix broken internal service links instead of suppressing warnings.

## 3. Adopt researched keywords across all six markets

Use the dated master research as the source of truth for search evidence. Read the decisions, evidence, ownership, briefs, filters, measurement, citations and six ledgers. Process the ledger programmatically if needed. The baseline is 2,987 country–phrase records and 1,847 distinct phrases. Verify counts. Do not rewrite the source document or import the research into the client bundle.

Create docs/STUDIO-KEYWORD-ADOPTION.md. Group eligible terms by market, service and buying intent. Account for every A and B record through a cluster mapping or a documented hold reason. Include supporting long tails only where they fit. Separate measured keywords from proposed variations. Preserve source, market, intent, volume, KD and missing values. Record the owning URL, supporting URLs, buyer question, primary phrase, natural variants, CTA, implemented change and deferred reason. Include totals that reconcile with the ledger. A high screen grade alone does not justify a page or local presence claim.

Apply the mapping to real existing pages during this assignment. Start with US and Canada, then India, UK, Singapore and UAE. Review every market in context. The following are research themes, not mandatory exact-match headings.

| Destination | Buyer theme | Concrete implementation |
| --- | --- | --- |
| /us | facebook ads management pricing | Distinguish the recurring Meta management fee from media spend. Give a labelled illustrative total using the current fee and an explicitly hypothetical spend. Link to the correct enquiry. |
| /ca | small business seo services | Explain the first month of work, dependencies and what a sample progress report contains. Use no invented results. |
| /in | seo packages india, landing page and local SEO costs | Compare scope and monthly pricing. Improve the landing page and local SEO cost journeys. Keep the recently revised website cost guide stable. |
| /uk | small business web design services | Explain the one-off build, page limit, handover and custom scope. Use a clearly labelled trade enquiry example and UK spelling. |
| /sg | local seo services singapore | Explain paid work beyond free Google tools, eligibility, access and reporting. Treat unusually high volume as provisional. Avoid expanding based on that estimate alone. |
| /ae | local seo services dubai and relevant Abu Dhabi website intent | Explain remote delivery, AED pricing, account ownership and approval steps. Keep distinct buying questions on the appropriate existing page. |

Use current source data for every price, billing interval, timeline, deliverable and contact detail. Inspect src/data/MarketConfig.ts, src/data/MarketSeo.ts, src/content/countryHubs, the actual route components and India-specific data. Trace what renders before editing. Keep existing local currencies, all four offers and the Hyderabad-based remote delivery model. No invented local offices, guaranteed outcomes, credentials, turnaround promises or client results. Avoid hardcoded duplicate prices.

## 4. Align service pages, trust signals and internal links

- Keep / as the global entry and x-default. Keep the six hubs for local buying comparisons. Primary service routes are /website-development, /landing-page-development-for-lead-generation, /seo-services and /service/meta-ads. Use /service/seo-local-seo for dedicated local profile work and /service/seo-websites for delivery detail. Follow the remaining ownership table for pricing, Hyderabad, redesign, industries and cost guides.
- Review these existing routes and relevant supporting guides. Improve real gaps in titles, descriptions, H1s, opening answers, package scope, exclusions, proof, FAQs and contextual links. Preserve good copy. Each commercial page should answer a buyer decision and offer a relevant next action. Use crawlable anchors that preserve market and service intent. Keep headings and important answers visible in server HTML.
- Distinguish package comparison from service details and informational guides. Avoid duplicated sections, repeated exact-match anchors, competing titles and copy that merely swaps country names. No keyword quotas, hidden text, doorway pages, new city combinations, mass blog generation, route consolidation or speculative redirects. Keep job, course, template, DIY, software-support and unrelated queries out of Studio sales targeting. Do not change indexing to filter low-value queries.
- Improve citation readiness through concise, verifiable visible answers, current prices, scope, author and business identity, genuine portfolio evidence and clear remote service coverage. Check existing structured data against visible content and maintain stable entity IDs. Correct genuine mismatches only. Keep the public site free of the term prohibited by AGENTS.md. Preserve +91 70327 84208 throughout Studio.
- Document the GoodFirms phone correction and other external dependencies as pending owner actions. Verify any existing analytics locally with mocks. Distinguish taps, valid enquiries, quotes and paid projects. No personal data in analytics. Do not alter live listings, tracking settings, robots or crawler permissions to chase visibility scores.

## 5. Protect the technical baseline and verify the finished build

Maintain the Phase 1A SEO regressions, clean query canonicals, HTML and XML alternate agreement, en-GB for /uk, reciprocal country coverage, x-default, meaningful Builders views, private exclusions and retired-country 404s. Preserve correct social metadata and accurate sitemap dates. Use the repository's real content-date convention only for substantive changes. Explain any inventory change from 126 URLs. No blanket date refresh.

Run the entire AGENTS.md suite, npm run check:size and git diff --check. Set SEO_CHECK_BASE to the verified refreshed isolated Worker for SEO, UI and browser checks. Use the project test guards and mocked submissions. Include lint, contact checks, unit tests, TypeScript, local Worker build and preview, SEO routes, UI contracts, browser tests and npm audit. Reproduce failures, fix the cause and rerun affected checks. Never hide failing cases by changing viewport or relaxing assertions.

Review full changed pages at 1440px and 390px, normal and reduced motion, plus 360px mobile critical paths. Inspect no-JS content, overflow, sticky controls, focus, form state and text wrapping. Verify each of the six hubs and all four offer paths per hub, including calculator or multi-select steps where applicable. Report which were checked with browser interactions and which through automated route or component tests. A selected form control, expected server payload and correct market are separate checks.

## 6. Deliver one review packet

Create docs/CLAUDE-STUDIO-CONSOLIDATED-REVIEW.md and link the adoption map. Include the baseline revision, changed files by workstream, before/after evidence, FAQ measurements, screenshot paths, contact slug matrix, mock storage and notification evidence, market × offer outcomes, keyword adoption and deferral totals, per-market copy and metadata changes, internal links, exact test outcomes and unresolved risks. Update project progress accurately without overwriting earlier records.

Include a post-release measurement plan for comparable 28-day periods by market and landing page. Track non-brand commercial impressions and clicks, qualified enquiries, quotes, wins and collected fees by currency. Keep AI citations, directory referrals and rankings separate. Actual Google indexing, Search Console canonicals, production delivery and customer growth remain unverified until measured. Do not invent results or make external changes.

Return one concise summary to the founder for Codex review. Complete all locally achievable work before handing back. Stop before commit, push or deployment.
