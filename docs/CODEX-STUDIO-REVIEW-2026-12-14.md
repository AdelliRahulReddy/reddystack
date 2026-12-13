# Studio implementation review — 14 December 2026

Claude completed the local sprint. Codex reviewed the working tree on dev against fdb2789. Fix the following before release review. Do not commit, push, deploy, submit real enquiries or change external settings.

## Evidence accepted

- The review packet and gate2.log are present. All ten commands exited successfully. The log records 72 unit passes, 126 sitemap routes, 172 service anchors across 93 pages, 16 Pricing jumps, 19 fresh FAQ loads plus hero checks, Builders, reduced motion and zero reported dependency vulnerabilities. The isolated preview source matched the working src directory at review time.
- Independent reconciliation against the six research ledgers found 2,987 market and phrase pairs and 1,847 phrases. Each of the 102 A and 67 B rows occurred exactly once. All 90 mapped records matched intent, volume, KD, CPC, source and screen. All 79 held records matched phrase, volume and screen. There are 26 clusters with 18 marked done and eight unchanged. Mapping is a coverage decision, not a claim of rankings.
- All 13 owner URLs returned content locally. All six hub panels linked to an appropriate service with the correct country source. Extra 390px reduced-motion checks covered the UK FAQ, US ads copy and a Canadian Google Ads custom enquiry. The UK FAQ heading landed at 188px. Local images are .wrangler/codex14-final-uk.png, codex14-final-us.png and codex14-final-contact.png in the same directory.
- The saved 30-case matrix covers one package at a time and the six panel CTAs. No real emails, production delivery, index status, rankings or live enquiries were verified.

## Claude correction brief

Read AGENTS.md and docs/TESTING.md. Keep the existing work. Address these three items in one local change set.

### 1. Keep multiple selections through enquiry submission

In src/components/home/BillBuilder.tsx the service query is present only for exactly one selection. In Chrome on /ca, selecting Landing page and SEO produced a brief with C$279 one time and C$279 monthly. The contact form displayed that text with zero pressed service controls. ContactForm submits its selected controls separately, so classification is lost and editing the message can remove all evidence of intent.

Preserve all selected active package identifiers using a backward-compatible, bounded representation such as repeated service parameters. Update the contact page, view, form initial state and remount key, and teach the route checker to inspect the entire selection. Use the existing active choice resolver. Support old single-service aliases, allowlisted custom contacts and an empty selection. Deduplicate and ignore unknown values. Preserve supplied briefs, source and canonical. Never infer services from free text. Check that removing a selection removes it from structured submission and that generated summary text does not silently contradict the edited selection. Do not overwrite buyer edits.

Test the Canada pair, an India pair, all four packages together, single, empty, duplicate, inactive and unknown inputs. Confirm exact controls, mocked request, saved service_interest and owner notification using isolated fixtures. Add durable regression cases.

### 2. Distinguish first touch from the market being quoted

All 30 saved cases share /in as the first landing. Applying the real sanitizeAttribution function to the recorded inputs gives in for all 30, including 25 cases with other hub sources. This follows the current first-touch policy. It cannot reliably report demand by quoted market. ContactForm uses source-first currency and landing-first analytics. Review src/components/contact/ContactForm.tsx, src/lib/attribution.ts and the API notification and storage formatting.

Keep first-touch landing, channel and UTM fields unchanged. Use an explicit selected market where available, then the validated country of the originating offer, then landing-market fallback for the intended quote. Make budget, analytics, stored market and owner notification agree. Preserve the old first-touch reporting dimension through landing_page. Do not silently redefine unrelated analytics or rewrite historical records. Document the distinction. Test fresh-market sessions separately from same-tab country changes such as /in to /ca and /us to /uk. Include generic contact fallback. Check the receiving logic with the payload, not only visible budget text.

### 3. Resolve the existing public wording violation

The live-preview HTML contains a prohibited term in src/data/seo-pages.json near line 2943 on /blog/ugc-videos/ugc-style-video-disclosure. Replace the incidental quoted label with a neutral phrase such as “one short disclosure label”. Preserve the advice and do not remove or misrepresent any legally required disclosure. Check the rendered article and metadata and apply accurate content-date conventions.

## Verification and handoff

Use focused checks while editing. Verify the three corrections against an updated isolated preview. Keep the existing passing tests and run the complete gate once on the finished corrected candidate as required. Record the market transition cases, selected controls, saved and notified values, changed files, timings, screenshots and remaining limitations. Keep the six-hub content and unrelated SEO work stable. Return a concise packet for Codex review. Leave the founder's public name and external GoodFirms listing unchanged pending owner action.
