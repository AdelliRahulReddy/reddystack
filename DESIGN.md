# ReddyStack — DESIGN

## Principles (decided — these do not change with a redesign)
- Simple plain English. A business owner with no marketing knowledge must
  understand every page in one read. No jargon without a plain explanation.
- Price first. Prices are visible, not "call for quote". One-time vs monthly
  is always labelled. Ad spend is always shown as separate ("paid to Meta").
- Honest proof. Client work and portfolio work are visually separated and
  labelled. Testimonials section stays hidden until real ones exist.
- Mobile-first. Most visitors arrive on phones, from ads. Thumb-reachable
  buttons, WhatsApp button always visible, forms short (name, business,
  phone, what you need, message).

## Design direction (decided: light, owner's word 2026-12-04; replaces the 2026-12-03 dark look)
- Brand palette, the same on the website and Instagram: Cream `#F6F1E8`,
  Soft Lavender `#ECE6FF`, Charcoal `#1F1D24`, Brand Purple `#7B4DF0`,
  Lime `#C8F56A`.
- One light system on every public page (reference: a courier site shot the
  owner picked; we borrow the feel, never its content): warm off-white page
  `#FBF9F5`, white cards `#FFFFFF`, lavender panels `#F1ECFF`, near black text
  `#16141A`, muted text `#57525F`, hairlines `#E7E1D8`. Purple `#7B4DF0` fills
  buttons (white text); accent text and links use `#6C3FE6` (passes 4.5:1 on
  white and the page). Lime is a highlight only (pills and checks on purple and charcoal panels),
  always with charcoal on it; never a fill on the light page (1.1:1). The
  floating WhatsApp button is WhatsApp green `#25D366` with a near black icon.
  Every background is flat: no gradients or glows.
  Cards are lifted by a faint charcoal ring plus one soft drop shadow
  (`.card-soft` = `shadow-card`); floating things use `shadow-float`. The footer and the
  lead offer panel (only while a bundle is switched on) stay charcoal; the closing enquiry panel stays purple.
- Headlines are bold black (800) with the last word in purple on the homepage
  hero only. Generated 3D pictures (soft clay style, purple and white, warm
  off-white ground) carry the look: the homepage hero, each service card, the
  "every enquiry" panel, and the page heroes of /services, /process and the
  country hubs (`PageHero` `scene`). Pictures sit in `public/assets/img/home/`
  as WebP and use `img-fade` so their edges melt into the page. A sample
  message card on the hero picture carries a visible "Example" label.
- Type: Manrope only (400 to 800; 800 for heading 1 and 2 only). Fixed named
  styles in `src/styles/globals.css`: `heading-1..6`, `title-1..5`,
  `body-1..6`, `button-lg/md/sm/xsm`, `caption-1..5`. Heading 1 is 36/48/60px
  and heading 2 is 30/36/48px at 0/768/1024px; the rest are fixed steps.
  Headings are sentence case with no full stop, capped at 680px, wrapped with
  `text-balance` and never leave one word alone on a line. Nothing below 12px.
- Spacing uses Tailwind steps only (0.5, 1, 2, 3, 4, 6, 8, 10, 12, 16, 20,
  24); sections are 64px, 96px from 1024px. Radii are Tailwind steps (sm 4,
  md 6, lg 8, xl 12, 2xl 16, 3xl 24); cards and panels use 24px.
- Shared pieces: `.card-soft` (white card with a soft shadow, radius 24), `.pill-label`
  (small pill over a section title; `SectionHead` `eyebrow`, `center`),
  `.icon-tile` (48px raised square, purple icon). Icons are Phosphor regular
  paths copied inline in `LineIcon` (no icon package).
- Coloured panels are rounded (24px) inside the page width: the purple offer
  panel (Pricing) with a white price card (`.band-light`), the dark plan panel on the homepage (`.band-dark`), and the purple
  closing enquiry step. Bands re-point the same tokens, so components need no
  band colours.
- Navigation floats: a rounded bar centred at the top on desktop, full width
  below 1100px; the mobile menu fills the screen and its links slide in one
  after another. Every button is at least 44px tall.
