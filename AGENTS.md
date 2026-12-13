# ReddyStack agent instructions

## Where truth lives (read these, don't re-guess)
- PRD.md — what the site must do and sell.
- ARCHITECTURE.md — stack, database, data flow.
- DESIGN.md — look, wording, page shapes.
- RULES.md — the 10 non-negotiables.
- TASKS.md + PROGRESS.md — what is done, what is open.
- `.agents/skills/SOURCES.md` — the installed skills and where each came from.
If this file ever disagrees with one of those, the other file wins for its own topic. The 2026-10-25 India-first direction (India-wide target, public prices) overrides any older line anywhere in this repo. Since 2026-11-25 the backend is Cloudflare (Workers + D1 + R2 + Access, branch cloudflare-migration) and the site sells to India (public rupee prices on /in) and, since 2026-12-03, through country hubs /ae, /us, /uk, /ca and /sg (since 2026-12-04 each shows the same four packages priced in its own currency; the clinic offer is retired and its /au /nz /ie pages return 404). Since 2026-12-04 the price list is four services (landing page, business website, SEO, Meta ads); the 7 day enquiry plan is switched off and everything else is a custom quote; the public site never says "AI".

## Authority
- Owner: Adelli Rahul Reddy. Agents have full control of this repository: edit any file without asking first — code, design, content, data, config, docs, scripts.
- Commit, push, and deploy ONLY on the owner's explicit word for that exact step. State in the handoff what was pushed or deployed.
- Ask before anything that cannot be undone, or anything outside this repo: deleting Git history, rotating or exposing credentials, changing DNS, hosting, Resend, GA4, or Search Console settings, or spending money.
- Never commit secrets. Env files stay out of Git.

