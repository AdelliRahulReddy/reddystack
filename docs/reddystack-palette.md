# ReddyStack colour study · 12 December 2026

![Concept board](reddystack-palette.png)

## Recommendation

Use Stack Coral on Plum Ink. ReddyStack sells direct access to its founder, clear prices and a practical route to enquiries. Let the portrait and the work supply the detail. Give colour one clear job on each screen, directing attention to the next useful action.

The existing three-piece symbol in src/components/site/BrandSymbol.tsx already contains #FF765E. The dark preview paints those pieces white. Restore coral on the upper right piece and keep its position consistent on the favicon, site header, proposal cover and social avatar. Use ivory for the base and butter for the middle on dark backgrounds. For small sizes where the gaps disappear, use a single ink symbol on coral. The board illustrates a possible large-format reverse treatment.

## Application

| Role | Hex | Usage |
|---|---|---|
| Stack Coral | #FF765E | Primary action, upper right of the mark, occasional punctuation |
| Butter | #FFE6AC | Middle of the mark, small labels and focus outlines with an ink gap |
| Ivory | #FFF7EE | Main text, prices and wordmark |
| Ash | #BFB4BC | Supporting copy |
| Plum Slate | #201A22 | Raised cards |
| Plum Ink | #100D12 | Canvas and text on coral |
| Deep Coral | #B03626 | Links on ivory proposals and invoices, 5.82 to 1 |
| Hover | #FF917C | Primary action under pointer, keep ink lettering |

Keep the project screenshots in their own colours. Keep secondary actions outlined. For the mobile dock, give only the primary action a solid coral fill. Avoid tinting every service icon, card edge and moving light. Use a clearly labelled error message with a warning icon and a separate pink tint such as #FFABC9. The current danger token #FF6B6B is visually close to coral. See [W3C guidance on using colour](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html).

## How the decision was made

A directional review of public homepage stylesheets counted recurring saturated three- and six-digit hex values in inline stylesheets and up to ten linked CSS files per site. Examples below omit likely framework defaults. Counts measure CSS declarations, not rendered area, audience recognition or official brand specifications.

| Site | Recurring accent | Occurrences |
|---|---|---|
| [Brandemic](https://brandemic.in/) | #5431D0 | 98 |
| [Lollypop](https://lollypop.design/) | #FD2E35 | 100 |
| [Social Beat](https://www.socialbeat.in/) | #E5332A | 27 |
| [Techmagnate](https://www.techmagnate.com/) | #0868A0 | 38 |
| [PixelCrayons](https://www.pixelcrayons.com/) | #0400F5 | 12 |
| [WebFX](https://www.webfx.com/) | #207DE9 | 59 |
| [Webdew](https://www.webdew.com/) | #002991 | 21 |
| [Huge](https://www.hugeinc.com/) | #FF0090 | 15 |
| [Growth Ganik](https://www.growthganik.com/) | #FFD030 | 41 |
| [Ramotion](https://www.ramotion.com/) | #E85C41 | 3 |

Blue appeared repeatedly. Brandemic already pairs violet and green. Ramotion uses a related orange-red, so coral alone cannot establish uniqueness. The repeatable combination of the three-piece mark, coral tip, butter centre and plum background is the stronger candidate. [Ehrenberg-Bass research on distinctive assets](https://marketingscience.info/news-and-insights/brands-of-distinction) explains why recognition and uniqueness need audience measurement.

## Readability

Calculated with the [WCAG relative luminance formula](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) for opaque solid colours. Normal-sized text needs 4.5 to 1 for AA.

| Candidate | On the current card highlight #222225 | Plum Ink text on candidate |
|---|---|---|
| Electric violet #8B5CF6 | 3.75 | 4.56 |
| Original lime #CDEB76 | 11.89 | 14.46 |
| Stack Coral #FF765E | 6.05 | 7.36 |

Lime is the visibility winner. Coral is the identity choice because it carries forward the existing mark and balances the monochrome founder portrait. White on coral reaches only 2.62 to 1. Ivory and Ash on Plum Slate reach 16.06 and 8.50 respectively. Check actual gradients, interaction states and focus indicators when implemented.

Before rollout, show comparable versions to prospective business owners in random order. Ask them to find the price and start an enquiry. Later show the marks without names and ask which studio they remember. Measure action success and unaided recognition separately. This study makes no claim of conversion lift or exclusive ownership.
