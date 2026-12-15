# Performance (Phase 4, section 16)

Date: 2026-12-15. Target: production mobile LCP under 2.5 s (reported ~2.63 s PSI median) with no visual change.

## Verified pre-release homepage baseline

Three saved PageSpeed Insights runs per device for https://www.reddystack.com/ on 15 December 2026 (05:27–05:28 IST) predate Phase 4. These are lab results. Repeat after production deployment before attributing any impact to this change.

| Device | Scores | Median score | LCP runs in ms | Median CLS |
| --- | --- | --- | --- | --- |
| Mobile | 94, 97, 95 | 95 | 3076, 2628, 2626 | 0.0032 |
| Desktop | 100, 100, 100 | 100 | 668, 681, 690 | 0.0121 |

Mobile median LCP was 2.628 seconds. All three mobile traces identified the profile card's service description paragraph as LCP. Observed render delays were 733, 288 and 410 ms with TTFB of 4–5 ms. The text has no image load phase. These observed timings use a different clock from the simulated LCP score. Lighthouse estimated 150–290 ms of render-blocking savings. Inspect critical styles and fonts first. Recheck any change with the same three-run method.

## Original attempt during handoff

### PSI medians this session: NOT OBTAINED
- The anonymous PageSpeed Insights API returned HTTP 429 (daily quota of the shared key) on every attempt, including a retry. See `psi-attempt-2026-12-15.json`.
- Direct `curl` to www.reddystack.com from this machine timed out, so no TTFB, header or HTML evidence was gathered either.
- /in and /how-much-does-a-website-cost-in-india: not measured, same reason.
- So the LCP phase breakdown (TTFB / load delay / load time / render delay), render-blocking list, unused JS/CSS, main-thread work, CLS and third-party figures are all unknown. Nothing below is measured.

### Evidence that does exist in the repo
- docs/STUDIO-LAUNCH-MEASUREMENT.md: live PSI before the Studio release, median mobile 94, LCP 2.48 s, TBT 156 ms, CLS 0.018. The mobile LCP element was the profile paragraph (the `intro` `<p>` in HomeHero's profile card) in all three runs. Brief figure of 2.63 s is later than that run.
- PROGRESS.md 2026-12-13: on Builders, the largest paint came ~330 ms after first paint and Google Analytics had already started loading; fixing the streamed boundary moved the LCP to the first frame. Same pattern is a plausible suspect for the home paragraph, unproven.
- The LCP element is text, not the portrait (the portrait has `preload`). A text LCP means no image load delay or load time; the delay is TTFB, CSS/font blocking, or render delay (main thread busy).

### Code read (LCP path), findings
1. Hero heading and paragraph are server-rendered; no opacity-0 fade on them. `HeroMotion` (`RoleMorph`, `EnquiryTicker`) is the only client code in the hero; `RoleMorph` has no state. Only `.role-cycle` / `.flow-caption` spans start at opacity 0 (non-LCP).
2. Fonts: Inter is the only preloaded face (variable, latin, `display: swap`, next/font size-adjusted fallback), so the paragraph should not shift on swap. Space Mono (`.mono-label`, used in the hero role line) and Gochi Hand (the large "My Story / My Work" titles) are `preload: false` and fetched on first use, after CSS; they are not LCP candidates unless they are the largest paint on a small phone.
3. SiteOpening (home only, first visit, motion allowed): the inline script is tiny. Only the section-switcher nav is animated. Its `::before` animates `inset` and `border-radius` (main-thread, not compositor) for 2.75 s from first paint, exactly in the LCP window on a throttled CPU. The area is a ~64 px bar, so cost is probably small, but it is the one thing in my files that keeps the main thread busy at that time. Changing it alters the opening animation, so no change made.
4. RevealObserver runs after hydration and measures geometry of the cards (`getBoundingClientRect`); it follows hydration and normally comes after LCP.
5. GoogleAnalytics (`src/components/analytics/GoogleAnalytics.tsx`, not in my file ownership): `next/script` `afterInteractive` for gtag.js plus an inline config script, fetched right after hydration. On a throttled mobile run this competes with the paragraph's final paint. `lazyOnload` would move it after the load event. Page-view code already retries for 10 s on `reddystack:analytics-ready`, so it tolerates a late tag. PROPOSED-EFFECT only, owner of that file should decide.
6. CSS: main CSS ~119 KB raw before compression (HANDOVER-2026-12-13), plus `mobile-textures.css` with data-URL PNGs behind `:has(#home-title)` selectors. Style cost of `:has()` is a candidate for render delay; not measurable here.

### Changes made
None. With no phase breakdown, any edit to fonts, the opening animation or CSS would be a guess on a score that is already near the threshold. Per brief, no fake fix.

### Candidates, ranked (all PROPOSED-EFFECT, none measured)
1. GA `strategy="lazyOnload"` (one word, `GoogleAnalytics.tsx`). Lowest risk; effect only if GA runs before LCP in the PSI trace.
2. Move the opening `::before` to a compositor-friendly animation (transform/clip-path) or play it only after `load`. Changes the animation, needs design sign-off.
3. Preload Space Mono only if the trace shows the hero mono label's font swap as the late paint.
4. If TTFB dominates (SiteLayout awaits `getSettings(getDb())` on every request, D1 in the path, no static HTML), the fix is caching settings or serving the page statically, not front-end work. Check the PSI "Server response time" audit first.

### To verify after deployment (lead agent)
- PSI mobile on live www, three runs with distinct fetch times, median, for `/`, `/in`, `/how-much-does-a-website-cost-in-india`. Record from the JSON: `largest-contentful-paint-element`, `lcp-breakdown-insight` (or `largest-contentful-paint` phases), `render-blocking-insight`, `unused-javascript`, `mainthread-work-breakdown`, `third-parties-insight`, CLS, TBT. Retry with a PSI API key or pagespeed.web.dev in the browser if the quota is still exhausted.
- Dominant LCP phase decides the fix: TTFB high means edge/D1; render delay high means CSS, GA or main thread; load delay high means font/CSS discovery.
- Viewports 320, 360, 390, 768, 1024, 1440, each with motion and with `prefers-reduced-motion: reduce`, plus no-JS: hero text visible, opening animation unchanged, skip link and keyboard tab order intact.
