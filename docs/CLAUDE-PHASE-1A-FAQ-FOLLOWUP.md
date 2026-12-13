# Phase 1A follow-up — Mobile FAQ landing

Claude, read AGENTS.md, the Phase 1A specification, your review packet and the relevant project skills and installed Next.js guides. Work locally on the existing changes. Preserve the passing SEO, pricing, history and accessibility checks. No commit, push, deploy, production writes, real submissions or external changes.

## Reproduction from Codex on 14 December

On the isolated Worker at 127.0.0.1:8788, use Chrome control at 390×844 with normal motion. Start at the top of /uk on a fresh load. Open the mobile menu and select FAQ before manually scrolling through the page. Measure #home-faq after motion settles. The correct hash and focus alone can conceal a bad landing.

- First tap on /uk landed the heading at −271px. Only questions 4 and 5 were visible. A second tap settled near +188px.
- Going through Services then FAQ also reproduced on /uk and /us, including keyboard activation on /uk. The first /us heading landed near −271px.
- In a separate browser-only comparison on a fresh /uk, setting the preceding #who section's content-visibility to visible before tapping FAQ landed the heading at +187.7px. Local screenshots are .wrangler/codex14-uk-faq-true.png (unmodified) and .wrangler/codex14-uk-faq-false.png (diagnostic override). No production code was changed in that experiment.

## Implementation and acceptance

1. Reproduce the first-tap failure before edits. Trace src/styles/studio.css around lines 191–201, #who and #home-faq in HomeView.tsx and the close handler in SiteHeader.tsx. Test whether the estimated 108rem height changes during navigation. Preserve deferred rendering where practical. Choose the smallest reliable fix and explain the tradeoff. Avoid global overrides, hardcoded offsets, timers or repeated scroll corrections.
2. Add a regression in scripts/check-browser.mjs on a fresh hub visit before any action that could force layout of #who. Verify the actual FAQ heading is visible below the sticky header and the first question is reachable, with correct hash, focus and history. Require stability after scroll. Check first and repeated activation, keyboard and pointer, 360×800 and 390×844, normal and reduced motion on /uk and /us. Spot-check /ca, /ae and /sg. Keep the 16 existing pricing runs intact.
3. Restore 360×800 Builders lesson coverage alongside 390px. At 360 the first .bk-mark spans y=796.7–840.7. Codex verified that centering the control in view, clicking normally and reloading preserves progress. Scroll into view, confirm a visible unobstructed hit target and use the real browser click. No forced JS click, no layout redesign.
4. Run the complete AGENTS.md gate against a fresh isolated local build. Return the diff summary, first-tap before/after positions and screenshots, regression results, and known limitations. Keep the contact changes in 01B separate. Stop before release and return for Codex review.
