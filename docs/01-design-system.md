# Design System — Mario Atef Portfolio (Prototype)

## Visual identity
Editorial, print-aware and confident. A light "paper and ink" base with one hot accent, giant grotesque type
and small mono labels. Print-production details (crop marks, swatches, tilted proofs) nod to graphic design
without becoming decoration. Dark "ink" sections (contact, footer, menu) add rhythm — a mixed light/dark direction.

## Colour
| Token | Value | Use |
|---|---|---|
| `--paper` | `#F4F2ED` | Page background |
| `--paper-2` | `#EBE8E0` | Secondary surfaces, image placeholders |
| `--ink` | `#0F0F10` | Text, borders, dark sections |
| `--ink-2` | `#55524C` | Secondary text |
| `--signal` | `#FF4B2B` | Primary accent (marquee, highlights, hover) |
| `--cobalt` | `#2F4BFF` | Secondary accent (focus ring, artwork) |

Accent is used sparingly; project artwork supplies the rest of the colour, so the site frames the work.

## Typography
- **Display & body — Bricolage Grotesque** (300–800): heavy, tightly tracked headlines; regular for body.
- **Accent — Instrument Serif Italic**: one emphasised word per heading, and the role line.
- **Labels — DM Mono**: captions, indexes, metadata (uppercase, tracked).

Scale (fluid): xs 12px · sm 14px · base 17px · md 18–22px · lg 24–36px · xl 36–72px · 2xl 48–128px · hero 72–232px.
Headlines use negative tracking (−0.035 to −0.05em) and tight line-height (0.9–1.1).

## Spacing, grid, radius, shadow
- Spacing: 4px base — 4, 8, 12, 16, 24, 32, 48, 72, 96, 144.
- Grid: 12 columns, fluid gutter `clamp(20px, 3.4vw, 48px)`, max width 1520px (1680px ≥ 1700px).
- Radius: 4px (images), 10px (tiles), pill (buttons, chips). Shadow: one soft shadow, used on the hero collage only.

## Components
- **Header:** sticky, translucent paper; brand mark, 3 links, CV button; full-screen ink menu on mobile.
- **Buttons:** pill; `solid` (ink → signal on hover), `ghost`, `light` (on dark). Min height 46px.
- **Filter chips:** pill with count; pressed = ink fill.
- **Project card:** artwork + index + title + category + "Demo" tag; hover zooms image and reveals "View case study".
- **Case-study blocks:** `full`, `pair`, `trio`, `compare` (side-by-side before/after) — chosen per project in JSON.
- **Viewer:** click any image for a full-size viewer (keyboard: ← → Esc).
- **Marquee, tool tiles, process steps, tags.**

## Image presentation
Aspect ratios: portrait 4:5, landscape 3:2, square 1:1, wide 16:9, tall 2:3. Real images use `src`;
until then a generated placeholder composition (poster, logo, social, UI, video, motion…) is shown and clearly marked as demo.

## Motion principles
Motion supports content: page fade/slide (0.55s), scroll reveals (0.6s, once), hover zoom (0.8s), filter re-stagger.
All easing `cubic-bezier(.2,.7,.2,1)`. `prefers-reduced-motion` disables animation and the marquee scroll.

## Breakpoints
≤640 phone · ≤860 tablet (menu, single column) · ≤1100 small laptop · ≥1700 large desktop. Mobile is designed, not shrunk:
horizontally scrolling filter chips, touch thumbnails in the index list, always-visible card CTAs.
