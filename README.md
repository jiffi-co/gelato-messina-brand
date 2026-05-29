# Gelato Messina — brand-as-code

The Gelato Messina brand, captured as code: design tokens, self-hosted fonts, logos, the Fluffy Scoop mascot, the signature wallpaper, reference components and brand docs. One repo any AI design tool or developer can read as the canonical source of truth.

## Use it

- **AI design tools (Claude Design, V0, Cursor, Figma Make):** link this repo and point the tool at `CLAUDE.md` first. Then `brand/` for prose and `tokens/` for values.
- **In a codebase:** `npm install @jiffi-co/gelato-messina-brand`, then import what you need:
  ```ts
  import "@jiffi-co/gelato-messina-brand/css";      // tokens.css
  import "@jiffi-co/gelato-messina-brand/fonts";    // fonts.css
  import { colors } from "@jiffi-co/gelato-messina-brand/tokens";
  import preset from "@jiffi-co/gelato-messina-brand/tailwind";
  ```
- **Decks / proposals:** open `examples/*.html`, or use `colorsNoHash` from `tokens/tokens.ts` with PptxGenJS.

## What's inside

| Folder | What's in it |
| --- | --- |
| `tokens/` | `tokens.json` (source of truth) + generated `tokens.css`, `tokens.ts`, and `tailwind.preset.ts`. Semantic `--brand-*` aliases over `--palette-*` primitives, with `creative` / `eats` sub-brand modes. |
| `fonts/` | Self-hosted Neutral Face (display) + Poppins (body) as woff2/woff, plus `fonts.css`. |
| `logo/` | Primary MESSINA wordmark (SVG + PNG) in cocoa/cream/black/charcoal/white, the Est. 2002 wordmark, and the pistachio-&-cocoa box logo. |
| `characters/` | The Fluffy Scoop mascot — cone and tub, SVG + PNG. |
| `patterns/` | The signature Messina wallpaper (classic + simplified). |
| `components/` | React + Tailwind reference components (Button, Card, Hero, CTASection, Nav, Footer, Logo, Character). |
| `examples/` | Full-page demos: `landing.tsx`, `proposal-cover.html`, `title-slide.html`, `content-slide.html`. |
| `styles/` | `globals.css` — imports tokens + fonts and sets brand defaults on base elements. |
| `brand/` | The brand in prose: overview, voice, visual-system, messaging, services, team, photography. |

## Regenerating tokens

Edit `tokens/tokens.json`, then:

```bash
node scripts/generate-tokens.mjs
```

This rewrites `tokens.css`, `tokens.ts` and `tailwind.preset.ts`. Never hand-edit those three.

---

**Agents:** start with [CLAUDE.md](./CLAUDE.md) — it has the reading order and the non-negotiable brand rules.
