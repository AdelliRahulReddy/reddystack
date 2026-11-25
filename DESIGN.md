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

## Design direction (decided: light, owner's word 2026-10-25; brand palette 2026-11-15)
- Brand palette, the same on the website and Instagram: Cream `#F6F1E8`,
  Soft Lavender `#ECE6FF`, Charcoal `#1F1D24`, Brand Purple `#7B4DF0`,
  Lime `#C8F56A`.
- One light system on every public page, country pages included, built to
  the landing-page-design skill (owner's word 2026-11-17, replacing the
  bright agency look): cream background, charcoal text, white or lavender
  sections in turn, one purple fill on buttons (white text on it), and a
  darker purple `#6C3FE6` for any accent text or link. Lime is a highlight
  only (label pills, check marks), always with charcoal text on it or used
  on charcoal/purple. Every background is flat: no gradients, glows or
  decorative shapes. The one gradient is the hero H1 text (charcoal to
  `#666`, `text-hero-gradient`).
- Type: Manrope only (400 to 700, never heavier than bold). Fixed named
  styles in `src/styles/globals.css`: `heading-1..6`, `title-1..5`,
  `body-1..6`, `button-lg/md/sm/xsm`, `caption-1..5`. Heading 1 is 36/48/60px
  and heading 2 is 30/36/48px at 0/768/1024px; the rest are fixed steps.
  Headings are sentence case with no full stop, capped at 680px, wrapped with
  `text-balance` and never leave one word alone on a line. Nothing below 12px.
- Spacing uses Tailwind steps only (0.5, 1, 2, 3, 4, 6, 8, 10, 12, 16, 20,
  24); sections are 64px, 96px from 1024px. Radii are Tailwind steps (sm 4,
  md 6, lg 8, xl 12, 2xl 16, 3xl 24); cards and panels use 24px.
- Shared pieces: `.card-soft` (flat white card, radius 24), `.pill-label`
  (small lavender pill over a section title; `SectionHead` `eyebrow`,
  `center`), `.icon-tile` (48px lavender square, purple icon). Icons are
  Phosphor regular paths copied inline in `LineIcon` (no icon package).
- Coloured panels are rounded (24px) inside the page width: the purple offer
  panel with a white price card (`.band-light` restores the light palette
  inside a band), the charcoal risk panel (`.band-dark`), and the purple
  closing enquiry step. Charcoal `#1F1D24` is kept as the dark band colour
  (a brand colour, outside the skill's own dark list). Bands re-point the
  same tokens, so components need no band colours.
- Navigation floats: a rounded bar centred at the top on desktop, full width
  below 1100px; the mobile menu fills the screen and its links slide in one
  after another. Every button is at least 44px tall.
- Homepage order (landing-page-design A2): hero, five benefits (one per
  owner worry: wasted ad money, unclear cost, a new agency, no time, and
  getting found), a large tagline whose words light up on scroll, how it
  works in three steps, proof (client results once the owner sends numbers,
  the founder, the work), price, risk reversal, FAQ, and a closing panel
  with the same action as the top. One action everywhere: send an
  enquiry. Page buttons say "Get my free plan"; the header says "Enquire"
  and the phone bar "Free plan" where space is short. WhatsApp is the quiet
  second choice.
- Homepage hero (owner's word 2026-11-18, the "growth canvas", replacing the
  dusk illustration and a phone scroll story): a dark charcoal panel under the
  floating nav. Left: a label ("Websites, ads and SEO for Indian
  businesses"), the outcome headline in the dark B5 gradient (white to
  `#9B9B9B`), one lime action and three checks, all server-rendered and never
  animated. Right: a tilted 3D canvas (`HeroCanvas`) of four labelled example
  cards for a made-up dental clinic: Website (a browser that assembles),
  Ads (a sponsored post), SEO (a generic search with the business as top
  result, no real search brand) and Enquiries (a dark inbox, each enquiry
  with its source). Lime lines, measured from the cards, draw from each card
  into the inbox and then flow. Four beats: we build your website, we run
  your ads, we rank you on Google, enquiries reach you; a numbered step list
  under the canvas follows them and jumps on click. Desktop pins the hero and
  scrubs with scroll (GSAP ScrollTrigger, loaded on demand); phones loop
  while on screen; reduced motion or no JavaScript shows the final canvas,
  still. Gradients appear only as lighting (card shadows, the glow under the
  canvas); backgrounds stay flat.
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
  fill, not small text (4.48:1 on cream); lime and lavender are never text.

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
