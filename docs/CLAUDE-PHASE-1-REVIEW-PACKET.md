# Phase 1 technical SEO: review packet for Codex

> Superseded in part by [CLAUDE-PHASE-1A-REVIEW-PACKET.md](CLAUDE-PHASE-1A-REVIEW-PACKET.md): directives are now read from the whole document, parsing is shared, and robots.txt matches Google's product token.

**13 December 2026 · Claude · local only, nothing released.** The brief is [CLAUDE-PHASE-1-TECHNICAL-SEO.md](CLAUDE-PHASE-1-TECHNICAL-SEO.md).

## Verdict

No P0 site defect was confirmed. All 126 sitemap pages are reachable from `/` (at most 2 clicks), indexable for Googlebot, allowed by robots.txt, and each has one matching absolute canonical. hreflang is reciprocal in HTML and XML, legacy redirects resolve in one permanent hop with the query kept, and retired and unknown paths return 404 with noindex. The change is to the checker and its tests only, which the brief allows. No page, route, config or content changed.

**Local readiness: ready for review.** No commit, push, deploy or external change was made. Google indexing and rankings are not verified; that needs Search Console evidence.

## Baseline

- Consulted: AGENTS.md, ARCHITECTURE.md, RULES.md, the docs/HANDOVER isolated-build steps, and the opening of the keyword research. Skills: claude-seo `seo-technical` and `seo-hreflang`, `seo` and `seo-audit`, searched for their canonical, robots, noindex, redirect and hreflang rules. None of them changes a finding here. No Next.js API code was written (Node scripts and pure TypeScript only), so no Next 16 guide applied.

- Branch `dev`, HEAD `fdb2789`. The starting tree had changes not made by Claude: `AGENTS.md` modified (team roles), plus the brief, the keyword research and `docs/keywords/*` untracked. All were left in place.
- The isolated build was `.wrangler/release-check-13`. Its source was synced from this tree before any edits, and only `src/` differed. Build used `worker.json` with D1 `remote:false` and the `reddystack-layout-preview` database. `next-env.mjs` exports were empty. At runtime the Worker reported `env.DB … local`. Served on **127.0.0.1:8788**.
- The listener already on 8787 is a stale `seo-check-13` Worker (built 25 November). It was not used or stopped.
- Sitemap: **126 URLs**, the same count Codex saw live.

## Files changed

| File | Change | Reason |
|---|---|---|
| `src/lib/seoChecks.ts` (new, 172 lines) | Pure rules: link normalisation and BFS click paths, Googlebot directives (meta and X-Robots-Tag, with agent scope), robots.txt groups and longest-match, canonical collection (head, body, Link header), hreflang pairs with duplicate detection | Each rule is testable without a server. No dependencies. The app does not import it. |
| `src/lib/seoChecks.test.ts` (new, 7 tests) | Fixtures named in the brief | Regression proof |
| `scripts/check-seo-routes.mjs` (+151/−5) | Uses the rules above and collects problems so one run lists every failure. All earlier assertions are kept. | Brief section 2 |
| `AGENTS.md` (+1 sentence) | Documents the new checks and `SEO_CHECK_APEX` | Keep the docs true |
| `PROGRESS.md` (+1 entry) | Local-only work record | Project convention |
| `docs/CLAUDE-PHASE-1-REVIEW-PACKET.md` | This file | Handoff |

### What the checker now does

1. **Reachability.** It builds a directed graph from server-rendered `<a href>` on every sitemap page, then runs BFS from `/`. Relative and same-origin absolute links resolve. Fragments, `<script>` and `<template>` content, `<link>` tags and external origins are ignored. Query strings are kept (`/community?view=learn` stays separate). Only `utm_*`, `gclid`, `gbraid`, `wbraid`, `fbclid` and `msclkid` are removed. If any sitemap URL is unreachable, the checker also fetches linked non-sitemap pages (filters and redirects, up to 4 rounds of 150) before failing. It prints shortest paths to the priority pages. The old check, "linked from some other page", is kept.
2. **Directives.** Each page is fetched without following redirects. The checker records status and content type. It merges every `robots` and `googlebot` meta tag with X-Robots-Tag, honouring agent-scoped header values. Any applicable `noindex` or `none` fails, even when another tag says `index`. A tag for another crawler (for example `bingbot`) is ignored.
3. **robots.txt.** It uses Google's group rule (the most specific user agent wins) with the longest-match rule. Every sitemap path and query must be allowed for Googlebot and for the generic group. `/admin`, `/admin/community` and `/api/contact` must stay blocked for Googlebot, Bingbot and GPTBot. The only `Sitemap:` line must be the canonical sitemap.
4. **Canonicals.** Each page must have exactly one canonical in `<head>` and none in the body. It must be absolute https and match the sitemap URL, with `https://www.reddystack.com` and `…/` treated as equal. Any `Link: rel=canonical` header must agree. Query variants must return 200, so the query is kept, and declare the clean canonical: `/us?utm_source=phase1` → `/us`, `/contact?service=seo-websites` → `/contact`, `/contact?service=meta-ads&utm_source=phase1` → `/contact` with Meta ads pre-selected, and `/community?view=learn&utm_source=phase1` → `/community?view=learn`.
5. **hreflang.** Duplicate codes now fail before pairs fold into a map. Before, `Object.fromEntries` silently kept the last one. The existing comparison of HTML against XML, reciprocity, en-GB and x-default checks are unchanged.
6. **Redirects.** It follows 11 legacy examples by hand (up to 6 hops) and fails on a loop, more than one hop, a non-301/308 status, a lost query or a non-200 target. Examples include `/services`, `/services?utm_source=phase1` and `/blog?category=ai-automations`.
7. **404s.** `/au`, `/nz`, `/ie` and 14 unknown paths must return 404 **and** noindex, and stay out of the sitemap.
8. **Apex.** This is an opt-in, read-only edge GET (`SEO_CHECK_APEX=https://reddystack.com`). The local preview answered 200 to a `Host: reddystack.com` request, so the redirect cannot be tested locally.

