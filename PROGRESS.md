# ReddyStack — PROGRESS (append-only build log)

- 2026-09-26: live site v2.0.0 (Next.js, dark design, US/UK proof-first
  positioning, custom quotes, no database).
- 2026-10-23: Founder Skill Board (3x FUND IF, 4.7/10) + Competitors
  (gap: exclusive enquiries from a client-owned asset, baseline report,
  named person, fixed price, no lock-in) for the India enquiry stack.
- 2026-10-25: Supabase project `reddystack` (lclgzoishrlhgocgfyln) created;
  18 tables + seed (6 services, Enquiry Sprint ₹14,999, works) verified;
  RLS policies + grants applied; admin owner row (thereddystack@gmail.com).
- 2026-10-25: build 1 parts 1–4 (OpenCode): public pages (services,
  calculator, works, process, FAQ) + full /admin (dashboard, services,
  enquiries, works, content, settings) reading/writing Supabase.
  Gates green: lint 0/0, build success (134 routes), tests 10/10,
  typecheck clean. Sync proof: owner confirmed price changes reflect on
  the site; test rows deleted, DB clean (0 quotes, 0 enquiries).
- 2026-10-25: structure cleanup (owner-approved): root docs = AGENTS,
  PRD, ARCHITECTURE, DESIGN, RULES, TASKS, PROGRESS; docs/ trimmed to
  README, CODEBASE, AI_SEO_PLAYBOOK, BUSINESS_PROFILE; deleted
  context/, CODEX_README, September US/UK SEO research files, and stale
  test output. File-size law enforced by scripts/check-file-size.mjs.
- OPEN: homepage rewrite to the India enquiry stack (owner-approved
  2026-10-25; old deep pages stay in footer as legacy/SEO content;
  foreign clients in phase 2 after Indian proof).
- 2026-10-25: homepage rewrite DONE (owner-approved). Homepage + /pricing
  + nav now read Supabase: hero/positioning from site_content, Enquiry
  Sprint from bundles, service prices from services, works (client vs
  portfolio) from works, guarantee from settings, FAQs from faqs. Removed
  US/UK copy (Proof Sprint/Stack Build/Operate, custom-quote language),
  the visitor-country "Visiting from …?" banner (+ /api/visitor-country +
  CountrySuggestion), and PricingData. Market pages (/us /uk …) keep the
  legacy HomeV3 as SEO content. Gates green (lint 0/0, build success,
  tests 10/10, typecheck clean). Note: services."Landing page (Basic)"
  is ₹5,989 in the DB (seed was ₹4,999) — a leftover owner test change to
  confirm/restore.
