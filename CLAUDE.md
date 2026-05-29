# Gelato Messina — brand-as-code (agent guide)

This repo is the single source of truth for the Gelato Messina brand. Read this file first, then pull only what the job needs (reading order below). Everything here is real and shippable — don't invent palettes, type scales or copy.

## Non-negotiable rules (get these wrong and the work is off-brand)

1. **Australian English, always.** Colour, flavour, customise, -ise endings. Never US spelling.
2. **No em dashes.** Use a full stop, comma, or rewrite. Spaced en dashes / parentheses only if you genuinely need an aside.
3. **Cocoa on cream is the house pairing.** `#5b3720` text on `#fff7e1`. When unsure, that's the page.
4. **Pistachio is an accent / emphasis-background, never body text.** It fails contrast on cream.
5. **Don't eyedropper colours from artwork — use the tokens** (`tokens/tokens.css` / `tokens.json`).
6. **One display face, one body face.** Neutral Face (headings, set tight, often caps) + Poppins (body). Ignore retired fonts (Agrandir, Acma, Neutra, CHANEY, DIN) if you see them in old files.
7. **Voice = premium product, self-deprecating tone.** Obsessive about the gelato, never serious about ourselves. Banned: indulge, decadent, artisanal, crafted, elevate, treat yourself.
8. **Logo:** use the approved variants as-is. Box logo is **pistachio & cocoa only**. Never stretch, recolour off-palette, or add effects. Clear space = cap-height all round.
9. **Sub-brands are event-only and never replace the primary logo.** Messina Creative = deep green + cream; Messina Eats = vibrant red + cream. Never mix a sub-brand colour into core work, and never mix green with red.
10. **First reference is "Gelato Messina"**, "Messina" after that.

## Reading order

- **Any visual work** → `brand/visual-system.md`, then `tokens/tokens.css`, then `logo/`.
- **Any copy / naming** → `brand/voice.md`, then `brand/messaging.md`.
- **Understanding the company** → `brand/overview.md`, `brand/services.md`, `brand/team.md`.
- **Building UI** → `components/` (React + Tailwind, token-driven), `examples/landing.tsx`.
- **Decks / proposals** → `examples/*.html`, `tokens/tokens.ts` (use the `colorsNoHash` export for PptxGenJS).

## Decision tree

- Need a colour → `tokens/tokens.css` (use `--brand-*` semantic aliases; `--palette-*` are the raw primitives underneath).
- Need a sub-brand skin → set `data-brand-mode="creative"` or `="eats"` on a root element. Aliases re-point; primitives don't.
- Need the logo → `logo/svg/` (raster fallback in `logo/png/`).
- Need the mascot → `characters/` (Fluffy Scoop cone / tub). Playful accent only, never a logo substitute.
- Need a background texture → `patterns/` (the Messina wallpaper, used as-is, scaled generously).
- Need to know how they sound → `brand/voice.md`.
- Making a slide / cover → copy `examples/title-slide.html`, `content-slide.html`, `proposal-cover.html`.

## Calibration

- **Colour:** cocoa headline + body on cream, pistachio CTA band to close, cocoa footer with cream wordmark. Not: warm-on-warm body text (cherry on burnt orange = unreadable).
- **Copy:** "New special. In the cabinet now. Don't say we didn't warn you." Not: "Introducing our exquisite new artisanal creation."
- **Headline:** "Mad professors of gelato" set tight in Neutral Face caps. Not: a thin, wide, lowercase serif.

Tokens are generated from `tokens/tokens.json` via `scripts/generate-tokens.mjs` — edit the JSON and rerun; never hand-edit `tokens.css`, `tokens.ts` or `tailwind.preset.ts`.