- Homepage order (owner's word 2026-12-03, landing-page-design A2): hero,
  the four services we run (website, SEO, Meta ads, automation; each card
  shows its lowest real price from the services table, automation says
  "Free with every website"), the "every enquiry lands on your phone" panel, how it works in three steps, proof
  (client results once the owner sends numbers, the founder, the work), FAQ
  (the dark lead offer panel returns only if a bundle is switched on in Admin),
  and the purple closing panel with the same action as the top. One action
  everywhere: send an enquiry. Page buttons say "Get my free plan"; the
  header says "Enquire" and the phone bar "Free plan" where space is short
  (on the UAE, US, UK, Canada and Singapore pages the phone bar says "Get a quote" and opens the
  contact form, since the calculator is in rupees).
  WhatsApp is the quiet second choice.
- Global homepage and India page (2026-12-03, batch 4): one view, two
  variants. `/` is for every country: the service cards say "Fixed quote
  before we start" (no rupee or single-country price), a "Where we work" row links the published country hubs (India,
  the UAE, the US, the UK, Canada, Singapore) and "Request a quote", and the FAQ is the
  short global list in `plainOffer.globalFaqs`. `/in` is the India page as
  the homepage was: rupee prices and the India FAQ, with the
  H1 "Websites and ads that bring Indian businesses enquiries". Each records
  its own path on enquiries. Footer Countries: Global, then the published
  hubs.
- Country hubs /ae, /us, /uk, /ca, /sg (`CountryHubPage`, copy and prices in
  `src/content/countryHubs.ts`; prices since 2026-12-04): page hero with visible
  breadcrumbs, "Simple prices in <currency>" with the four package cards
  (landing page, business website, SEO a month, Meta ads a month; price,
  what is included, a "Start ..." link that opens the contact form with that
  service), a "Free with every website" panel and a "Need something else?"
  custom quote panel, three local notes, three steps, labelled proof ("none
  of it is from ... yet"), FAQ and a quote step. No local office or client
  claims. Prices are written exactly as approved, never converted at runtime.
- Homepage hero (owner's word 2026-12-04, replaces the centred text hero):
  headline left, server-rendered, nothing fades in. H1 `#home-title`
  ("Websites and ads that bring you enquiries", last word purple), one
  sentence, one button, "See our work", and three plain facts
  (`aria-label="How we work"`: live in 7 days, fixed price, you own it; no
  counters). The generated shop scene sits on the right with the labelled
  example enquiry card over it. The large scrolling tagline was removed; its
  place is the lavender "Every enquiry lands on your phone" panel.
- Plain words first: headlines say what the owner gets; offer names appear
  only as small labels. No hyphens or dashes in visible copy ("one time",
  "7 day"). Long article copy on the SEO pages was kept as it was.
- Motion explains, never decorates. Section blocks rise 32px and fade in
  once as they scroll in, but only after JavaScript marks the page ready
  (`.reveal-on`), so content shows without JavaScript; blocks already on
  screen are never hidden; hero and page headings never animate. Easing
  `cubic-bezier(0.22, 1, 0.36, 1)`, 300ms for UI, 700ms for reveals.
  Reduced motion shows everything still.
- Every mock or sample carries a visible "Example" label.
- Work cards (2026-12-04): a real picture from Admin → Works when there is
  one; without it the card is text first (an icon tile for site or ads, the
  client or own-project pill, title, client, what was built, "Visit <host>"),
  never an empty frame or placeholder image.
- Service cards sit their 3D picture on a lavender tile; cards lift with a
  ring at 8% plus a 16px/36px soft drop shadow (`shadow-card`).
- Changes to this direction still go through the design skills in
  `.agents/skills/` (frontend-design, design-taste-frontend, ui-ux-pro-max,
  impeccable, ui-styling, design-system, hallmark, better-interface,
  emil-design-eng, web-design-guidelines, landing-page-design) and the
  owner's word.
- Guardrails that hold in any redesign: numbers in Indian format (₹14,999).
  Dates in IST. No fake counters ("500+ happy clients" is banned — it would
  be a lie). No graphic eating the headline (the old site's exact fault).
  Body text and buttons pass 4.5:1 contrast. Brand Purple `#7B4DF0` is a
  fill, not small text; accent text uses `#6C3FE6`. Lime and lavender are never text.

## Pages (content order — the look of each section follows the skills)
- Home: hero (site_content hero row) → Sprint box → services preview →
  works preview → guarantee → FAQ preview → enquiry form.
- Services: one card per active service — price, includes, excludes,
  delivery time, billing badge.
- Calculator: left = tick services + options; right = live totals
  (one-time / monthly / ad spend estimate) + quote reference + WhatsApp send.
- Works: "Client work" group, then "Portfolio" group. Each card: title,
  what was built, link where public.
- Process: 4 steps — pick → 50% advance → we build → report. Async rule
  stated: written updates, no daily calls needed.
- FAQ: from faqs table. Contact: form + WhatsApp + email + response promise.
