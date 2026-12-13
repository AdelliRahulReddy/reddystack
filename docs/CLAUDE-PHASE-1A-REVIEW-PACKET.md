# Phase 1A review fixes: packet for Codex

**14 December 2026 · Claude · local only, nothing released.** Specification: [CLAUDE-PHASE-1A-REVIEW-FIXES.md](CLAUDE-PHASE-1A-REVIEW-FIXES.md). Previous packet: [CLAUDE-PHASE-1-REVIEW-PACKET.md](CLAUDE-PHASE-1-REVIEW-PACKET.md).

## Verdict

All five findings were reproduced and are fixed: four in the checker and one on the site (mobile pricing navigation). Each fix has a regression that failed before the fix and passes after. The full AGENTS.md gate passed on a fresh, verified isolated Worker. The browser check passed three times in a row, covering 48 measured mobile jumps.

**Local readiness: ready for Codex review.** There was no commit, push or deployment, and no external setting was changed. Contact work (01B) was not touched. Search Console indexing is not verified.

## Baseline and environment

- Branch `dev`, HEAD `fdb2789`. The Phase 1 working-tree changes were kept. The research files, team roles and 01B brief were left untouched.
- Isolated Worker: `.wrangler/release-check-13`, with `src/` synced from this tree after the fix (`diff -rq` clean). All other build inputs are identical. Both `worker.json` and `wrangler.json` set `remote: false`, with no account ID and no env files. The `next-env.mjs` exports are empty. At runtime the Worker reported `env.DB … local`. Built at `.wrangler/phase1a-build.log` and served on **127.0.0.1:8788**. The bundle contains the new handler (chunk `2025-c0cc378509cca486.js` contains `pushState(null,"",`).
- The stale `seo-check-13` Worker on 8787 was neither used nor touched.

## Findings: root cause, fix, before and after

### 1. Googlebot noindex in the body was ignored (checker)

- **Root cause:** `googlebotDirectives` read only `headOf(html)`, the text before the first `</head>`.
- **Fix:** It now reads every real `robots` and `googlebot` `<meta>` element in the document, plus any X-Robots-Tag that applies to Googlebot. A restrictive directive still wins over `index`.
- **Before:** fixture failed (`actual: false`). Codex reported that the injected `/pricing` case exited 0.
- **After:** fixture passes. The integration proxy injects `<meta content="noindex" name="googlebot">` before `</body>` on `/pricing` and the checker exits 1 with `/pricing: Googlebot may not index (…, noindex)`.

### 2. Comments and inert HTML counted as links and directives (checker)

- **Root cause:** regexes over raw text. They removed only `<script>` and `<template>` (and only for links), and nothing else.
- **Fix:** `elementsOf()` in `src/lib/seoChecks.ts` is one shared tokenizer, about 40 lines. It follows the HTML spec categories:
  - Comments and doctype are skipped.
  - Raw-text and escapable raw-text elements (`script`, `style`, `textarea`, `title`, `xmp`, `iframe`, `noembed`, `noframes`, `plaintext`) have no child elements.
  - `<template>` content is inert, including nested templates.
  - The `>` character inside quoted attribute values is handled.
  - It tracks whether an element is in `<head>`, which ends at `</head>`, `<body>` or the first element that belongs in the body.
- **Shared by:** links, directives, canonicals and hreflang. Sitemap XML uses the same tokenizer through a separate `xml` mode, which skips comments only.
- **Parser choice:** no HTML parser is a declared dependency. The only parser installed is Next's private `next/dist/compiled/node-html-parser`, which is not a public API, and its default raw-text list leaves out `textarea`. Adding `parse5` would break the "no dependency for a few lines" rule.
- **Before:** the fixture found links to `/t`, `/ghost`, `/fake` and `/css`, and a commented-out canonical counted as a second one.
- **After:** only `/real` and `/abs` are found. A commented-out noindex is not a directive. A disconnected pair whose only inbound anchor is commented out stays unreachable.
- **Integration:** the proxy left the only inbound links to `/terms` and `/revision-policy` inside a comment and a `<textarea>`. Result: `Sitemap pages with no crawlable path from the homepage: /terms, /revision-policy`, exit 1.