## Evidence that the checks work

**Fixtures** (`node --test src/lib/seoChecks.test.ts`, 7/7 pass):
- A disconnected cycle (`/orphan-a ↔ /orphan-b`) is unreachable from `/`, while a chain `/ → /service → /service/seo` passes.
- A Googlebot block on `/in` fails, including the prefix match on `/industries`. Bingbot is still allowed by the generic group, and `/admin` and `/api/` stay blocked.
- A correct first canonical followed by a conflicting second one produces 2 problems. Relative, body and Link-header conflicts are each caught.
- Restrictive directives are detected regardless of case, attribute order, repeated tags or agent-scoped headers. `otherbot: noindex` and `bingbot` meta tags do not fail Googlebot.
- Duplicate `en-GB` hreflang codes are reported.

**Faults injected through a local proxy, against real pages.** The script is `.wrangler/phase1-fault-proxy.mjs`. The logs are `.wrangler/phase1-fault-injection.log` and `-2.log`.

| Injected fault | Old checker | New checker |
|---|---|---|
| `Disallow: /sg` in the Googlebot group | passed | `/sg: robots.txt blocks Googlebot` |
| Second canonical on `/us` pointing to `/in` | passed (read the first tag only) | `found 2` and `differs`, on `/us` and on `/us?utm_source=phase1` |
| `X-Robots-Tag: googlebot: noindex` on `/pricing` | passed | `Googlebot may not index` |
| `/terms` ↔ `/revision-policy` linked only to each other | passed | `no crawlable path from the homepage: /terms, /revision-policy` (after following 162 non-sitemap links) |
| `/service-details` 302 to itself | passed | `redirect loop` |
| `/services` 308 that drops the query | passed | `ends at /service, expected /service?utm_source=phase1` |
| `/service/mobile-apps` redirected to a 404 | passed | `ends at /service/not-a-real-service (404)` |
| Duplicate `en-GB` on `/uk` (separate run) | failed indirectly: HTML and sitemap maps differ | `/uk: duplicate hreflang codes ['en-GB']` |

## Results on the current site (local 8788)

- **Sitemap 126; reachable 126/126; unreachable: none;** deepest page is 2 clicks. No non-sitemap link needed following.
- Priority click paths:
  - `/` > `/in`, `/ae`, `/us`, `/uk`, `/ca`, `/sg`, `/service`, `/website-development`, `/seo-services`, `/service/meta-ads`, `/contact` (1 click each)
  - `/` > `/service` > `/landing-page-development-for-lead-generation` (2 clicks)
  - `/` > `/service` > `/pricing` (2 clicks)
  - Priced service destinations were taken from real links. `/in` links website, SEO and Meta ads; `/service` links the landing page. The `/us`-style hubs send all four cards to `/contact?source=/xx&service=<package>`, because no per-market service pages exist by design.
- Directives, robots.txt and canonicals: **0 problems** on 126 pages. `/community?view=wall` and `?view=leaders` stay noindex and out of the sitemap (existing check).
- Redirects: all 11 are a single 308 to a 200 destination with the query kept.
- hreflang: 7 pages (`/` plus six hubs), reciprocal, en-GB on `/uk`, x-default on `/`, HTML matches XML, no duplicates.
- Exclusions: `/au`, `/nz` and `/ie` return 404 with noindex and are not in the sitemap. `/admin` and `/api/` are disallowed.

Raw heads for the main URLs are in `.wrangler/phase1-evidence-local.txt` (111 lines). For example:

```
GET /                      200 text/html
  <meta name="robots" content="index, follow"/>
  <meta name="googlebot" content="index, follow, max-video-preview:-1, max-image-preview:large, max-snippet:-1"/>
  <link rel="canonical" href="https://www.reddystack.com"/>
  <link rel="alternate" hrefLang="en-GB" href="https://www.reddystack.com/uk"/> … x-default → https://www.reddystack.com
GET /us?utm_source=phase1  200, canonical https://www.reddystack.com/us
GET /services              308 Location: /service
GET /au                    404, robots noindex
```