## Mandatory skills rule
Skills live in `.agents/skills/`. Before starting any build, fix, redesign or audit task, read the matching skill(s) first and follow them:
- Design / redesign / new page: frontend-design + design-taste-frontend; system choices: ui-ux-pro-max; premium finish: impeccable; shadcn/Tailwind implementation: ui-styling; motion: emil-design-eng; accessibility/UX check: web-design-guidelines; landing page structure, copy and visual system: landing-page-design (DESIGN.md records where the site bends it); work inside Figma: figma-designer.
- Database / auth: no Cloudflare skill is installed; follow ARCHITECTURE.md and docs/CLOUDFLARE.md (the supabase skills apply only to the old Supabase project).
- Speed / bloat: next-bundle-optimizer + ponytail (smallest change that fully works; never add a dependency for a few lines).
- SEO: claude-seo + seo-audit. For technical SEO release verification, also read `seo` (Addy Osmani's Web Quality Skills).
- Ads / creative: meta-ads, google-ads, ad-creative; brand: brandkit, canvas-design.
- Offer / marketing: founder-offer, founder-marketing.
Never invent a design system, price, SEO rule or ad structure a skill already covers. If no skill covers the task, say so and continue with PRD.md / ARCHITECTURE.md / DESIGN.md / RULES.md.

## Stack (detail in ARCHITECTURE.md)
- Current source design (2026-12-13). The dark bento section of DESIGN.md supersedes the legacy scrapbook styling below. Shared motion CSS lives in `src/styles/studio.css`, with pointer lighting and visibility tracking in RevealObserver. Keep motion optional. When `REDDYSTACK_LOCAL_PREVIEW_CONFIG` points to the isolated local Wrangler config, dev uses local data. Never infer a deployment from local changes.
- Next.js 16 App Router, React 19, TypeScript; build uses webpack (`next build --webpack`).
- Tailwind CSS v4 + shadcn/ui primitives; Phosphor icon paths inline (`LineIcon`); motion is CSS only (keyframes in `src/styles/globals.css`, scroll fade-ins from `RevealObserver`, smooth in-page scrolling), all off under reduced motion. The `gsap`, `lenis` and `motion` packages are still installed but nothing imports them.
- Cloudflare as the only backend: Workers (OpenNext) + D1 + R2 + Zero Trust Access for /admin. Deploy and DNS changes only on the owner's word. Live on reddystack.com (Worker custom domains) since 2026-11-26; Access protects only /admin and /api/admin. The old Vercel project stays deployed for rollback only (DNS no longer points to it). `npm run dev` and builds read and write the production D1.
- The previous public theme used design B, "scrapbook" (owner decision 2026-12-06, replacing the 2026-12-04 light purple look): each page is a ruled paper sheet on a grey grid desk, ink text and buttons, Fraunces headlines, Inter body, Space Mono labels, Gochi Hand notes (the only four fonts, /admin included; every font size is a token from the one scale in globals.css, never a pixel value), taped white cards, zigzag stickers, accent yellow, green, pink, blue and orange (DESIGN.md has the hexes, the text on fill rule and the motion rules); tokens in `src/styles/globals.css` scoped by `.site-theme` (the alias names stay because /admin shares them; `.card-soft`, `.pill-label`, `SectionHead`, `ButtonLink` and the pieces in `src/components/blocks/Scrap.tsx` carry the full look to every inner page, not only the frame). Phosphor icons inline in `LineIcon`. /admin keeps its own dark look. No theme toggle, Bootstrap, jQuery, Font Awesome or template CSS; do not reintroduce them.

## Quality bar
- Work at a senior level across design, frontend, backend, security, accessibility, SEO, performance, and deployment. Do not claim expertise or verification without evidence.
- Understand the existing implementation and business goal before changing it. Trace the affected flow end to end. Keep implementations simple; never ship generic, unfinished, or visually inconsistent work.
- Design as a system: consistent colour, contrast, typography, spacing, hierarchy, motion and responsive behaviour. Review the whole page, not only the edited component, at desktop (1440px) and mobile (390px) widths, with motion on and with reduced motion.
- Respect `prefers-reduced-motion` everywhere. Content must be visible without JavaScript. Protect LCP: no full-screen loaders, never fade hero text from opacity 0, hero headings server-rendered.
- Find and fix observable issues before handing back. If the standard cannot be reached, stop that part and say exactly what is missing.
- Report only what was actually verified. A passing build does not prove visual quality, delivery, rankings, or performance.
- Speed claims come from PageSpeed Insights on the live URL (median of three runs). Local headless Lighthouse on this machine uses a software GPU and a far-away Cloudflare route, so its scores are not evidence either way.

## Verification (from the repo root, before any push or deploy)
For an isolated preview build, use a separate local copy with local D1 fixtures
and remote bindings disabled in its Wrangler config, including env.build.
REDDYSTACK_LOCAL_PREVIEW_CONFIG alone covers dev but static generation can
read the default Wrangler config. Never deploy the isolated preview copy.

```sh
npm run lint
node scripts/check-contact.mjs
npm test
npx tsc --noEmit
npm run preview          # real Worker on http://localhost:8787
SEO_CHECK_BASE=http://localhost:8787 node scripts/check-seo-routes.mjs
node scripts/check-ui-contracts.mjs
node scripts/check-browser.mjs
npm audit
```
Production builds copy `.env` and `.env.local` into the Worker (`.open-next/cloudflare/next-env.mjs`). Before an approved deploy, build and deploy with `.env.local` held outside the tree and `NEXT_PUBLIC_GA_MEASUREMENT_ID` set in the shell, check that next-env.mjs is empty, and keep server keys in Worker secrets. `npm run deploy:staging` deploys to the live reddystack.com.
`SEO_CHECK_BASE` points the SEO and UI checks at a server (staging: the workers.dev URL). The browser check needs the `agent-browser` CLI. Contact and browser checks do not send email. Also inspect screenshots of changed pages at 1440px and 390px, with motion on and with reduced motion.

Keep this file current: when a change makes something here wrong, update this file in the same change.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