### 3. Legacy regex checks rejected valid HTML (checker)

- **Root cause:** `linkedFrom` matched only `href="/…"`. The noindex check needed `name` before `content`. The canonical check needed `<link rel="canonical" href="…">`, in that exact order and quoting.
- **Fix:** all three now use the shared parsing.
  - `linkedFrom` is built from the link graph. Each link counts as the exact target, which keeps Builders `?view=` pages distinct, and as its page without the query, which keeps the old guarantee.
  - The noindex and canonical checks are the collected `googlebotDirectives` and `canonicalProblems` checks.
  - The wall and leaders noindex checks use `googlebotDirectives`.
- **Positive integration:** the proxy rewrote the page to use `<link href='…' rel='canonical'>`, `<meta content='…' name='robots'>`, and single-quoted absolute anchors to `https://www.reddystack.com/terms`, `/revision-policy` and `/privacy-policy`. It also added a commented-out noindex and a `<textarea>` anchor.
  - The original checker failed with a false `/: noindex`.
  - The Phase 1A checker passed: 126/126 reachable, exit 0.
- **Negative integration:** the case in finding 2, exit 1.

### 4. robots.txt group matching (checker)

- **Root cause:** user-agent values were compared with `name.startsWith(value)`. So `Googlebot*` and `Googlebot/1.2` never matched, and Googlebot fell back to the generic `*` group.
- **Fix:** each `User-agent` value is reduced to its product token, the leading `[A-Za-z_-]+`, case-insensitively. This matches Google's documented parser behaviour. The crawler uses every group whose token equals its own, merged. If none match, it uses the `*` groups. Longest-match and allow-on-tie are unchanged.
- **Fixture coverage:** `Googlebot*`, `Googlebot/1.2`, `googlebot` and `GoogleBot` all apply. The specific group replaces the generic one. Repeated groups merge. Bingbot falls back to the generic group. `Googlebot-News` and `Googlebotnews` do not apply to Googlebot. The existing `/admin` and `/api/` exclusions still hold on the live robots.txt.
- **Before:** `AssertionError: Googlebot*`. **After:** passes.

### 5. Mobile pricing jump drifted (site)

- **Reproduced** with the same agent-browser Chrome the regression uses, on the isolated Worker before the fix. Logs: `.wrangler/phase1a-nav-before-*.log` and `phase1a-nav-trace-before.log`.
  - Normal motion at 360×800 and 390×844, 16 runs: 7 runs moved after the menu had closed, 5 by 63–140 px and 2 by 630–707 px. One settled at **top 48 px**, under the 72 px header. A second 16-run sample on a rebuilt unfixed Worker settled anywhere from **14 px to 162 px**.
  - The final position for the same target varied from run to run.
  - Reduced motion settled at 188 px every time.
- **Trace** (scroll, focus and hashchange instrumented, 4 runs on `/`):
  1. Clicking the in-page link started the browser's native hash navigation at once, while the sheet was still open and the page was scroll-locked. With `html { scroll-behavior: smooth }`, that is a smooth scroll whose destination varied.
  2. About 400–570 ms later the sheet unmounted. `onCloseAutoFocus` then called `scrollIntoView({behavior:'instant'})`.
  3. Chrome did not reliably cancel the earlier smooth animation. In one run, after the instant scroll, scrolling continued to `scrollY 2308` and `top 26`.
  - So two scrolls raced and whichever finished last won. Codex's −201 px is consistent with the same race. I did not reproduce that exact value.
