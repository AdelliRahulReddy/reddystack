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

## Design direction (decided: dark, owner's word 2026-12-03; replaces the 2026-10-25 light look)
- Brand palette, the same on the website and Instagram: Cream `#F6F1E8`,
  Soft Lavender `#ECE6FF`, Charcoal `#1F1D24`, Brand Purple `#7B4DF0`,
  Lime `#C8F56A`.
- One dark system on every public page, country pages included, built to
  the landing-page-design skill: near black page `#131217`, cards `#1C1A22`,
  raised surfaces `#26232E`, cream text `#F6F1E8`, muted text `#B4AEC0`,
  one purple fill on buttons (white text, 5:1), and a light purple `#B49BFF`
  for accent text and links. Lime is a highlight only (label pills, check
  marks, the floating WhatsApp button), always with charcoal text on it.
  Every background is flat: no gradients, glows or decorative shapes. The
  one gradient is the hero H1 text (white to `#9B9B9B`, `text-hero-gradient`).
  Cards are lifted by a faint white ring plus a black shadow.
- Type: Manrope only (400 to 700, never heavier than bold). Fixed named
  styles in `src/styles/globals.css`: `heading-1..6`, `title-1..5`,
  `body-1..6`, `button-lg/md/sm/xsm`, `caption-1..5`. Heading 1 is 36/48/60px
  and heading 2 is 30/36/48px at 0/768/1024px; the rest are fixed steps.
  Headings are sentence case with no full stop, capped at 680px, wrapped with
  `text-balance` and never leave one word alone on a line. Nothing below 12px.
- Spacing uses Tailwind steps only (0.5, 1, 2, 3, 4, 6, 8, 10, 12, 16, 20,
  24); sections are 64px, 96px from 1024px. Radii are Tailwind steps (sm 4,
  md 6, lg 8, xl 12, 2xl 16, 3xl 24); cards and panels use 24px.
- Shared pieces: `.card-soft` (flat dark card, radius 24), `.pill-label`
  (small pill over a section title; `SectionHead` `eyebrow`, `center`),
  `.icon-tile` (48px raised square, purple icon). Icons are Phosphor regular
  paths copied inline in `LineIcon` (no icon package).
- Coloured panels are rounded (24px) inside the page width: the purple offer
  panel (Pricing) with a raised price card (`.band-light`, now a lighter dark
  card), the dark plan panel on the homepage (`.band-dark`), and the purple
  closing enquiry step. Bands re-point the same tokens, so components need no
  band colours.
- Navigation floats: a rounded bar centred at the top on desktop, full width
  below 1100px; the mobile menu fills the screen and its links slide in one
  after another. Every button is at least 44px tall.
- Homepage order (owner's word 2026-12-03, landing-page-design A2): hero,
  the four services we run (website, SEO, Meta ads, automation; each card
  shows its lowest real price from the services table, automation says
  "Included in the 7 day plan"), a large tagline whose words light up on
  scroll, how it works in three steps (one slightly lighter band), proof
  (client results once the owner sends numbers, the founder, the work), the
  7 day plan in the dark panel with "Your risk is covered" inside it, FAQ,
  and the purple closing panel with the same action as the top. One action
  everywhere: send an enquiry. Page buttons say "Get my free plan"; the
  header says "Enquire" and the phone bar "Free plan" where space is short
  (on UAE, UK, Singapore pages the phone bar says "Get a quote" and opens the
  contact form, since the calculator is in rupees).
  WhatsApp is the quiet second choice.
- Global homepage and India page (2026-12-03, batch 4): one view, two
  variants. `/` is for every country: the service cards say "Fixed quote
  before we start" (no rupee or single-country price), the 7 day plan panel
  is left out, a "Where we work" row links the published country hubs (India,
  the UAE, the UK, Singapore) and "Request a quote", and the FAQ is the
  short global list in `plainOffer.globalFaqs`. `/in` is the India page as
  the homepage was: rupee prices, the 7 day plan and the India FAQ, with the
  H1 "Websites and ads that bring Indian businesses enquiries". Each records
  its own path on enquiries. Footer Countries: Global, then the published
  hubs.
- Country hubs /ae, /uk, /sg (2026-12-03, `CountryHubPage`, copy in
  `src/content/countryHubs.ts`): page hero with visible breadcrumbs, the
  three services with what each includes, three local notes, three steps,
  labelled proof ("none of it is from ... yet"), FAQ and a quote step. One
  action: "Request a quote" (WhatsApp second). No prices, no local office or
  client claims.
- Homepage hero (owner's word 2026-12-03: "too much info", no busy picture;
  replaces the 3D story and the example cards): centred, server-rendered,
  nothing fades in. One short H1 (`#home-title`, "Websites and ads that
  bring you enquiries", hero text gradient), one sentence, one button, and
  the four services named in a quiet row of icons (`aria-label="What we
  run"`). No three.js, canvas or picture.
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
- Changes to this direction still go through the design skills in
  `.agents/skills/` (frontend-design, design-taste-frontend, ui-ux-pro-max,
  impeccable, ui-styling, design-system, hallmark, better-interface,
  emil-design-eng, web-design-guidelines, landing-page-design) and the
  owner's word.
- Guardrails that hold in any redesign: numbers in Indian format (₹14,999).
  Dates in IST. No fake counters ("500+ happy clients" is banned — it would
  be a lie). No graphic eating the headline (the old site's exact fault).
  Body text and buttons pass 4.5:1 contrast. Brand Purple `#7B4DF0` is a
  fill, not small text; accent text uses `#B49BFF`. Lime and lavender are never text.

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