## Findings by type

**Site defects (P0): none confirmed.**

**Site defect outside P0, confirmed, not fixed.** Contact pre-selection drops for older service slugs. 74 page links across 8 slugs pre-select nothing on `/contact`. The page and canonical are fine, so crawling and indexing are not affected, but the buyer's choice is lost. Server HTML shows `aria-pressed="false"` on all chips for `?service=seo-websites`. For `?service=meta-ads`, "Meta ads management" shows `aria-pressed="true"`. The choices come from D1 (`landing-page-basic`, `website`, `seo`, `meta-ads`, `not-sure`).

| Slug | Internal links |
|---|---|
| seo-local-seo | 16 |
| seo-websites | 15 |
| google-ads | 13 |
| ad-creatives | 12 |
| ugc-videos | 12 |
| applications | 3 |
| mvp-builds | 2 |
| business-automation | 1 |

The checker prints these as `WARN`. Smallest next step: an owner decision on mapping. For example, `seo-websites` → `website` and `seo-local-seo` → `seo`. Services that are now custom quotes could stay unselected or map to "Not sure yet". The mapping would be a small alias in `ContactForm`'s initial state. That touches the protected contact flow, so it was left out.

**External configuration (edge, live read-only GETs at 18:08 UTC).**
- `https://reddystack.com/in?utm_source=phase1` returns **308** → `https://www.reddystack.com/in?utm_source=phase1` (correct).
- `http://www.reddystack.com/in?…` returns **301** → https www (1 hop).
- `http://reddystack.com/in?…` returns **301** → `https://reddystack.com/…`, then **308** → www. That is two hops: Cloudflare's HTTPS upgrade runs before the Worker's host rule. It is minor. Fixing it with a single edge redirect rule is a Cloudflare dashboard change, which needs the owner's approval.
- `https://www.reddystack.com/services?…` returns 308 → `/service?…`. `/au` returns 404. `robots.txt` returns 200.

**Checker defects fixed.**
- Reachability accepted disconnected cycles.
- The noindex regex needed `name` before `content` and ignored googlebot tags and X-Robots-Tag.
- Only the first canonical was read.
- robots.txt was checked only for a literal `Disallow: /`.
- Duplicate hreflang codes were hidden by the map.
- Only one redirect was checked.
- 404s were not checked for noindex.

**Unverified.** Google's chosen canonicals, index coverage and rankings (needs Search Console). Edge behaviour beyond the GETs above.

## Commands (repo root, `SEO_CHECK_BASE=http://127.0.0.1:8788`, log `.wrangler/phase1-gate.log`)

| Command | Result |
|---|---|
| `npm run lint` | pass |
| `node scripts/check-contact.mjs` | pass |
| `npm test` | pass: **57/57** (includes the 7 new fixtures) |
| `npx tsc --noEmit` | pass |
| `npm run check:size` | pass. It scans `src/` only, so it covered the two new `src/lib` files. Checker line count from `wc -l`: 328 (ceiling 400); `seoChecks.ts` 172, test 103 |
| `SEO_CHECK_APEX=https://reddystack.com node scripts/check-seo-routes.mjs` | pass, 126 pages, 8 WARN lines (contact slugs) |
| `node scripts/check-ui-contracts.mjs` | pass |
| `node scripts/check-browser.mjs` | pass, including no-JS content and reduced motion |
| `npm audit` | 0 vulnerabilities |
| `git diff --check` | clean |
| Old checker on the baseline preview | pass, 126 pages (`.wrangler/phase1-seo-before-oldchecker.log`) |

Screenshots: none, because no rendered page changed.

All `.wrangler/phase1-*` logs, evidence files and the fault proxy are in an ignored folder and exist only on this machine. The proof that gets committed is the 7 fixtures in `src/lib/seoChecks.test.ts`.

## Risks

- The reachability crawl reads server HTML only. Links added by client JavaScript are not counted, which matches what Googlebot sees before rendering.
- The redirect list is a hand-picked sample of the redirects in `next.config.mjs`. Importing the config would start the Cloudflare dev proxy. A new redirect needs a line in the checker.
- Attribution: query variants return 200 with no redirect, so `utm_*` tags reach the page. `src/lib/attribution.test.ts` covers parsing the channel and market. Copying the tags into sessionStorage in the browser was not exercised in this run.
- `nofollow` links still count as crawl paths, since Google treats nofollow as a hint. The site has no internal nofollow links today.
- The apex check depends on the network and only runs when `SEO_CHECK_APEX` is set.
- The 8788 preview is still running from `.wrangler/release-check-13`. Never deploy that scratch build.

**Local readiness: ready for Codex review. No release action happened: nothing committed, pushed or deployed, and no external setting changed.**
