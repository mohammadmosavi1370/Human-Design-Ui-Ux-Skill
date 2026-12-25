---
id: arabic-contemporary
name_en: Arabic Contemporary
name_fa: عربی معاصر
family: Cultural
cultural_scope: GCC / MENA / Arabic
direction: rtl
mood: [poised, architectural, modern, dignified]
best_for: [brand-identity, web-ui, packaging, poster, presentation]
palette:
  canvas: "#F7F6F3"
  surface: "#FFFFFF"
  ink: "#16191D"
  muted: "#535861"
  border: "#E1DFDA"
  accent: "#1C4B47"
fonts:
  display_latin: "IBM Plex Sans"
  display_fa: "Vazirmatn"
  body_latin: "IBM Plex Sans"
  body_fa: "Vazirmatn"
  mono: "JetBrains Mono"
---

## A. Identity
- **ID**: `arabic-contemporary` · **Parent**: Cultural / Modernist · **Siblings**: `iranian-contemporary`, `quiet-luxury`.
- **Definition**: Modern Arabic visual communication balancing strong geometric Arabic typography, architectural clarity, and refined regional dignity without cliché ornamentation.

## B. Design Intent
- **Goal**: Speak authentically across contemporary Gulf, Levantine, and international Arabic-speaking markets.
- **Mood**: Confident, spacious, clear, respectful.
- **Formality**: Medium-High · **Ornament**: Minimal · **Density**: Low–Medium.

## C. Appropriate Use
- **Best For**: Institutional platforms, hospitality, contemporary fragrance/oud, real estate, fintech, bilingual Arabic/English campaigns.
- **Poor Fits**: Deliberately retro street cartoons.

## D. Color System
- **60% Canvas**: `#F7F6F3` warm limestone white · **30% Surface**: `#FFFFFF`, `#E1DFDA` hairline · **10% Accent**: `#1C4B47` deep coastal mineral green (alt: `#1F3557` sapphire, `#6B3A2A` desert umber).
- **Contrast**: `#16191D` on `#F7F6F3` (>15:1).

## E. Typography System
- Set `lang="ar" dir="rtl"`; pair native Arabic type (`IBM Plex Sans Arabic`, `Readex Pro`, `Noto Kufi Arabic`, `Cairo`) with balanced Latin sans (`IBM Plex Sans`). Increase body line-height (`1.7–1.85`) for Arabic diacritics/ascenders; never track-out Arabic letters.

## F. Layout System
- True RTL mirrored grid flow; bilingual `AR / EN` layouts require equal optical weight and generous expansion buffer.

## G. Geometry and Shape
- Crisp architectural proportions (`2px–8px`), delicate `1px` hairlines, subtle geometric grid rhythms.

## H. Photography and Image Direction
- Contemporary MENA architecture, limestone and daylight geometry, refined lifestyle authenticity — zero desert-camel cliché unless travel-requested.

## I. Materials and Effects
- Matte natural texture: `Optional` · Loud gold gradients/glow/glass: `Avoid`.

## J. Icons and Decorative Elements
- Clean `1.5px` monoline icons; mirror directional arrows for RTL only.

## K. Digital Interface Rules
- Support Arabic/Western numeral preference per market; clean dual-language toggle without layout jump; verify diacritic clipping (`overflow-visible` where needed).

## L. Motion Rules
- Calm settled easing (`160–220ms`), honoring `prefers-reduced-motion`.

## M. Cultural Adaptation
- Tailor visual tone to real sector and sub-region (Dubai architectural luxury vs. Riyadh enterprise institutional vs. Beirut independent editorial).

## N. Anti-Patterns
- Defaulting to green+gold + lantern clipart, disconnected AI-generated Arabic letters, applying English letter-spacing to Arabic headings.

## O. Quality Criteria
- **Weak**: Flipped English template with cramped Arabic fonts. **Acceptable**: Proper RTL, legible native font, balanced margins. **Studio-Grade**: Seamless bilingual harmony and poised architectural restraint.

## P. Reference and Evidence
- Grounded in W3C RTL internationalization guidance and contemporary Arabic typographic engineering.
