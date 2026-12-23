# ReddyStack — DESIGN

## Dark bento design in the current source (2026-12-13)

The global homepage and Builders Discover share a three-second inline opening.
A small capsule expands around the wordmark, then opens into two section
links. Reserve the same space throughout. The page stays
usable and the opening runs once per section per tab. Skip it for reduced
motion and leave static links when scripts or storage are unavailable.
Home hero (owner's word 2026-12-23): the bento layout stays as it is. The H1
(`hero-heading`) is the largest text in the profile card and the name supports
it. One light from above on every card, solid hairline edges, no dashed pills,
one solid white button. Do not replace the layout with a single large headline.
The first small tile is My SEO: local SEO with its price for that market
(See prices on the global home). The work tile previews the ReelsXpress homepage. Use Get a quote for contact links. On desktop the hero fills the first screen
exactly: the shortcut row ends just above the fold and Services starts below.

In local development only, add `?intro=replay` to either entry URL to preview it.

The site uses a near-black canvas, raised graphite cards, white actions,
Inter headings and body, Space Mono labels, Gochi Hand feature titles and an
italic Fraunces signature. Keep the portrait, pricing and main heading visible
on first paint. The India hub shows INR prices from D1. The global home links
to country pricing. The five international hubs share the India bento layout,
using approved local prices from countryHubs.ts and local enquiry links. Only use real project imagery. The ReelsXpress desktop
and phone previews show the public homepage captured on 2026-12-23.

Use the shared rules in src/styles/globals.css and src/styles/studio.css.
Header controls allow visitors to pause motion. Reduced motion, a coarse
pointer or an inactive tab should skip unnecessary effects. Offer tap and
keyboard alternatives for every gesture. Keep admin styling independent.
ReddyStack Builders lives at /community and uses a single Studio navigation link, four views (Discover: this week's news plus one lesson and one tool; Learn: lessons, paths, challenges and notes; Tools: the tool directory and playground, URL ?view=stack; Wall), each with a one-line purpose under the tabs,
a monochrome design and a coloured sketch pad. Keep sales overlays out of it.
Studio menus call the community Builders. Keep the invitation to share work
after the enquiry form. On the global home, pricing opens the country selector.
Builders uses a compact footer with a Visit Studio link and no sales buttons.
The scrapbook details below are historical.

## Principles (decided — these do not change with a redesign)
- Simple plain English. A business owner with no marketing knowledge must
  understand every page in one read. No jargon without a plain explanation.
- Price first. Prices are visible, not "call for quote". One-time vs monthly
  is always labelled. Ad spend is always shown as separate ("paid to Meta").
- Honest proof. Client work and portfolio work are visually separated and
  labelled. Testimonials section stays hidden until real ones exist.
- Mobile-first. Most visitors arrive on phones, from ads. Thumb-reachable
  buttons, WhatsApp button always visible, forms short (name, business,
  email or phone, what you need, message).

## Design direction (decided: "B, scrapbook", owner's word 2026-12-06; replaces the 2026-12-04 light purple look)
The approved prototype is design B (artifact "ReddyStack homepage redesign
prototype", board Bold). It reads like a studio's working notebook: a paper
sheet on a desk, with taped cards, stickers and handwritten notes. Where the
frontend-design skill's list of "tells" (mono caps labels, middle dots,
serif display on paper) disagrees with B, B wins: the owner picked it.

- Frame: every public page sits on a grey desk grid (`#8B8B8B`, `#9A9A9A`
  lines every 40px) inside one ruled paper sheet (`#F7F6F2`, a `#E8E5DE`
  line every 32px), max 1440px wide (content stays in the 1240px column),
  12px below the top of the screen, with a deep soft shadow. From 768px
  down the desk shrinks to an 8px edge. These two backgrounds are the only
  gradients allowed (they draw lines, not colour washes); everything else is flat.
- Colour: ink `#141414` (text, buttons, borders), muted `#4A4640`, paper
  `#F7F6F2`, paper 2 `#EDEAE3` (unselected chips), white cards `#FFFFFF`.
  Accents: yellow `#F2C230`, green `#1FA76A`, pink `#F2508F`, blue
  `#2D5BE3`, orange `#F06A3A`, brand purple `#7B4DF0` (logo, Singapore
  stamp). Tints for notes: `#FFF6B8`, `#BFE8D2`, `#F6E3A8`, `#FBD3E3`,
  `#D6E0FF`. Accent text on paper or white uses the dark variants: blue
  `#2D5BE3`, orange `#C9481A`, green `#137A4C`, pink `#C2306A`.
- Text on fills (4.5:1): ink on yellow, orange, green, pink, white and all
  tints; white on ink, blue and purple. Never white on green or pink (about
  3:1). The floating WhatsApp button is `#25D366` with an ink icon.
- Type: Fraunces (600 to 800, with italic) for every H1 and H2, card and step
  titles, big numbers and the wordmark; Inter for body and UI; Space Mono,
  uppercase, 0.08em tracking, for small labels, prices, buttons and nav;
  Gochi Hand for handwritten notes only (never for facts a reader must
  rely on, never below 16px). Loaded by `next/font`: Fraunces and Inter
  preload, the other two do not. These four are the only fonts on the whole
  site; /admin uses Inter for headings and body and Space Mono for figures.
  Sizes come from one scale in `globals.css` (`@theme`): micro 10, label 11,
  xs 12, sm 14, base 16, lg 18, xl 20, title 22, 2xl 24, 3xl 28, 4xl 36,
  5xl 40, 6xl 60, plus the responsive `display`, `h2`, `h3`, `lead`, `body`,
  `small` and the three `wordmark` sizes. Never write a pixel size in a class
  or a rule: pick a token (new ones also go in `cn()`'s list in
  `src/lib/utils.ts`). The named styles (`heading-1..6`, `body-*`,
  `caption-*`) read the same tokens.
  Headings stay sentence case, no full stop, `text-balance`.
- Wordmark: "Reddy" then an italic "Stack" with a yellow underline band
  (`box-shadow: inset 0 -0.28em 0 #F2C230`), set in Fraunces. Big versions
  sit in an orange 3px frame with four square corner handles.
- Shared pieces (in `src/styles/globals.css`):
  `.tag-box`: a section label in a 2px ink box on white, 22px, weight 600,
  lowercase words ("how it works"). `.pill-label`: the small version in
  mono caps (status, group, "Example").
  `.card-soft`: a square white card, no ring, shadow `0 12px 26px
  rgb(0 0 0/.12)`; cards may tilt by 1 to 2 degrees (`.tilt-l`, `.tilt-r`).
  `.tape` strips (yellow, blue, green, translucent) hold cards and notes.
  `.zig`: a sticker with zigzag sides (clip path) for chips and toggles.
  `.angle`: a tab with a slanted right edge sitting on top of a card, in the
  card's accent colour. `.note`: a coloured sticky note. `.mono-label`,
  `.hand`. Category cards carry a 4px top border in their accent and a round
  icon with a 2px ink ring. Dashed ink rules split card footers.
- Buttons: primary is ink with white mono caps text and a blue square holding
  "↗" that turns 45 degrees on hover (`ButtonLink`, still `bg-action`);
  secondary is a 2px ink outline on white. Every button is at least 44px.
- Navigation: a white bar across the top of the sheet: the approved
  three-piece brand symbol with the wordmark, mono caps links (the current page on yellow, hover on `#F6E3A8`),
  WhatsApp and Instagram dots, "Free plan" outlined. Below 1100px the links
  move into the full screen menu.
- Footer: a dashed "cut here" line, the framed wordmark, a handwritten line,
  the main button, link columns under zigzag labels (Website, More,
  Countries, Policies), then a white strip with the copyright, social dots
  and "Top".
- Motion (easing `cubic-bezier(.22,1,.36,1)`): blocks rise and tilt into
  place as they scroll in, driven by CSS scroll timelines where supported
  and by `RevealObserver` (`.reveal-on`) elsewhere; content is visible
  without JavaScript and hero copy never animates. Decorative only: hero
  notes bob, underlines draw, two rows of business types scroll (pause on
  hover), project cards stack while scrolling, FAQ plus turns 45 degrees,
  the button arrow turns. Reduced motion stops all of it: rows wrap so every
  type is readable, cards stop stacking, nothing tilts on hover.
- Homepage order (both variants): hero (handwritten "hello, we are", the
  framed wordmark with notes, the H1 from `plainOffer`, one sentence, the
  main button and "See prices" or "See our work", the three facts list
  `aria-label="How we work"`, a labelled example WhatsApp note and the
  founder photo), a yellow tape strip of plain promises, "what we do" with
  the founder card, the four category cards (Websites, Meta ads, SEO,
  Automation; lowest price from the services table on `/in`, "Fixed quote"
  on `/`), "every enquiry lands on your phone" with the example phone,
  prices ("build your bill" receipt with rupee totals on `/in` only), the
  work from Admin → Works as stacking cards (client work and our own
  projects labelled apart, hidden when empty), who we build for (three
  group cards and two moving rows of business types), a signed note of
  three promises from Rahul, how it works on three sticky notes, FAQ on one
  numbered sheet with a "still curious" note, and contact (notebook form
  plus the country stamps from the published hubs).
- Inner pages keep their content order but carry the full scrapbook look,
  not just the frame (owner's word 2026-12-07: "all pages should follow the
  current design"). `src/components/blocks/Scrap.tsx` holds the shared pieces
  so every page draws them the same way: `TickList` (ink ticks in a loose
  accent ring, for every bullet list of facts), `AccentCard` (slanted tab and
  4px top border, for prices, packages and summary sidebars), `TapedCard`,
  `StepNotes` (numbered steps as taped sticky notes, body text in Inter) and
  the `FILLS` accent order (yellow, blue, pink, green, orange). Page heroes
  draw an orange hand-drawn underline beside the H1 (never inside it, so the
  H1 text stays plain). Lists of links (common requests, guides on service
  pages, related reading) use `LinkListCard`: one taped index card, dashed
  rows, an arrow per link, an optional coloured tab. Single prev/next links
  are white cards with a yellow left edge that turn note yellow on hover. A
  boxed `tag-box` label never repeats the heading under it. Contents lists are taped index cards;
  quotes in articles sit on a yellow note; photos are taped polaroids; choice
  chips are zigzag stickers; form fields are underlined notebook lines with a
  boxed message area (scoped to `.site-theme` in globals.css, so /admin keeps
  its dark inputs). Reading pages (guides, articles, policies, the founder
  profile) keep plain body text: no stickers between paragraphs. No white or
  grey bands between sections: every section sits on the ruled paper.
- Every mock or sample carries a visible "Example" label. No placeholder
  images: a work card without a real picture is text first.
- Changes to this direction still go through the design skills in
  `.agents/skills/` and the owner's word.
- Guardrails that hold in any redesign: numbers in Indian format (₹14,999).
  Dates in IST. No fake counters ("500+ happy clients" is banned — it would
  be a lie). No graphic eating the headline (the old site's exact fault).
  Body text and buttons pass 4.5:1 contrast (see the text on fills rule
  above). Tints and yellow are never text.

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
