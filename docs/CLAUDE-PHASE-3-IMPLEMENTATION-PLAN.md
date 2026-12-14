# Phase 3 implementation plan (proposed, not implemented)

Date: 14 December 2026.
Source research: [STUDIO-GROWTH-INTELLIGENCE-PHASE-3.md](STUDIO-GROWTH-INTELLIGENCE-PHASE-3.md) and [research/phase-3/claude/](research/phase-3/claude/).
Codex makes the final implementation decisions. Nothing here has been built.

**Rules that apply to every phase:**
- Follow AGENTS.md and RULES.md.
- Read the matching skills first:
  - claude-seo and seo-audit for SEO work.
  - frontend-design, design-taste-frontend and impeccable for page changes.
  - founder-offer and founder-marketing for offer copy.
- Never say "AI" on the public site.
- No city or country doorway pages.
- No invented reviews, case studies, numbers or overseas offices.
- Do not resubmit /pricing, /seo-services or /landing-page-development-for-lead-generation, or the sitemap.
- Prices come from D1.
- Commit, push and deploy only on the owner's word.
- Run the full AGENTS.md gate before any release candidate.

Action IDs (A01…) refer to [prioritized-actions.csv](research/phase-3/claude/prioritized-actions.csv).

---

## Phase 3A: Existing commercial page improvements

**Business objective.** Turn existing impressions into clicks and enquiries, and make the commercial pages answer the questions buyers actually type.

**Research evidence:**
- The India cost guide has 188 impressions, average position 12.1 and 0 clicks (GSC).
- "website cost in india": 480 searches, KD 19. "website charges in india": 480, KD 21, where we rank 43.
- 41 of 56 sampled SERPs show an AI Overview.
- Competitors rarely publish Meta ads management fees.

**Affected URLs:**
- /how-much-does-a-website-cost-in-india
- /in
- /seo-services (content only, no resubmission)
- /service/seo-local-seo
- /service/meta-ads
- /website-development
- /affordable-website-development
- /faq

**Target keywords:**

| Keyword | Market | Vol | KD |
|---|---|---:|---:|
| website cost in india | IN | 480 | 19 |
| website charges in india | IN | 480 | 21 |
| how much does a website cost | IN | 210 | 39 |
| best seo company hyderabad | IN | 320 | 12 |
| local seo services | US | 27.1K | 27 |
| local seo services | UK | 5.4K | 16 |
| local seo services | CA | 2.4K | 23 |
| google maps seo services | US | 1.3K | 16 |
| facebook ads management agency | UK | 320 | 21 |
| meta ads management agency | US | 110 | 7 |

**Implementation requirements:**
- **India cost guide:**
  - A title and meta description that answer the cost question with a ₹ range.
  - A price table driven by D1 that matches /in.
  - FAQ answers of 40–60 words.
  - A link to /calculator.
- **SEO pages:**
  - A monthly deliverables list.
  - A sample report outline.
  - Realistic timelines, with no ranking guarantees.
  - One clear owner per intent: /seo-services owns "packages/pricing"; /service/seo-local-seo owns "what local SEO includes".
- **/service/meta-ads:**
  - The management fee, shown separately from ad spend.
  - Minimum spend (founder to confirm).
  - Creative cadence.
  - What the monthly report shows.
- **Founder name:** one form across /contact, /about, /llms.txt and JSON-LD (after confirmation).

**Acceptance criteria:**
- Every price shown comes from D1 and matches the hub.
- Each page has one H1 and a unique title and description.
- No paragraph duplicated across pages.
- No "AI" wording.
- The founder name is identical on every page and in /llms.txt.
- FAQ content is visible without JavaScript.

**Testing requirements:**
- Focused Node tests for any changed data helpers.
- `check-seo-routes` and `check-ui-contracts` against an isolated preview.
- Screenshots at 1440 px and 390 px, with motion on and with reduced motion.
- Full gate before the release candidate.

**Expected outcome:**
- A CTR above 0% on the cost guide within 4–8 weeks of indexing.
- Clearer answers for AI Overview extraction.

This is an expectation, not a forecast.

**Risks:**
- Changing the cost guide's title could lose its current impressions in the short term.
- Overlap between the SEO pages, if one owner per intent is not kept.

**Dependencies:**
- Founder name decision.
- Minimum Meta ad spend.

**Founder decisions required:**
- Name order.
- Minimum ad spend.
- Wording of any timeline promise.

---

## Phase 3B: High-intent keyword adoption

**Business objective.** Match hub and service-page wording to the language international buyers use: "packages", "management", "consultant".

**Research evidence:**
- [top-50-keywords.csv](research/phase-3/claude/top-50-keywords.csv)
- [high-intent-keywords.csv](research/phase-3/claude/high-intent-keywords.csv): 767 P0/P1 keywords
- Live hub wording (VERIFIED LIVE, 14 Dec):
  - /uk already has "Web Design Packages" in its title.
  - Every hub uses "meta ads management", "local seo" and "landing page".
  - Missing: "seo packages" on /us, /uk, /ae; "small business seo" on /us, /uk; "facebook ads" wording everywhere except /us.