- **Fix** in `src/components/site/SiteHeader.tsx`, mobile menu only:
  - An unmodified click on an in-page menu link calls `preventDefault` and closes the sheet itself. Radix's `SheetClose` skips its own close once the default is prevented.
  - After the sheet and its scroll lock are gone, `onCloseAutoFocus` calls `history.pushState(null, '', hash)` if the hash has changed, which the Next 16 docs support. It then focuses the target with `preventScroll` and scrolls **once** with `scrollIntoView({behavior:'auto'})`.
  - `auto` keeps the existing CSS: smooth normally, instant under `prefers-reduced-motion` or when the site's pause-animations toggle is on.
  - Unchanged: modifier clicks, links that leave the page, desktop navigation, non-hash links, and no-JS behaviour (menu links are still real `<a href="#…">`). No global animation change, no delay and no repeated scroll.
- **After:**
  - Normal motion, 16 runs: all settled at **188 px**, with focus on the target and the correct hash.
  - Trace: sheet closes, then focus, then a single `scrollIntoView`, then `scrollend` at 188 px.
  - Reduced motion: 188 px.
  - Desktop (Chrome control at 1536 px and agent-browser at 1440): the Pricing link lands at 188 px below the 81 px header, as before.

**Regression** (`scripts/check-browser.mjs`). It covers normal and reduced motion × 360×800 and 390×844 × `/` and `/us` × 2 attempts, which is 16 jumps per run. After the dialog closes it samples every 100 ms until the position holds for 1 s, bounded at 5 s. It then requires:
- the position stopped moving;
- top at or below the header bottom and under 350 px;
- focus on the target;
- the exact hash;
- one history entry: `history.back()` must stay on the same path with an empty hash;
- every run settling within 2 px of the others. Fixed landings differ by fractions of a pixel (187.66–188.45), so the check compares spread instead of rounded equality.
- After the loop, the check pins 390×844 with dark media and no reduced motion, the conditions the Builders steps below passed under. Restoring 360×800 made the first lesson's progress button sit on the fold edge (y≈797); the click missed it in 2 of 2 runs.

| Build | Browser check result |
|---|---|
| Before the fix | Failed twice. Second run: `got 172.34, 119.34, 126, 117, 69.66, 69.66, 125.45, 125.45, 188.34, 188.34, 188, 188, 187.66, 187.66, 188.45, 188.45` |
| After the fix | Passed on 3 runs before the final edits and on the final run (`phase1a-browser-final.log`): `one stable landing at 188px, focus, hash and one history entry` |

I first measured history with `history.length`. That was wrong: the count stops growing once the session reaches Chrome's history cap. I replaced it with the back-navigation check instead of dropping it.

## Files changed in Phase 1A

| File | Change |
|---|---|
| `src/lib/seoChecks.ts` (214 lines) | Shared `elementsOf` tokenizer, which links, directives, canonicals and hreflang now use. hreflang has an `xml` option. robots.txt matches by product token. |
| `src/lib/seoChecks.test.ts` (149 lines, 11 tests) | 4 new Phase 1A fixtures. The hreflang fixture is split into HTML and XML cases, still asserting duplicates. |
| `scripts/check-seo-routes.mjs` | The legacy `linkedFrom`, noindex, canonical and wall-noindex regexes now use the shared parsing. The duplicate hard asserts became collected checks, so one run lists every failure. hreflang reads the full HTML (head links only) or the sitemap (xml). |
| `src/components/site/SiteHeader.tsx` (+15/−6) | **Site fix:** one scroll after the mobile menu closes. Kept separate from the checker work. |
| `scripts/check-browser.mjs` | Settled-position regression for the mobile jump. |
| `PROGRESS.md` | One local-only entry. |
| `docs/CLAUDE-PHASE-1A-REVIEW-PACKET.md` | This file. |

## Commands (final fixed Worker on 8788, rebuilt after capturing the before screenshots; log `.wrangler/phase1a-gate-final.log`)