- 2026-10-25: build 1 SHIPPED live (owner word "Ship build 1 live now"): commit f9dc520 pushed to main on github.com/AdelliRahulReddy/reddystack; Vercel env vars (NEXT_PUBLIC_SUPABASE_URL + NEXT_PUBLIC_SUPABASE_ANON_KEY) added by owner; live verified: /calculator shows all 6 services with exact prices, homepage hero + Enquiry Sprint ₹14,999.
- 2026-10-25: Landing page (Basic) price restored ₹5,989 → ₹4,999 (owner decision; the ₹5,989 was a sync-proof test leftover).
- 2026-10-25: 25 agent skills installed in .agents/skills/ (provenance in SOURCES.md); mandatory-skills rule added to AGENTS.md.
- 2026-10-25: root docs standardised (one file, one job, no repeats, no pointers to deleted files): AGENTS.md 146 → 65 lines, PRD.md reframed to live + next builds, ARCHITECTURE.md corrected (RLS done, live on Vercel, real folder map), DESIGN.md corrected (current look NOT final; design changes must follow the design skills), RULES.md + rule 11 (docs standard).
- 2026-10-25: design-review fixes on branch dev (not committed, not deployed): contact page India-first (INR budgets only, service chips read from bundles + services, phone required, email optional; API + scripts/check-contact.mjs in sync); About page India-first story (employer history unchanged); FAQ honest empty state + no empty FAQPage schema; Enquiry Sprint selectable in the calculator (?pick=<slug> pre-selects; quote_items stores the Sprint line price-only, no bundle column yet); homepage form phone-first; hero shows the Sprint price; header button on phones; phone bottom bar (WhatsApp / Call / Get quote) replaces the floating button below 961px; calculator phone total bar; enquiry close on services/works/process/faq/pricing; works cards show image_url when set; admin lead-offer editor (bundles). Gates: typecheck clean, lint 0/0 (.agents/** now ignored), tests 13/13 (10 existing + 3 new), check-contact pass, build success (134 routes), check-seo-routes 118 pages pass. check-ui-contracts and check-browser fail on old-homepage ids (hv3-*), stale since the homepage rewrite.

- 2026-10-25: full public-site redesign on branch dev (not committed, not deployed). One system for every public page: dark charcoal ground, warm ink, one marigold action colour (scoped to the public site via `.site-theme`; /admin unchanged), Sora + DM Sans only, one type scale, one button, one card, one section rhythm. Plain-words homepage (offer headline, price, promise and one action on the first phone screen), animated "ad → message → enquiry" explainer (CSS only, reduced-motion safe), labelled examples (enquiry page, message, weekly report), work showcase with clean picture slots, one menu (Home, Services, Pricing, Works, Process, FAQ, Contact + Enquire), one footer with country links, breadcrumbs on inner pages, every page ends with an enquiry step. Country pages keep their routes and market copy on the shared template. Removed: smooth scroll, GSAP scenes, custom cursor, scramble/split text, glow and grid backgrounds, page transitions, old homepage template and illustrations (gsap, lenis, motion, sass now unused but still installed). Homepage JS ~1,039 KB → ~822 KB unpacked; fonts 4 → 3. Gates: typecheck clean, lint 0/0, tests 13/13, check-contact pass, build 134/134, check-seo-routes 118 pages pass. Report: docs/redesign-2026-10-25.md.
- 2026-10-25: public site converted to LIGHT on branch dev (owner decision; not committed, not deployed). Tokens only, same layout, words, explainer, examples, menu, footer, country pages and phone bar: bone background #f6f4ef, ink #1c1915 (16:1), muted #5c564c (6.7:1), white cards with a visible edge + soft shadow (`shadow-card`), marigold #f2b13a fill with dark ink on buttons (9.6:1), darker amber #8a5a00 for accent text and links (5.5:1), input borders #8f8677 (3.3:1). /admin keeps its dark look (public tokens scoped by `.site-theme`). AGENTS.md dark-only line and DESIGN.md direction updated; TASKS.md design-direction item ticked. Gates: typecheck clean, lint 0/0, tests 13/13, check-contact pass, build 134/134. Measured contrast on 14 pages (1,600+ text elements): lowest 4.94:1, no real failures.
- 2026-10-26: homepage improvement run on branch dev (not committed, not deployed). Hero rebuilt around the outcome: no price, no plan name, one action, and a tap-through enquiry journey (customer sees your ad → messages, calls or fills a form → enquiry reaches your phone) on a phone mock that plays once, stops on the first touch, and shows a complete still picture with reduced motion. "Enquiry Sprint" is now shown as "7-day enquiry plan" everywhere public (display label only; database name and prices unchanged; zero occurrences across 124 built public pages). Offer block compressed into one card with three tap-to-open examples; promise shown once; the old journey section and promise band removed from the homepage; homepage FAQ folded into the enquiry close while empty (pricing too). Contrast: muted #4a443b, accent text #734a00, solid sticky header and bottom bars; measured lowest body 7.05:1, small text 7.05:1. Work cards show illustrated browser/phone frames until real pictures exist. Homepage words 939 → 757; phone page height 11,914px → 9,504px; homepage script 822.9 KB live → 817.0 KB. Gates: typecheck clean, lint 0/0, tests 13/13, check-contact pass, build 134/134, check-seo-routes 118 pages pass. Report section in docs/redesign-2026-10-25.md.
- 2026-11-15: brand palette applied to the public site (owner's word; not committed, not deployed). Same palette for website and Instagram: cream #F6F1E8 ground, charcoal #1F1D24 text, lavender #ECE6FF tint (surface-2), purple #7B4DF0 action fill with white text (5:1; hover #6C3FE6 6:1), accent text #6C3FE6 (5.4:1 on cream), lime #C8F56A highlight only (active hero step number, text selection). Tokens only in src/styles/globals.css plus one hero class; DESIGN.md and AGENTS.md updated; check-browser hover colour updated. Verified: lint, build, check-contact, check-seo-routes; contrast scan clean on 9 key pages; screenshots at 1440 and 375. Pre-existing failures, not caused by this change: check-ui-contracts and check-browser still look for the removed hv3 hero; npm audit reports existing advisories.
- 2026-11-15: "calm premium" redesign of every public page (owner's word; not committed, not deployed). Owner choices: calm premium, a few bands, all public pages, subtle motion. Same words, data, routes and palette. Larger type scale (hero up to 84px, section titles up to 56px, lead text up to 22px, nothing under 13px), more section space, one elevation (cards are an edge ring; soft shadow only on floating things), lists/steps/work items without card boxes. Bands: charcoal promise and footer (with a large wordmark), purple closing enquiry step, re-pointing the same tokens. Homepage: full-width headline, founder line beside the action, hero steps as ARIA tabs (arrow keys, Home/End), lavender offer, cream price rows. Header: lighter nav (Services, Pricing, Works, Process, FAQ + Enquire). FAQ: sticky title, plus-in-circle toggles. CSS-only scroll reveal (opacity floor 0.6, headings never animate, off with reduced motion). .taste-skill/ (inspector screenshots) added to .gitignore. check-ui-contracts and check-browser rewritten for the current markup (home-title, hero-step tabs, phone-required contact, rupee budgets, /service/meta-ads mapping); the article-search assertion now checks the link back to the blog index (search box was removed in the 2026-10-25 redesign). Contrast scan on 19 templates at 1440 (end state, animations off; 95–176 text elements per page): lowest 5.05:1, no failures; contact failed-send alert 14.1:1, its WhatsApp link 5.09:1, field errors #B42318 on white. Scroll reveal ends a fixed 180px after a block's top enters (measured: every reveal block fully opaque once its top is 40% up the screen, at 390 and 1440). Taste inspector homepage 11 → 5 fails (remaining: owner palette purple, phone float shadow, no stock photos, fixed phone bar, 3-line headline at 390px). Not run: impeccable init/concept-seed/finish-reviewer. Blog cover images still use the old green colours. check-browser also updated: the FAQ step runs on /service/meta-ads (homepage hides its FAQ while the faqs table is empty) and failed-send recovery expects the WhatsApp link (email fallback was replaced in the India-first change). Gates: lint clean, check-contact pass, build success, check-seo-routes 118 pages pass, check-ui-contracts pass, check-browser pass (all three sections). npm audit: 12 existing advisories (1 critical in next, 4 high: sharp, zod, brace-expansion, source-map-js), no package changes in this work.
- 2026-11-15: bright agency redesign of every public page (owner's word, after rejecting calm premium and bento; not committed, not deployed). Plus Jakarta Sans replaces Sora + DM Sans. Homepage: hero with highlighted "7 days.", founder photo in a round frame with floating example cards and an apps strip (approved by owner), journey in a soft card, services as icon cards with public prices, offer as a purple gradient panel with a white price card and the promise, a charcoal strip of four offer facts (7 days, plan price, 4 enquiry routes, founder answers), work cards, numbered step cards, closing purple panel with founder and form. Shared: SectionHead eyebrow pill + centring, PageHero glow + 800 headings, soft cards (`card-soft`, `shadow-card`, 24px radius), FAQ cards, service steps as cards, EnquiryStep as a rounded gradient panel. Bento CSS and the six downloaded stock photos removed (unused). Gates: typecheck clean, lint clean, check-contact pass, build success (one transient Google Fonts fetch failure, passed on retry), check-seo-routes 118 pages pass, check-ui-contracts pass, check-browser pass. Screenshots reviewed at 1440 and 390 (reduced motion) for home and 10 inner pages; motion-on spot check of the homepage at phone width. Not run: full contrast scan of the new pieces (white on #7B4DF0 is 5:1 per the palette entry above). npm audit unchanged (12 existing advisories).
- 2026-11-17: whole public site rebuilt to the landing-page-design skill
  (owner-approved intake and plan). Manrope with fixed named text styles,
  flat brand colours (only the hero H1 text has a gradient), Tailwind
  spacing and radius steps only, floating nav with a full-screen mobile
  menu, Phosphor icons inline (lucide-react removed). Homepage: hero with
  an example inbox, five benefits (one per owner worry), word-by-word
  tagline, three steps, proof, price, risk reversal, ten FAQ answers, and
  the same "Get my free plan" action at the end. Inner pages share the new
  PageHero, EnquiryStep and FAQ blocks; their long SEO copy is unchanged.
  Interface and short copy have no hyphens or dashes (long SEO copy kept). The ten FAQ answers were approved by the
  owner (2026-11-17) and show on / and /faq, with FAQ schema, while the
  faqs table is empty; client result
  slots stay hidden until the owner sends numbers. Database stays Supabase
  (Cloudflare D1 compared, not adopted). Gates: lint, contact, build, SEO
  routes (118), UI contracts, browser (incl. reduced motion) all pass; motion
  on checked in the browser. npm audit now reports 21 advisories (was 12;
  the lockfile was not changed before this count, so these are likely
  newly published). Not committed.
- 2026-11-18: homepage hero replaced (owner's word, after a reel of animated
  AI landing pages; owner chose a code-drawn scene over a paid generated
  image). Full-bleed dusk shopfront illustration in SVG and CSS
  (`src/components/home/DuskScene.tsx`, `HomeHero.module.css`): settling
  sun, lights coming on, twinkling string lights, customers walking up, and
  example enquiry cards popping in over the shop. White-to-grey heading
  gradient and lime button on the dark panel; scene below the text on
  phones. check-browser now reads each button's own hover colour (the hero
  button is lime). Gates: lint, contact, build, SEO routes (118), UI
  contracts, browser (incl. reduced motion) pass; motion on checked in the
  browser (32 running animations, heading not animated, LCP 0.44s locally).
  Not committed.
- 2026-11-18: homepage hero rebuilt again as a scroll story (owner: the dusk
  illustration did not feel premium; wanted an advanced JS story, speed cost
  accepted; story must show websites, ads and SEO). `HeroStory.tsx` +
  `HeroStory.module.css`: realistic CSS phone that tilts in 3D through four
  beats (website builds, feed ad and tap, search with the business ranked
  first, enquiries on the lock screen), pinned and scrubbed on desktop with
  GSAP ScrollTrigger (dynamic import, gsap.context cleanup, a React-owned
  wrapper around the pin so client navigation stays clean), looping on
  phones, still last beat with reduced motion or no JavaScript. Dusk scene
  files deleted; `search` icon added to LineIcon. Gates: lint, contact,
  build, SEO routes (118), UI contracts, browser (incl. repeated navigation
  and reduced motion) pass. Screens reviewed at 1536x680, 1440x900 and
  390x844 with motion on. Not committed.

- 2026-11-18: homepage hero replaced again, owner disliked the phone concept
  and chose the "growth canvas". `HeroCanvas` (tilted 3D canvas: website, ad,
  search and inbox cards joined by DOM-measured lime lines that flow into the
  inbox; four beats; step list under the canvas). Desktop pins and scrubs,
  phones loop, reduced motion or no JS shows the final canvas. Phone story
  files deleted. Gates: lint, contact, build, SEO routes (118), UI contracts,
  browser (incl. repeated navigation and reduced motion) pass. Screens
  reviewed at 1536x680, 1440x900 and 390x844 with motion on. Not committed.
- 2026-11-25: Cloudflare migration built on branch cloudflare-migration (owner word "GO"; design work saved first as commit b996281). Not deployed, DNS untouched. Next 16.3.5 → 16.4.6 + OpenNext 1.20.19 + wrangler 4.168; Supabase packages removed. D1 schema (10 tables, currency INR/USD, indexes) in d1/migrations; USD clinic packages ($750 setup, $500 Core, $800 Pro) + fx_rates setting. All queries moved to D1 (src/lib/db.ts). Admin: Supabase login removed, Cloudflare Access + per-request token check (src/lib/access.ts, tested) on every admin page and /api/admin/<action>. Country pages /sg /ae /au /nz /ie /uk for aesthetic, skin and cosmetic dental clinics (copy in src/data/ClinicMarkets.ts, prices from D1, local currency approx), hreflang + canonical + ProfessionalService/FAQPage schema; /us /ca /in → / and /ai-automation /ai-chatbot-development → /services (308). "AI" wording removed from public pages. Footer country switcher, no IP redirect. Gates: typecheck clean, lint 0, tests 17/17, check-contact pass, OpenNext build success, local Worker: check-seo-routes 115 pages pass, admin API 401 without/forged token, admin save → D1 → page verified in next dev. check-ui-contracts fails on "Our own projects" (needs a portfolio row in data; test data had none). Owner steps: docs/CLOUDFLARE.md.
- 2026-11-26: DO NOT merge cloudflare-migration into main before the DNS switch: Vercel still builds main, and this branch has no Supabase code. Not yet tested on Cloudflare itself: the R2/queue page refresh after an admin save, and a build against the real remote D1 (local tests used a local D1 copy). Open owner calls: retire the UGC video pages (/service/ai-ugc-videos, /blog/ai-ugc-videos/*; the disclosure guide still says "AI" and conflicts with RULES #4) and the Prompt Engineering post; confirm Core/Pro inclusions, fx rates, regulator lines in ClinicMarkets.ts. npm audit --omit=dev: 0 vulnerabilities.
- 2026-11-26 (later): Staging live at https://reddystack.rahul-40c.workers.dev behind Cloudflare Access (team reddystack.cloudflareaccess.com, whole Worker, Cloudflare-account policy). Supabase data moved into remote D1 (bundle renamed "7 day enquiry plan"). Verified on staging: /sg and /ae raw HTML (h1, canonical, 8 hreflang, US$ + local), admin pages and API refuse unsigned requests, owner admin save -> D1 -> /pricing updated, contact form -> Resend email to rahul@reddystack.com (key set as Worker secret). Public and enquiry email now rahul@reddystack.com. Build reads D1 via wrangler env "build" (see docs/CLOUDFLARE.md). Still open: check-ui-contracts "Our own projects" failure, check-browser, reduced-motion and 1440/390 screenshot pass, GA ID for the build, cutover steps.
- 2026-11-26 (cutover): reddystack.com and www now served by the Cloudflare Worker (custom domains); workers.dev and preview URLs off; Worker-wide Access removed; Access app "ReddyStack admin" (AUD eb57aaf0...) guards /admin and /api/admin on both hosts, verified incl. case/encoding/../ variants. Apex redirects to www in next.config.mjs. GA4 G-Q3YJ0S421Y built in. Email DNS fixed: root SPF typo, send.reddystack.com SPF added; Resend verified. Rollback: in Cloudflare DNS remove the Worker custom domains, re-add A @ 216.198.79.1 and CNAME www 3b8e2e8f761f29be.vercel-dns-017.com (DNS only). Next: merge cloudflare-migration into main only on the owner word (Vercel builds main but no longer serves the domain).
- 2026-12-03: homepage redesign, step 1 of the owner-approved site plan
  (not committed, not deployed). New story in hero, PRD and footer. The 3D
  story hero and three.js are removed. After owner feedback ("too much info",
  "confusing bento", "didn't like the lighter design") the hero is a short
  centred H1, one sentence, one button and the four services in one row,
  and the whole public site is dark (tokens in `.site-theme`, bands, work
  frames, chips, lime WhatsApp button). Services section shows real starting
  prices from the database; the 7 day plan and risk list share one dark
  panel. Checks updated for the new hero. Other pages keep their old layouts
  in the new colours; page titles still say "Enquiry Stack" (owner to
  decide). npm audit flags 8 issues in wrangler/OpenNext build tools (new
  advisories, separate upgrade task).
- 2026-12-03 (later): deleted old leftovers: supabase/, supabase-export.json,
  d1-import.sql, test-results/. Privacy policy: removed the "country
  suggestions" section (no such feature exists in the code). The six-market
  plan (hubs /ae /us /uk /in /ca /sg, shared [service] route, MarketConfig as
  the one market list) is approved as architecture; batch 1 restored the
  clinic country pages after an uncommitted blanket redirect to "/" was
  rejected. /au /nz /ie stay unchanged until the data review.
- 2026-12-03 (batch 3, not committed or deployed): enquiry attribution. D1
  migration 0003 (additive: landing_page, source_page, market, channel,
  utm_*), tested on a scratch local D1 only, NOT applied to production.
  Browser keeps first page + channel + UTM per tab; both form APIs re-check
  values; email and admin show where each enquiry came from. Privacy policy
  corrected (it still said Vercel and "no enquiry database").
- 2026-12-03 (batch 4, not committed or deployed): global homepage at "/"
  and the India hub at /in, released together; the /in → / redirect removed
  (/us and /ca still redirect). /in keeps the old homepage title,
  description, rupee prices, 7 day plan and FAQ; "/" has a new global title,
  no rupee prices, a "Where we work" row and a global FAQ. hreflang: "/" and
  /in share one group (en-IN /in, x-default /); the six clinic pages keep a
  group of their own and no longer point at "/". Sitemap 115 → 116 (adds
  /in). India lists four services (website, SEO, Meta ads, WhatsApp
  automation), no service pages yet. Checks: SEO check now verifies hreflang
  reciprocity and HTML = sitemap, /us /ca 308, /in/x and /xx 404; UI check:
  no ₹ in "/" main, ₹ and own H1 on /in. Migration 0003 must be applied to
  production before this deploys.
- 2026-12-03: migration 0003 applied to the production D1 on the owner's word
  (restore bookmark before it: 00000b29-00000000-00005136-eb15c4a23ac098811565886a536cb787).
  6 existing enquiries kept, new columns blank. Code not deployed yet.
- 2026-12-03 (batch 5a, tracking, not committed or deployed): enquiry "market"
  is now the intended market only (choice, landing page, form page); the
  phone-country fallback is removed (phone is still stored). Analytics: only
  server-confirmed sends are leads (contact, homepage and new quote_form_submit
  events); WhatsApp/call/email taps are contact_click. Browser check covers
  lead vs tap and the mobile quote flow from /in with the save intercepted.
- 2026-12-03 (batch 5b, hubs, not committed or deployed): clinic offer retired
  at /ae /uk /sg; they are country hubs (CountryHubPage, copy in
  src/content/countryHubs.ts, quote only in USD, owner to approve the copy).
  Shared /<hub>/[service] route with dynamicParams=false: no pair allowed yet,
  so every pair is 404. hreflang: / + in, ae, uk, sg in one group; au, nz, ie
  in their own (still clinic pages, unlinked, waiting on the owner). Footer
  and homepage list Global + published hubs. Dead ae/uk/sg clinic copy
  removed; MarketLandingPage stays for au/nz/ie; no D1 rows touched. Checks
  added: no clinic wording on any sitemap page or llms.txt (except au/nz/ie),
  unique H1s, every page internally linked, breadcrumb schema only with
  visible crumbs, hub hreflang group, service-pair 404s, hub UI contract.
- 2026-12-03 (batch 5c, docs only): docs/MARKET_SEO_PLAN.md: six-market
  keyword-to-URL map (demand and competition MISSING, with the exact export
  each needs), /au /nz /ie facts and a 404 proposal awaiting the owner, and
  an overlap audit (/service vs /services, /portfolio vs /works, three
  cheap-website pages, apps/MVP pairs, 14 URLs with "ai", five indexable
  pages missing from the sitemap).
- 2026-12-03 (batch 5d): no rupees on the hub quote path. The contact form
  shows US dollar budget brackets (Under $1,000 to $7,500+, amounts confirmed by
  the owner) when the enquiry is for the UAE, UK or Singapore (source page,
  else landing page); the API accepts the INR and USD brackets. On hub pages
  the phone bar's third button is "Get a quote" (contact form with the hub as
  source) instead of the rupee calculator. Checks: contact API accepts a USD
  bracket and records the hub market; UI contract for the hub phone bar and
  /contact?source=/ae budgets.
- 2026-12-03 (batch 5e, owner said yes): removed the old clinic pages /au,
  /nz and /ie. They return 404 and left the sitemap (116 -> 113 URLs) and
  hreflang; marketPlan now holds only the six hubs. Deleted
  MarketLandingPage, ClinicMarkets.ts and marketServiceSchema (no other
  users). USD clinic package rows stay in D1 (history, nothing deleted).
  Checks: the three URLs must be 404 and absent from the sitemap; no page may
  carry clinic wording. Not checked first: Search Console clicks or
  backlinks for /au (no export).
- 2026-12-04: deployed batches 4 to 5e plus the wrangler env.build fix
  (commit 6161cc8, pushed to origin/cloudflare-migration) to reddystack.com.
  Worker version dacb2612-1c6c-4ed6-a0cf-c4598085db63; rollback target
  0133c463-15de-4a59-ba94-3aa5b8627134 (`npx wrangler rollback <id>`).
  Checked live: /au /nz /ie 404, /us /ca 308 to /, sitemap 113 URLs, hubs and
  hreflang group, no rupees on /contact?source=/ae; check-seo-routes and
  check-ui-contracts pass against https://www.reddystack.com.
- 2026-12-04: deployed the light redesign (commit f1837e6, pushed to
  origin/cloudflare-migration) to reddystack.com. Worker version
  8de001cd-08ed-4db3-bb4d-a38bc195b0be; rollback target is the morning's
  dacb2612-1c6c-4ed6-a0cf-c4598085db63 (`npx wrangler rollback <id>`).
  All checks passed on the local Worker first. Checked live: home, /in, the
  hubs, /services, /process, /pricing, /contact and /works return 200, /au
  404, /us 308; check-seo-routes and check-ui-contracts pass against
  https://www.reddystack.com. The deploy fails with EPERM on .open-next if
  the local Worker preview is still running: stop it first.
- 2026-12-04: sitemap gains /calculator, /process and /faq (113 -> 116 URLs).
  `npm audit fix` (no --force) cleared the critical cross-spawn and the high
  findings; 4 moderate remain in terser under @opennextjs/aws, whose only fix
  is a breaking downgrade of @opennextjs/cloudflare, so left as is.
- 2026-12-04: maintenance deploy (commit 02f9c55) went live as Worker
  version 29e303d7-2ce3-4826-be04-4f051e0a48dd; live sitemap 116 URLs.
- 2026-12-04: simple price list and country prices (owner's word). D1
  migration 0004 applied to production: landing page ₹5,999 (the two
  landing pages merged, slug kept), business website ₹19,999, SEO ₹9,999
  a month, Meta ads ₹14,999 a month; the Next.js landing page, admin
  panel, clinic packages and the 7 day enquiry plan switched off (no
  rows deleted; rollback SQL inside the migration). Country hubs show the
  four packages in local currency (countryHubs.ts) with Offer schema; /us
  and /ca published (sitemap 118). Design: lavender picture tiles and a
  stronger card shadow, text-first work cards when there is no picture
  (WorkFrame removed). SEO: new titles for /in, /about, /pricing,
  /process; OfferCatalog on /pricing; breadcrumbs on /in; portfolio
  heading order. Contact budgets on hubs stay in US dollars.
- 2026-12-05: keyword research (Semrush via NoxTools) in
  docs/KEYWORD_RESEARCH.md + docs/keywords/: reddystack.com Authority Score
  2, no commercial rankings. Built proposals 1-3 (owner's word): /seo-services
  is now the India "SEO packages" page, the website cost page is "Website
  design cost in India (2026 price list)", and new
  /website-and-seo-services-hyderabad (sitemap 119). Prices on all three come
  from the Admin price list via {price:<slug>} placeholders, with price cards
  and Offer schema. Earlier deploy a6d373dc (2026-12-04, price list + US/CA
  hubs) is live. Commit 3de2139 pushed and deployed 2026-12-05 (version
  79d09a93-d26c-4e7c-a67a-9dccf259a17a); live checks pass on 119 URLs.
- 2026-12-05 (later): SEO length pass and keyword wording. Commit be41a35
  deployed 2026-12-05 (version a94ba0af-f056-49e8-9219-59c25c3fe7aa); live
  checks pass on 119 URLs. Cloudflare "Always Use HTTPS" turned on (owner OK).
  All 119 titles now fit 25-65 characters and descriptions 70-165 (scratch
  audit: no issues). Country hubs retargeted from the research: /ae "website
  design and SEO in Dubai and Abu Dhabi", /us "affordable web design", /uk
  "website design packages" + cost FAQ, /ca "affordable SEO", /sg "web design
  and local SEO, fixed prices" + price FAQ (FAQ prices read hubPrices). Local SEO
  page says "affordable local SEO services", Meta ads page "Facebook ads expert",
  redesign page title adds "for small businesses". The landing page cost guide
  now links to the website cost page. check-ui-contracts reads the new hub H1s.
- 2026-12-05: GA4 cleaned up (owner OK): account renamed ReddyStack, the 4 old
  Arrzone properties binned (restorable 35 days). Key events: generate_lead
  (GA4 rule copying contact_form_submit), quote_form_submit, contact_whatsapp_click.
  Analytics now skips automated browsers (navigator.webdriver) and devices opted
  out with ?notrack (?track undoes it), src/components/analytics/trackingOptOut.ts.
- 2026-12-05: industry pages (owner approved plan and deploy): /industries,
  /industries/dentists and /industries/contractors (sitemap 122). Same four
  services and Admin prices, written per trade, with a "prices in your currency"
  row linking to the country hubs. No "clinic" wording (retired offer); the
  Hyderabad page bullet now says "Dentists, doctors and diagnostic centres".
- 2026-12-05: contact form budgets in local currency (deployed b39d6e2f, owner approved):
  visitors from /us, /uk, /ae, /ca or /sg see budget ranges in dollars, pounds,
  dirhams, Canadian or Singapore dollars; India keeps rupees. The API accepts
  every listed range; tests and UI/contact checks cover /ae and /uk.
- 2026-12-05: no "ai" in web addresses (deployed b50f2e32, owner approved): 14 pages renamed,
  e.g. /service/ai-ugc-videos -> /service/ugc-videos, /service/ai-automations ->
  /service/business-automation, /blog/ai-ugc-videos/* -> /blog/ugc-videos/*,
  plus the blog category ?category=automations. Every old address 308s to its
  new one (next.config.mjs); sitemap and all internal links use the new ones.
- 2026-12-05: Cloudflare DNS tidy-up (owner approved): deleted the 5 unused
  Hostinger mail records (autoconfig, autodiscover, hostingermail-a/b/c DKIM),
  SPF is now "v=spf1 include:_spf.google.com ~all", DMARC moved p=none ->
  p=quarantine (Google and Resend both sign as reddystack.com). Min TLS was
  already 1.2. Owner asked to delete the reddywatch A record too (done). Kept:
  both google-site-verification records.
- 2026-12-05: speed fix (owner approved): public/_headers makes /_next/static/*
  cacheable for a year (was max-age=0); open-next.config.ts adds a regional
  page cache (withRegionalCache long-lived) and cache interception. Audits:
  PageSpeed mobile 98/96/100/100, Semrush 96% health 0 errors (280 "broken"
  links are wa.me answering 429 to the crawler), SEO Site Checkup 75. The 7 day
  enquiry plan stays off for good (owner, 2026-12-05).
- 2026-12-05: speed fix deployed (version 8d8476e7): pages now answer about as fast
  as a plain Cloudflare file (median ~0.7s from this connection, which Cloudflare
  routes via Marseille). HSTS on in Cloudflare (6 months, no subdomains, no
  preload) plus nosniff; header confirmed live.
- 2026-12-05: audit follow-ups (commit d0a97fc, deployed 618fd707): portrait now WebP (ab-hero-1.webp)
  plus a 128px avatar for Contact and articles; home service pictures use 640px
  card copies; enquiries picture 1024px; /assets/* cached 7 days in _headers;
  /industries and /works gained a 4-question FAQ with FAQPage schema. Semrush
  "140 pages with one incoming link" are /contact?source= links (canonical
  /contact): every sitemap page has 2+ internal links and is within 3 clicks.
- 2026-12-05: (commit 7a124e8, deployed 66f7de63) service wording matches the four services: search labels and /service, /services descriptions drop Google Ads, ad creative and admin panels; share picture on service and industry pages no longer says AI (scripts/build-brand-assets.mjs writes only share-v4). Found via SEO Site Checkup LLM Visibility (20/100 on ChatGPT, Gemini, Claude; named only when asked about ReddyStack).
- 2026-12-06: (commit ee14012, deployed a826de17) design B "scrapbook" live on every public page (owner approved prototype): paper sheet (1440px) on a grid desk, Fraunces/Inter/Space Mono/Gochi Hand, taped cards, zigzag stickers, ink buttons; new header (brand symbol kept), footer and homepage (bill builder on /in, stacking work cards, who we build for, signed promises, notebook form with "what you need"); first visit WhatsApp popup after 4s (once, desktop). DESIGN.md and AGENTS.md updated. Git push failed: ssh host alias github-personal does not resolve on this machine (branch 21 commits ahead of origin); deploy does not depend on it.
- 2026-12-07: (commit 8ad0366, deployed 9df6ecbf) design B on every inner page through shared pieces in src/components/blocks/Scrap.tsx (tick lists, accent cards, taped cards, sticky-note steps, taped link-list cards); mobile menu in design B; smaller heroes so homepage buttons and /pricing cards show on a laptop's first screen; /services (same price cards as /pricing) now 308s to /service, which the Services menu opens; weekly report drawn as a receipt; SEO page lists SEO price first; smooth in-page scrolling when motion is allowed. All checks passed on the local Worker; live SEO check passed on 122 pages.
- 2026-12-07: (commit 8fcd596, deployed ebe10582) small phones: homepage wordmark stays on one line at 320px (40px there, desktop scale from 600px); price-card "Add this to my price" on one line, decorative "tick it" note hidden under 400px. Checked live at 320, 390 and 1440 (no sideways scroll); live SEO check passed on 122 pages. Tablet (768, 1024) and small-phone review found nothing else.
- 2026-12-07: (deployed 509f4278) blog covers: article card boxes and the post hero now match the 1200x630 cover shape, so the titles printed on the covers are no longer cropped at the sides. Desktop review (1280, 1440, 1920) of the live site found nothing else; live SEO check passed on 122 pages.
- 2026-12-07: (deployed f8e2b98b) reduced motion: the homepage promises strip wraps and centres instead of freezing cut off on one line, and the "keep scrolling, they stack" note hides (cards do not stack then). Live check of 14 pages with reduced motion: no running animations, no hidden content, smooth scroll off, business-type rows wrap; live SEO check passed on 122 pages.
- 2026-12-07: (deployed 41d4859a) one type scale: every font size is a token from globals.css @theme (micro 10, label 11, xs 12, sm 14, base 16, lg 18, xl 20, title 22, 2xl 24, 3xl 28, 4xl 36, 5xl 40, 6xl 60, responsive display/h2/h3/lead/body/small, three wordmark sizes); 202 pixel sizes in 47 files replaced; unused title-* and button-* styles removed; cn() taught the custom sizes (it had been dropping them as colours). Manrope and Geist Mono removed: four fonts site-wide, /admin on Inter + Space Mono. Before/after metrics diffed on 13 pages at 1440 and 390; live SEO check passed on 122 pages.
- 2026-12-13 (local only, design-aashuu-bento) Reviewed the Studio and Builders journeys, fixed project and pricing navigation, expanded lessons and challenges, updated community indexing, and deferred the homepage challenge until form approach or focus. See docs/RELEASE-2026-12-13.md for release checks and outstanding live configuration. No commit, push or deployment.
- 2026-12-13: Prepared Studio and Builders for the owner-authorized main push. Mobile performance remains open at 50 and 56. Removed machine-specific development origins. See docs/HANDOVER-2026-12-13.md for the release checklist. No production migrations or deployment authorized.
- 2026-12-13: Pushed Studio and Builders to GitHub main at e46359a and fast-forwarded local main to match. The Cloudflare Worker remained unchanged. Production migrations and rollout are pending. See docs/HANDOVER-2026-12-13.md for the launch sequence and the deploy:staging naming hazard.
- 2026-12-13: Released Studio and Builders to production (owner-authorized) from main ec5fdc6. D1 recovery point: Time Travel bookmark 000019a2-00000000-0000513f-36a500b7eb79e90ac51700c166564a83 plus an ignored export (.wrangler/d1-backup-2026-12-13-pre-0006.sql). Applied 0006, 0007 and 0008 to production D1 with no existing data changed. Deployed Worker 78ab5f8c and added the OPENAI_API_KEY Worker secret (moderation screening), which made 82e3822e the live version. The previous version b824da7f is the rollback target. OpenNext copies .env/.env.local into the Worker bundle (.open-next/cloudflare/next-env.mjs), so the release was built and deployed with .env.local held outside the tree and the public GA ID passed in the shell; next-env.mjs was empty and no key was found in the bundle. Before the deploy, lint, types, 47 tests, the contact harness, npm audit and the SEO (126 pages), UI and browser checks passed against the packaged bundle with local data. After the deploy, the live SEO and UI checks passed on www, along with 26 route checks: the six hubs each showing their own currency, /au /nz /ie returning 404, calculator, contact, every Builders view (noindex on wall and leaders), the apex redirect, and both admin paths behind Access. Screenshots of home, /in, /ae, /us, Builders and the wall were checked at 390 and 1440px, including reduced motion. The real Turnstile widget rendered on the home, contact and wall forms (nothing submitted). A clean browser saw no 404 chunks during client-side navigation. The owner Chrome check raised the visitor counter to 1 and set rs-notrack there. Still open: Google sign-in (secrets withheld until the www callback is registered, so guest posting only), mobile PageSpeed under 90 on Learn, Stack and Wall (the 50/56 figure first noted here came from local headless Chrome and was wrong), the owner's review of Build Notes, and a real enquiry delivery test.
- 2026-12-13: Builders tabs and mobile speed. Deployed on the owner's word as Worker version 0937823d from an uncommitted working tree on main 8db7e64 (rollback: 82e3822e); built and deployed with .env.local held outside the tree, next-env.mjs empty, no server key in the bundle. Before the change: PageSpeed Insights mobile, three runs per route on the live site (version 82e3822e): home, the six hubs, calculator and contact median 99–100 (worst single run 97); Builders Discover 93, Learn 80, Stack 81, Wall 79 (LCP 5.3–5.7 s). Observed on Learn, Stack and Wall: the largest element painted about 330 ms after first paint, it sat inside the page-wide streamed Suspense boundary, and Google Analytics had already started loading by then (in the Discover run where the largest paint came at first paint, it had not, and that run scored 100). Change: no view-wide fallback, so each view ships in the first HTML (the smaller boundaries inside Discover stay), plus an underline on a clicked tab while it loads. After the deploy, three separate PSI mobile runs per page (fetchTime 23:28, 23:33 and 23:38 UTC): Discover 100/100/100 (LCP 1.2–1.5 s), Learn 100/100/100 (LCP 1.1 s), Tools 100/100/100 (LCP 0.9 s), Wall 98/100/100 (LCP 0.9 s), home 100/98/100 as a control. The largest element now paints with the first frame on every Builders view; observed first paint was 230–350 ms in every run except the first one on Discover (798 ms, a cold start with a 258 ms server response; its other two runs had 3 and 42 ms). Local Lighthouse showed no difference before the deploy because local data has no latency. Checks before the deploy: lint, types, 47 tests, the contact harness, npm audit, and the SEO, UI and browser checks against the packaged bundle; after it, 26 live route checks and the SEO and UI checks on www passed, and the four Builders views were checked at 390px with no console errors. Tabs: Stack is now labelled Tools (URL ?view=stack unchanged) and holds only the tool directory and playground; step-by-step paths moved into Learn (#paths); each tab carries one sentence saying what it holds; Discover's picks name the tab they open.
- 2026-12-13 (local dev only) Studio now links to Builders by name. Moved the Wall invitation below the enquiry form, simplified the Builders footer, clarified Discover and routed global pricing to the country selector. Fixed mobile section focus after menu close. Isolated dev checks passed for 126 sitemap URLs, UI contracts, contact harness, 47 unit tests, lint and types. Reviewed 390px and 1440px with both motion preferences, including Studio to Builders and back. Retested mobile pricing on / and /us. No production build, real email, commit, push or deployment.
- 2026-12-13 (local dev only) Aligned the service directory, package links and public site summary. Replaced legacy positioning and generated distinct Studio and Builders social cards. Split six oversized files and compared all 38 moved records against the earlier build for content and order. Refreshed the task list and marked launch history. Final isolated OpenNext build generated 139 static pages. Verified empty next-env exports and matching source, public files, migrations and build inputs. Lint, TypeScript, 47 tests, contact harness, file sizes (264 files), npm audit (0 known vulnerabilities), UI checks, 126 sitemap routes and browser checks passed. Browser checks now wait for menu animations and quote selection, verify pricing focus, and exercise Builders lesson progress, search, playground, sketch undo and return to Studio. Reviewed Services, home and Discover at 390 and 1440 with both motion settings. Cache setup warned about the local queue binding. The packaged Worker exports DOQueueHandler, but admin cache invalidation was not exercised. No real enquiry, OAuth, production moderation, commit, push or deployment. Never deploy the scratch Worker.
- 2026-12-13 Owner authorized production deployment. Cloudflare Worker af6dbd51-2136-449e-868a-810227bb4d99 serves 100% of traffic on reddystack.com and www. Previous version 0937823d-7979-4f23-b9dd-1d50a14f6985. Deployed the uncommitted dev tree based on 8db7e64. No Git commit, push or merge. Local input hashes in ignored .wrangler/release-af6dbd51.json. The fresh production build matched the reviewed inputs and generated 139 static pages. Held .env.local outside the tree, supplied public analytics from the shell, verified empty next-env exports, scanned 1,867 bundle files and verified restoration by hash. Live SEO checks passed on 126 URLs, as did UI checks, six local currencies, apex redirect, both admin Access redirects and Studio to Builders round trips at 390 and 1440. No real lead, post, sign-in or admin write tested. No new performance scores measured.

- 2026-12-13 (local dev only) Verified production Worker af6dbd51 and GitHub main 64045da. Live SEO checks passed for 126 sitemap URLs. Scoped analytics to public pages, separated Builders tabs, limited manual event URLs and linked new quotes and enquiries in both directions. Added regression tests. Passed lint, contact checks, 49 tests, TypeScript, size, npm audit, isolated Worker build, SEO, UI contracts, browser tests and screenshot review at 390 and 1440 with normal and reduced motion. Real email delivery, signed-in flows, live moderation and GA4 automatic collection remain unverified. No production records changed and no new commit, push or deploy.

- 2026-12-13 Studio P0 on dev. Per owner approval submitted one labelled live contact and one calculator quote against the previous release. Confirmed both D1 entries, quote item, owner alert and receipt. Locally unified the contact reference and business number, retained budget, added a D1-first save with email fallback, guarded analytics and calculator confirmations, and added admin failure recovery. Verified 50 tests, contact and calculator failure cases, lint, TypeScript, audit, size, isolated build, 126 routes, 769 phone and WhatsApp links, UI, browser, local admin retry and screenshots at both widths and motion settings. No historical edits, changes to GA4 settings, commit, push or deploy.

- 2026-12-13 Studio P0 was subsequently committed and pushed to GitHub main as 07f9105 and deployed to Cloudflare b9aa79fd at 100% traffic. Live SEO, phone links, access redirects and browser navigation passed. No repeat production form submissions.
- 2026-12-13 Studio P1 (local dev only) Updated the India cost guide, preserved its URL and added package-specific quote links with source attribution. Linked from Pricing and updated the landing page cost article link. Passed lint, TypeScript, 50 unit tests, contact and quote simulations, size, audit, isolated OpenNext build, 126 sitemap pages, UI contracts and browser checks including both package selections. Reviewed 390 and 1440 layouts with both motion settings and a separate local preview using the public package descriptions. Search impact and qualified leads require post-release measurement. No P1 commit, push, deployment or external posts.

- 2026-12-13 P1 was subsequently committed as 3400b76, pushed to main and deployed to Cloudflare ce3f320a. Verified live routes, price metadata and contact selections.
- 2026-12-13 Opening motion preview on dev only. Studio and Builders Discover share a short inline wordmark reveal and persistent section choices. Tested 390 and 1440 widths, normal and reduced motion, first and repeat visits, switching, scrolling, pause, focus and no JavaScript. Local browser suite, lint, TypeScript, size checks and 50 tests passed. Final startup script adjustment rechecked with direct and client navigation. No opening commit, push or deployment.
- 2026-12-13 Local opening revised to expand from a small capsule into the two links over three seconds. Pointer movement no longer ends it. Reviewed frames on both entry pages at 390 and 1440 widths.
- 2026-12-13 Opening released to GitHub main at 32b844c and Cloudflare f45206f7 (100%). Verified both live entries at 390 and 1440, repeat visits, reduced motion, UI contracts and 126 sitemap pages.
- 2026-12-13 SEO follow-up is local only. Removed the shared fallback sitemap date, added supported homepage and pricing dates, and kept image descriptions on X cards. The route checker validates robots and image descriptions and reads hreflang in the first pass. All 126 URLs passed on an isolated Worker with local fixtures. Used one static generation worker in the test copy to avoid SQLite contention. Social platform rendering and ranking changes remain unverified.
- 2026-12-13 Phase 1 technical SEO, local only (checker and tests, no page changes). The route checker now walks server-rendered links from the homepage (126/126 sitemap pages reachable, at most 2 clicks), reads Googlebot directives from meta tags and X-Robots-Tag, applies robots.txt groups, requires one matching head canonical, flags duplicate hreflang codes, follows legacy redirects and checks query canonicals. Pure rules in src/lib/seoChecks.ts with fixtures. Seven faults injected through a local proxy were all caught; the old checker passed all seven. A duplicate hreflang code is now named directly. Found, not fixed: 8 older ?service= slugs (74 page links) pre-select nothing on /contact (product decision), and http://reddystack.com takes two edge hops to www. No commit, push or deployment.
- 2026-12-14 Phase 1A review fixes, local only. SEO checker: one shared HTML tokenizer (comments, raw text and template content are inert) for links, robots and googlebot meta anywhere in the page, canonicals and hreflang; robots.txt groups match Google's product token (Googlebot/1.2 and Googlebot* are Googlebot); legacy link, noindex and canonical regexes now use the shared parsing. Site fix: the phone menu's in-page Pricing jump raced a native smooth scroll with a second scroll and settled anywhere from 116 to 162px (Codex saw -201px); it now scrolls once after the menu closes and settles at 188px in both motion settings, with focus, hash and one history entry. Browser check measures the settled jump 16 times per run. Full gate passed on a fresh isolated Worker; browser check passed three times. No commit, push or deployment.
- 2026-12-14 Studio consolidated sprint, local only. Mobile FAQ jump: the deferred #who section (estimated 1728px, real ~1301px) made the first menu tap land up to 271px above the FAQ; the menu now renders deferred sections before the target before its one scroll. Builders lesson check runs at 360 and 390 again. Contact links keep intent: seo-websites and seo-local-seo select Business website and SEO; six custom requests (Google Ads, ad creatives, UGC video, applications, MVP, automation) are an allowlist with server labels, removable, never priced. Keyword map docs/STUDIO-KEYWORD-ADOPTION.md (169 A/B records: 90 mapped, 79 held). Each hub answers one buyer question with its own prices (US Meta fee vs ad spend, Canada first month of SEO, UK five-page trade website, Singapore local SEO beyond free tools, UAE remote delivery, India monthly SEO). Service pages, India landing page and local SEO cost guides read D1 prices. Review: docs/CLAUDE-STUDIO-CONSOLIDATED-REVIEW.md. No commit, push or deployment.
- 2026-12-14 (later): the hero FAQ button had the same short landing as the menu, so the reveal fix now applies to every in-page link (src/lib/revealAbove.ts). The India calculator now preselects a single chosen package on the form. A six-hub matrix (30 paths, mocked send) passes. The full gate passed once on the final isolated build (gate2.log). Nothing committed, pushed or deployed.

- 2026-12-14: Studio release candidate verified. Repeated service parameters preserve multiple calculator choices. Contact enquiries use the offer market while retaining first-touch acquisition. Neutral wording in the disclosure guide. Local checks passed including 74 tests, 126 SEO URLs, 172 service anchors, 16 Pricing and 19 FAQ cases, Builders and reduced motion. Mocked Canada and UK sessions verified mobile and desktop selections, budgets and analytics across market changes. The production build passed its empty environment check. No live enquiry was submitted.
- 2026-12-14 Phase 2A indexing recovery, local only (baseline 86800f3). Related guides now take the next two in their category instead of always the first two, so the 25 guides that had only two contextual inbound links now have at least four (a discovery and navigation improvement; it is not shown to cause Google's exclusions, as only 4 of those 25 guides are among the 33 Search Console exclusions). Hub and /pricing sitemap dates corrected (per-hub updatedAt in MarketConfig, tested). The under-Rs. 10,000 page now names the real one-page landing page offer from D1; the affordable and startup pages have distinct purposes and D1 prices. 90 mapped keywords audited against rendered pages (method corrected in 2A.1). Full gate passed once on the final isolated build. Review: docs/CLAUDE-STUDIO-INDEXING-REVIEW.md. No commit, push, deploy or Search Console action.
- 2026-12-14 Phase 2A.1 corrections after Codex review, local only. The under-Rs. 10,000 page now shows the one-page offer only while the D1 landing price is active, in rupees and below 10,000; otherwise it becomes budget guidance on the same URL (tested at equal, above, inactive, missing and unavailable prices). Five new country FAQs rewritten as plain factual answers (Singapore comparison removed). /service/seo-websites now separates the one-time build from monthly SEO. Keyword evidence reworked with modifiers kept: 6 of 90 exact, 57 with every term, 87 with a matching offer. 33 Search Console exclusions mapped; cause not established. Full gate passed once. Review section 19 of docs/CLAUDE-STUDIO-INDEXING-REVIEW.md. No commit, push, deploy or Search Console action.
- 2026-12-14 Phase 2A.2 local follow-up. Hyderabad and contractors now offer both SEO and website enquiries. Merged Singapore FAQ and guarded budget guidance for invalid or unavailable offers. The corrected keyword audit verified 90 of 90 service and source links and five whole phrases across 11 pages. Isolated gate passed with 88 tests, 126 SEO pages and full browser checks. See [section 20](docs/CLAUDE-STUDIO-INDEXING-REVIEW.md#20-phase-2a2-local-corrections-and-independent-review). Research remains separate from implemented copy. No commit, push, deployment or Search Console changes.
- 2026-12-14 Phase 3A six-market buyer copy, local only (baseline 0490b61). Each hub focus card answers its brief question with its own prices: India monthly SEO versus the basic SEO in every build, UAE which to buy first with separate local SEO and website quote buttons, US what to send for a Facebook ads quote, UK handover, one page or five and renewals with a separate landing page button, Canada who the plan fits and enquiries versus call-button taps, Singapore extra outlets quoted separately. The India cost guide gained a first-year cost table from D1 prices and "website design packages" wording; its title, meta, H1 and calculator links are unchanged. Metadata, canonicals and hreflang match the previous build on all seven routes. Keyword baseline unchanged (90 records, 11 pages, 90 service/source links, 5 exact). Full gate passed once on a fresh isolated Worker (89 tests, 126 SEO pages, 176 service anchors, browser suite). Adoption: docs/STUDIO-PHASE-3A-ADOPTION.md. Review: docs/CLAUDE-PHASE-3A-REVIEW.md. No commit, push, deployment or Search Console action.
- 2026-12-14 Phase 3A.1 corrections after Codex review, local only. UK "Renewals and extras" and the /in comparison now name both optional monthly plans (SEO and Meta ads management) and ad spend paid to Meta. Canada no longer promises reports "never overstate" enquiries: taps are not confirmed calls, forms are counted on their own, calls and messages are checked with the owner. The India first-year table keeps only rows with a usable D1 price and hides itself without the database (new pricedRows, tested for missing, inactive, zero, negative and NaN prices). "Facebook ads management" (/us), "local SEO services" (/ca), "small business website design" (/uk) and "Local SEO in Singapore" (/sg) added once each in body copy. Titles, meta descriptions and H1s are unchanged. The 455-record shortlist is reproduced by docs/research/phase-3/claude/scripts/phase3a-filter.mjs. The rendered /ae and /uk buttons were clicked and mocked submissions checked at 390px and 1440px. The gate passed once on the corrected candidate (92 tests, 126 SEO pages, 176 anchors, keyword baseline 90/11/5/90). See [section 21](docs/CLAUDE-PHASE-3A-REVIEW.md#21-phase-3a1-corrections). No commit, push or deployment.
- 2026-12-15 Studio launch candidate (Phase 3A + 3A.1 + 3B), local only (baseline 0490b61; nothing committed, pushed or deployed).
  - Contact form: "Show budgets for" market select (six markets). The intended market (last hub viewed, or an explicit pick) is kept apart from first-touch attribution. `/ → /us → /service/meta-ads → contact` now opens on USD.
  - Meta ads scope follows decision C. "Written Scope & Pricing" replaces "Zero Retainer Lock-in".
  - Timelines come from D1 `delivery_time` through `{delivery:}`; a sentence with an empty value is hidden. Rupee prices left in the default FAQ and the /in description now use `{price:}` tokens.
  - Copy: SEO role split, landing page fit, /pricing "Before you compare", calculator retitled, hub FAQs.
  - Keywords: 39 / 48 frozen phrases on their owner pages (2 before). Nine hub phrases were left out after a read-aloud review: not forced.
  - Checks: 95 / 95 unit tests; lint, check-contact, typecheck, size, audit and diff-check pass. Isolated build (local D1, empty next-env) passes SEO (126 pages, 176 anchors), UI, keyword and browser checks (1,077 s, Builders and reduced motion included); 66 screenshots at 360, 390 and 1440 with no overflow.
  - Review packet: docs/CLAUDE-FINAL-LAUNCH-REVIEW.md. Release steps: docs/STUDIO-PRODUCTION-LAUNCH-CHECKLIST.md.
- 2026-12-15 Codex final review corrections (local only; nothing committed, pushed or deployed).
  - Market: one rule (`resolveMarket`) for the contact form, the homepage form (payload and lead event) and the phone bar: explicit pick, then the country offer, then the last market shown, then the landing page; never India by default. The phone bar shows no contact link on /contact.
  - Motion: cards that are or hold links or buttons fade in instead of scaling from 0.6, so quote and detail links stay still (before: 113-154 px of movement and early clicks failed; after: 0 px, and early clicks navigate). The opening animation is unchanged.
  - SEO card: monthly timelines read "Typical timeline: … An estimate, not a promise of results." Production D1 is untouched.
  - Gate: 97 / 97 tests; root checks pass; isolated build (local D1, empty next-env); SEO 126 pages and 176 anchors; UI and keywords pass; 39 / 48; browser 1,272 s; 66 screenshots with 0 overflow. Packet: §39 of docs/CLAUDE-FINAL-LAUNCH-REVIEW.md.
- 2026-12-15 Released on the owner's word: commit cd1c619 pushed to GitHub main (fast-forward from 0490b61) and deployed to reddystack.com and www. Worker version 2bcc9f22-0d2a-487b-8f8f-3ad45ae940dd (rollback: aeed6b1f-cda4-4808-918f-858bb28f99b4). Built with .env.local held outside the tree and the GA ID set in the shell; next-env.mjs empty; no D1 migration.
  - Live checks: SEO routes pass (126 pages, 176 anchors, apex and www redirects); UI contracts and keyword records (90) pass; 39 / 48 phrases. The SEO and Meta ads cards read "Typical timeline: … An estimate, not a promise of results."
  - Live interaction harness (submissions mocked, /api/contact aborted, GA blocked): hub links move 0 px during entry and early clicks navigate on /us, /ae and /uk; a UK pick reaches the homepage form payload and lead event; no quote link in the phone bar on /contact; a fresh ?source=/ae opens on AED. No live enquiry was sent.
- 2026-12-15 Studio Phase 4 local candidate (not committed, pushed or deployed). Six parallel agents, each owning separate files. Live Search Console, GA4, Semrush and PSI were BLOCKED (Chrome account without property access, NoxTools signed out, PSI quota), so the baseline is saved evidence only.
  - Implemented: cost-guide comparison and role split, calculator preselection across the pricing cluster and guides, hub payment/time-zone/proof FAQs and price-led descriptions, trust sections on /about and project pages, unified founder entity with Instagram-only sameAs, hub WebPage schema, /in og:locale and escaping, /service and /us titles, `enquiry_form_start` and `cta_click` with a PII filter on every GA4 event, guarded Builders gtag.
  - Gate run 2 on the isolated build (port 8797, local D1, empty next-env): 118 / 118 tests; lint, typecheck, size, audit, contact pass; SEO 126 pages and 175 anchors; UI and keywords pass; frozen 39 / 48; browser 1,420 s; screenshots with 0 overflow; total 2,652 s. Packet: docs/CLAUDE-PHASE-4-FINAL-REVIEW.md.
- 2026-12-15 Phase 4 final review for main. Corrected the guide's pricing claim, missing-price handling, analytics parameter filtering, first-focus timing and CTA market. Refreshed Search Console and GA4 read-only. See docs/STUDIO-PHASE-4-GROWTH-BASELINE.md. NoxTools requires sign-in.
  - Isolated local D1 and empty bundled environment on port 8798. Retried a Windows spawn failure with three workers. Build passed. Lint passed with a warning subsequently fixed and rechecked on the affected file. Contact checks, 120 unit tests, typecheck, size and audit passed (zero known vulnerabilities).
  - 126 SEO routes, 175 package links, UI contracts and 90 keyword mappings passed. Frozen coverage stayed at 39/48. Full browser regression passed including market journeys, early clicks, 16 Pricing jumps, 19 FAQ loads, Builders and reduced motion. No reported overflow in 204 checks across 17 views, six widths and two motion preferences.
  - No production deployment, account changes, indexing requests or real submissions. Measure the India guide from deployment, with 228 impressions and zero clicks over the earlier 28 days.
- 2026-12-23 Released Phase 4 on the owner's word: commit d2aacf3 (already on GitHub main) deployed to reddystack.com and www. Worker version f38c0a9e-8d98-4500-9e34-0c26b27f5679 (rollback: d87b6ca3-46d9-43d4-933b-5c2188e4473b). Built in a clean checkout without .env.local, GA ID set in the shell, next-env.mjs empty, no D1 migration.
  - Before: lint, contact, 120 / 120 tests, typecheck and size pass; npm audit shows 1 moderate advisory (semver, via is-bun-module). The full browser gate was reused from 15 Dec, not rerun. Live: SEO routes (126 pages, 175 anchors), UI contracts and keyword records (90) pass; /us has the new title and FAQs with no overflow at 390. No live enquiry was sent.
- 2026-12-23 Released the new prices only, on the owner's word: commit 390ecda (GitHub main) deployed to reddystack.com and www. Worker version 7a211e03-742c-4a5f-bc14-ee888d14bb55 (rollback: f38c0a9e-8d98-4500-9e34-0c26b27f5679). Production D1 services: seo 9999 to 12999 (sort_order 6 to 0), landing-page-basic 5999 to 7999, website 19999 to 24999, meta-ads unchanged at 14999. A price rollback needs both the Worker version and these D1 values. The hero polish is not in this release.

- 2026-12-23 Local preview only. Added US home services SEO, Dubai local SEO
  and Abu Dhabi website design pages under the existing market routes.
  Country pricing, service and process links stay in the appropriate market.
  Quote links carry the source path and selected service. No price changes.
- 2026-12-23 Local preview only. Added dedicated US contractor and plumber
  SEO pages and a Dubai website cost comparison. The Dubai page offers
  both website and landing page quote links. Verified six service routes,
  their sitemap entries and the selected services and currencies locally.
  The contractor URL initially returned 404 during dev recompilation and
  passed on repeat. No changes to prices or production.