- [keyword-gap.csv](research/phase-3/claude/keyword-gap.csv): 445 rows
- All country service URLs return 404 + noindex live (VERIFIED LIVE).

**Affected URLs:** /us, /uk, /ca, /ae, /sg, /in, plus the global service pages they link to.

**Target keywords:**

| Market | Keywords |
|---|---|
| US | small business seo packages (1.6K/3); web design and seo packages (1.0K/12); seo services for small businesses (2.9K/25); professional website design company (720/12); home services facebook ads agency (880/10) |
| UK | web design packages (1.3K/17); local seo consultant (1.0K/15); facebook ad agency uk (170/15); facebook ads management agency (320/21) |
| CA | facebook ad management (260/9); local seo marketing agency (390/15) |
| AE | seo dubai services (260/10); best social media agency in dubai (2.9K/9), paid-ads framing only |
| SG | social media advertising agency (390/19); seo cost singapore (720/16) |

**Implementation requirements:**
- Codex first confirms the keyword-to-URL mapping. Each hub then gets only the wording it lacks (see the evidence above), not a rewrite:
  - one H2 per service using the market's buyer phrase;
  - a short "what's included" list;
  - a link to the global service page.
- Keep the country service routes switched off.
- Every HOLD row in the CSVs stays out of scope until the founder decides. That covers city and foreign-market modifiers, maintenance, dental/clinic, and "AI SEO".

**Acceptance criteria:**
- Each mapped keyword has exactly one owning URL.
- Hub copy is unique per market: prices, currency, local buyer question.
- No new indexable `/{cc}/{service}` URLs.
- `check-seo-routes` passes.

**Testing requirements:**
- Mapping table reviewed by Codex.
- SEO route and UI contract checks.
- Visual check of every hub at both widths.

**Expected outcome:** first rankings for low-KD package terms in the US, UK and Canada.

**Risks:**
- Hubs becoming keyword-stuffed.
- Hubs becoming too alike.

**Dependencies:** Phase 3A page ownership decisions.

**Founder decisions required:**
- Is maintenance an offer?
- Keep the clinic terms retired?
- Should hubs mention "consultant" wording?

---

## Phase 3C: Customer proof and commercial case studies

**Business objective.** Close the proof gap. Competitors show 79–249 reviews; ReddyStack shows 0.

**Research evidence:**
- competitors.csv, trust_signals column.
- Clutch profile has 0 reviews.
- AI mentions are 0.

**Affected URLs:**
- /portfolio/kalyamram
- /portfolio/reelsxpress
- /works
- The hubs (a proof strip)
- /contact

**Target keywords:** none directly. This phase supports conversion and AI eligibility.

**Implementation requirements:**
- A case-study structure with:
  - the client's problem;
  - what was built;
  - the stack;
  - the timeline;
  - outcome numbers only if the client verifies them.
- A reviews block shows only once real reviews exist. Link to the source (Clutch / Google Business Profile).

**Acceptance criteria:**
- Every claim is traceable to the client or the project files.
- Client name use is approved in writing.
- No placeholder testimonials.

**Testing requirements:**
- Content review by the founder.
- Visual check.
- Structured data (if added) matches the visible text.

**Expected outcome:**
- Higher enquiry rate.
- More citable facts for directories and AI tools.

**Risks:** client permission; outcome data that can't be verified.

**Dependencies:** client consent; review requests (A09).

**Founder decisions required:** which clients, what can be published, and who asks for reviews.

---

## Phase 3D: New validated content opportunities

**Business objective.** Capture cost and pricing research demand with few, original pages.

**Research evidence:**

| Query | Market | Vol | KD |
|---|---|---:|---:|
| how much does a website cost | US | 2.9K | 41 |
| how much does a website cost | UK | 1.3K | 5 |
| website design cost | CA | 170 | 25 |

Plus 57 competitor price captures.

**Affected URLs:**
- Proposed `/website-cost`: one global guide with market sections.
- Proposed pricing-study blog post.
- /sg and /ae FAQs.

**Target keywords:**
- how much does a website cost (US, UK)
- website design cost (CA)
- website design singapore price (320/16)
- website cost in dubai (30)

**Implementation requirements:**
- One page, not six.
- Each market section uses that market's real prices and competitor ranges with a method note.
- The India guide stays separate and is canonical for India.
- The pricing study shows anonymised ranges, the sample size (57) and the date.

**Acceptance criteria:**
- No near-duplicate content with the India guide.
- Every number is sourced and dated.
- Internal links from the hubs.

**Testing requirements:** SEO route check (new URL in the sitemap only after approval); visual check.

**Expected outcome:** non-brand impressions in the US and UK; a linkable asset for directory outreach.

