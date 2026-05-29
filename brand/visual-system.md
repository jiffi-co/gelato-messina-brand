# Visual system

The canonical values live in [[tokens]] (`tokens/tokens.json` and the generated `tokens.css`). This doc explains the *rules* around them. **Do not eyedropper colours from artwork — use the codes here / in the tokens.**

## Colour

### Primary palette

| Name | Hex | Token (semantic) | Role |
| --- | --- | --- | --- |
| Cocoa | `#5b3720` | `--brand-text-primary`, `--brand-bg-inverse` | The signature. Primary text, dark canvases, the default logo colour. |
| Cream | `#fff7e1` | `--brand-bg-default`, `--brand-text-inverse` | The default background and the text colour on cocoa. Warm, never stark white. |
| Pistachio | `#d7e69c` | `--brand-accent-primary` | The hero accent. CTA bands, highlights, the Fluffy Scoop. |
| Burnt Orange | `#d36922` | `--brand-accent-secondary` | Secondary accent, links on hover, focus ring. |
| Cherry | `#af282e` | `--brand-accent-warm` | Warm accent for emphasis and seasonal work. |
| Blood Orange | `#be3c27` | `--brand-accent-deep` | Deeper warm accent. |
| Charcoal | `#2b2c30` | `--brand-bg-contrast`, `--brand-text-subtle` | Near-black for high-contrast surfaces and subtle text. |
| Black | `#000000` | `--palette-black-base` | Logo treatments and true-black needs only. |
| White | `#ffffff` | `--brand-bg-raised` | Raised cards on cream. Used sparingly; cream is the real "white". |

### Sub-brand colours (event-only)

| Name | Hex | Used by |
| --- | --- | --- |
| Deep Green | `#263519` | Messina Creative (Creative Department), with Cream |
| Vibrant Red | `#e91d28` | Messina Eats, with Cream (or Black & White) |

These are wired as token **modes**: set `data-brand-mode="creative"` or `="eats"` on a root element and `--brand-accent-primary`, `--brand-action-bg`, `--brand-border-default` and the focus ring re-point automatically. Primitives never change. See [[overview]] for when each sub-brand applies.

### Colour rules

- **Cocoa on cream is the house pairing.** When in doubt, that's the page.
- **Pistachio is an accent and a background-for-emphasis, never the body text colour** — pistachio text fails contrast on cream.
- The three warm tones (burnt orange, cherry, blood orange) are close cousins. Pick one per layout; don't stack all three.
- Never mix a sub-brand colour into core Gelato Messina work, and never mix Creative green with Eats red.

### WCAG pairings (normal body text needs AA ≥ 4.5:1)

| Text | On | Ratio | Verdict |
| --- | --- | --- | --- |
| Cocoa `#5b3720` | Cream `#fff7e1` | ~9.0:1 | Pass AAA — the default |
| Cream `#fff7e1` | Cocoa `#5b3720` | ~9.0:1 | Pass AAA — inverse default |
| Cocoa `#5b3720` | Pistachio `#d7e69c` | ~6.3:1 | Pass AA (use for CTA bands) |
| Cocoa `#5b3720` | White `#ffffff` | ~9.9:1 | Pass AAA |
| Cream `#fff7e1` | Charcoal `#2b2c30` | ~12:1 | Pass AAA |
| Cream `#fff7e1` | Burnt Orange `#d36922` | ~3.0:1 | Large text / UI only, not body |
| White `#ffffff` | Burnt Orange `#d36922` | ~3.3:1 | Large text / UI only |
| Cocoa `#5b3720` | Burnt Orange `#d36922` | ~3.0:1 | Avoid for text; decorative only |

Rule of thumb: **cocoa and cream do the reading; the warm accents do the shouting** (large display, buttons, graphic blocks), never body copy on each other.

## Typography

Two families, both self-hosted in [[tokens]] / `fonts/`.

- **Neutral Face** — display / headings. Designer Vadym Aksieiev. Weights shipped: **400, 700**. Set it **tight** (tracking ≈ -0.03em / "-50" in the original guideline) and big. Works in ALL CAPS or sentence case; the brand leans caps for headlines. Oversize it relative to body whenever there's room.
- **Poppins** — sub-headings and body. Weights shipped: **400, 500, 600, 700, 800, 900**, plus 400 and 700 italics. Sub-headings: Poppins SemiBold/Bold. Body: Poppins Regular.

One family name per face — weight via `font-weight`, never a `-Bold` family name.

Type scale lives in `type.scale` (xs → 5xl). Headlines pull from the top of the scale; body sits at base (1rem) / lg.

> Note on the source guideline: the brand book shows the heading sample set in Neutral Face with Poppins as sub-head/body, and Neutral Face also listed as the "alternative". The asset pack ships exactly these two families, so the repo treats **Neutral Face = display, Poppins = body**. Older decks may show retired faces (Agrandir, Acma, Neutra, CHANEY, DIN) — those are **no longer used**; ignore them.

## Shape and layout

- **Corner radius:** small `0.25rem`, default `0.625rem`, large `1.25rem`, pill `9999px`. Buttons are pills; cards use large radius.
- **Elevation:** mostly flat. Messina is confident and graphic, not glossy — prefer a cocoa hairline border over a drop shadow.
- **Spacing:** the `space` scale (4px base unit). Give headlines and hero copy room to breathe.
- **The wallpaper** (`patterns/`) is the signature repeating device — pistachio, burnt orange, cocoa and blood orange geometric tiles. Use it as a textured panel or accent, scaled generously. Per the guideline it is used **as-is, no colour variations**, and never scaled so small the repeat gets busy.

## Logo rules

Variants shipped in `logo/`:

- **Primary wordmark "MESSINA"** — SVG + PNG in cocoa, cream, black, charcoal and white. This is the default mark. It may appear in Black, White, Cocoa, Cream or Charcoal, placed on neutral or brand colours.
- **Est. 2002 wordmark** — secondary, in cream / cocoa / black (PNG, plus a cocoa SVG).
- **Box logo** — the stacked mark in **Pistachio & Cocoa only**, no variations (PNG provided).

Rules:

- **Clear space:** keep at least the wordmark's cap-height clear on every side.
- **Minimum size:** the box logo no smaller than 108×113px at 72dpi; keep the wordmark legible (~120px wide minimum on screen).
- **Backgrounds:** cocoa or black wordmark on cream/pistachio/light; cream or white wordmark on cocoa/charcoal/photography.
- **Never** stretch, rotate, recolour outside the approved set, add effects/shadows, or place the box logo in anything but pistachio & cocoa.
- The **Creative** and **Eats** logos are event-only and are **not** substitutes for the primary logo. "By Messina" can't be dropped from the Creative lockup.
- Combining Messina brand colours with another brand's needs sign-off (historically michael@ / sian@gelatomessina.com) — flag, don't assume.