| Command | Result |
|---|---|
| `npm run lint` | pass |
| `node scripts/check-contact.mjs` | pass |
| `npm test` | **61/61** pass |
| `npx tsc --noEmit` | pass |
| `npm run check:size` | pass (scans `src/`). `wc -l`: checker 321, browser check 325, `seoChecks.ts` 214, `SiteHeader.tsx` 173; ceiling 400. |
| `SEO_CHECK_APEX=https://reddystack.com node scripts/check-seo-routes.mjs` | pass: 126/126 reachable, the www host checked at the edge, 8 known contact-slug WARN lines (01B scope) |
| `node scripts/check-ui-contracts.mjs` | pass |
| `node scripts/check-browser.mjs` | pass on the final run (`phase1a-browser-final.log`) and on 3 earlier runs. Includes no-JS content and reduced motion. |
| `npm audit` | 0 vulnerabilities |
| `git diff --check` | clean |

Fault and fixture logs:

| Log | Shows |
|---|---|
| `.wrangler/phase1a-fixtures-before.log` | The 4 new fixtures failing before the fix |
| `.wrangler/phase1a-integration.log` | Negative and positive proxy runs |
| `.wrangler/phase1a-browser-before.log` | The regression failing on the unfixed build |

## Browsers used

- **Mobile reproduction, traces, measurements and screenshots:** agent-browser, the same CLI `check-browser.mjs` uses. It drives Chrome over CDP with exact viewport and reduced-motion emulation.
- **Desktop check:** Chrome control (Claude in Chrome). Chrome control resizes the window, not the viewport, so it cannot give an exact 360 or 390 CSS-pixel viewport: a 1440 px window gave a 1536 px viewport at this display's scaling.

## Screenshots

28 PNGs in `.wrangler/phase1a-shots/`:
- `/` and `/us` at 360 and 390 px, motion and reduced, each shown at the top, with the menu open, and after landing;
- `/` and `/us` at 1440 px in both motion settings.

Before the fix: 16 PNGs in `.wrangler/phase1a-shots-before/`, each named with its settled top. For example, `before-home-360-normal-1-top14.png` shows the pricing heading and the first country chips hidden under the header.

After the fix: every landed shot measured top 188 px, focus on the target and the correct hash. Reviewed: `home-360-motion-landed`, `us-390-reduce-landed`, `home-390-motion-menu`, `us-1440-reduce`. The section heading sits clear of the header, the menu renders as before and the desktop is unchanged.

All `.wrangler/` files are ignored by Git and exist only on this machine. The committed proof is the fixtures and the browser regression.

## Risks

- **Tokenizer limits.** It is not a full HTML5 tree builder. Misnested tags and implied end tags are not modelled, and `<noscript>` content counts as markup, because that is what the server sends. `inHead` follows the spec's implied-body start for common elements. That is enough for server-rendered Next output and the fixtures, but it is not a general-purpose parser.
- **No `hashchange` event.** The mobile jump now uses `pushState`, which does not fire `hashchange`. Nothing in `src/` listens for it or styles `:target` (checked with grep). Back and forward between hashes is native browser behaviour.
- **Positions are measured, not run on hardware.** The 188 px landing is measured in Chrome emulation at 360 and 390 widths, not on a real iOS or Android device. Safari's smooth-scroll and `scrollend` timing were not tested.
- **Redirect coverage.** The redirect check still covers a hand-picked sample of `next.config.mjs`, as in Phase 1.
- **Other metadata checks still use exact-pattern regexes.** Title, description, og and twitter tags, JSON-LD and breadcrumbs assume Next's exact serialisation. They fail closed: they can raise false failures, never false passes.
- **Analytics after the jump change.** App code sends `page_view` by pathname with `send_page_view: false`, so the hash change adds no page view of its own. If GA4 enhanced measurement has "page changes based on browser history events" turned on, `pushState` may be counted differently from the old native fragment jump. That is a GA property setting and was not checked.
- **Lesson button near the fold.** At 360×800 the first Builders lesson's progress button sits on the fold edge, so an automated click there misses. It was already present and is only noted here; the check runs those steps at 390×844.
- **Preview left running.** The 8788 preview is still running from `.wrangler/release-check-13`. Never deploy it. To stop it, end the `wrangler dev … --port 8788` node process, which restarts `workerd` if only that is stopped.

**Local readiness: ready for Codex review. No release action happened: nothing committed, pushed or deployed, and no external service changed.**