**Risks:** cannibalising the India guide; competitor price data going stale.

**Dependencies:** Phase 3A cost-guide work.

**Founder decisions required:** new URL; publishing competitor price ranges.

---

## Phase 3E: Authority and backlink acquisition

**Business objective.** Replace spam-only link equity with a small set of real, relevant profiles and links.

**Research evidence:**
- About 210 of 271 backlinks are spam.
- Authority Score is 2.
- [backlink-prospects.csv](research/phase-3/claude/backlink-prospects.csv): 20 prospects from the Backlink Gap and directory checks.

**Affected URLs:** external profiles; /about and /portfolio as link targets.

**Target keywords:** brand and entity terms; "web design company", "seo agency" via directory categories.

**Implementation requirements:**
- Claude drafts the listing copy:
  - name, description, four packages, prices, founder, Hyderabad, website;
  - one canonical version.
- The founder submits:
  - Clutch fix;
  - GoodFirms phone check;
  - DesignRush, Crunchbase, TechBehemoths, Techreviewer, LinkedIn.
- Outreach templates for the pricing study are drafted only after Phase 3D is approved. Nobody is contacted without approval.
- No disavow. Monitor Search Console for manual actions.

**Acceptance criteria:**
- Every profile uses the same NAP (name, address, phone), founder name and service list.
- No overseas address.
- No paid placements without approval.

**Testing requirements:** a citation re-check (business-citations.csv format) 30 days later.

**Expected outcome:** a handful of real referring domains; consistent entity data.

**Risks:**
- Pay-to-rank directories.
- Directory spam.

**Dependencies:** founder name decision; Phase 3C proof for the profiles.

**Founder decisions required:** which directories, any paid tier, Google Business Profile eligibility.

---

## Phase 3F: AI visibility and citation improvements

**Business objective.** Make ReddyStack eligible to be mentioned in AI answers for commercial prompts. Eligibility is not a guarantee.

**Research evidence:**
- AI mentions: 0, against 9–169 for competitors.
- AI Overviews appear on 41 of 56 SERPs.
- robots.txt already allows the retrieval crawlers.
- The founder name is inconsistent.

**Affected URLs:**
- /llms.txt
- /about/rahul-reddy-adelli
- The hubs
- /faq
- Organization/Person JSON-LD

**Target keywords:** the 60 prompts in [ai-prompts.csv](research/phase-3/claude/ai-prompts.csv).

**Implementation requirements:**
- Make the entity facts consistent everywhere.
- Short factual answers to buyer questions.
- Plain-HTML price tables.
- Structured data that matches the visible text.
- **No robots.txt change.**
- Run the prompt set once as a baseline: logged out, with platform, date and region recorded.

**Acceptance criteria:**
- The same facts appear on site, llms.txt and the top profiles.
- A baseline prompt results file exists, kept separate from the proposed prompts.

**Testing requirements:** structured-data validation; manual prompt runs.

**Expected outcome:** first AI mentions over months, not weeks.

**Risks:**
- Over-claiming the effect of llms.txt or schema.

**Dependencies:** Phases 3C and 3E.

**Founder decisions required:** the name; who runs the prompt checks.

---

## Phase 3G: Conversion optimization and revenue tracking

**Business objective.** Know which country, package and page produce paid work.

**Research evidence:**
- 16 clicks in 3 months; enquiry data was not reviewed.
- Competitors use free audits and consultations, plus response-time promises.

**Affected URLs:**
- /contact
- The hubs
- The service pages
- GA4 events
- D1 enquiry records

**Target keywords:** none.

**Implementation requirements:**
- **Verify first.** Recent commits report multi-service enquiry attribution and quote linkage, and CLAUDE-STUDIO-CONSOLIDATED-REVIEW.md reports all 30 hub paths verified to the stored enquiry. Confirm that country, package, source page and UTM are captured, and add only what is missing.
- A "what happens after you enquire" block.
- A response-time promise.
- A monthly lead report per hub.
- A paid test only after tracking is verified, and only with a founder-set budget.

**Acceptance criteria:**
- A test enquiry from each hub lands in D1 with the correct country and package, without sending real email (mocked send).
- GA4 events fire once.

**Testing requirements:** `check-contact`, `check-browser`, focused tests for the attribution helpers.

**Expected outcome:** a measured lead-per-hub baseline within 30 days.

**Risks:**
- Double-counted events.
- Privacy: no personal data in URLs.

**Dependencies:** none. This can run in parallel with 3A.

**Founder decisions required:**
- Response-time promise.
- Free-audit CTA (yes/no).
- Paid test budget.

---

## Suggested order

1. **First sprint:** 3A + 3G (actions A01–A05, A19, A20).
2. **Second sprint:** 3B mapping, after Codex review.
3. **In parallel, run by the founder:** 3C and 3E.
4. **Last:** 3D and 3F.
