---
id: swiss-minimalism
name_en: Swiss Design & Neo-Minimalism
name_fa: مینیمالیسم و سبک سوئیسی
family: Minimal
cultural_scope: International
direction: bidi
mood: [precise, calm, objective, rational]
best_for: [web-ui, dashboard, brand-identity, poster, design-system, editorial]
palette:
  canvas: "#FAFAFA"
  surface: "#FFFFFF"
  ink: "#111113"
  muted: "#52525B"
  border: "#E4E4E7"
  accent: "#D92B2B"
fonts:
  display_latin: "IBM Plex Sans"
  display_fa: "Vazirmatn"
  body_latin: "IBM Plex Sans"
  body_fa: "Vazirmatn"
  mono: "JetBrains Mono"
---

## A. Identity
- **ID**: `swiss-minimalism` · **Parent**: Modernist Graphic Design · **Siblings**: `tech-precision`, `quiet-luxury`.
- **Aliases**: International Typographic Style, Grid-Based Minimalism.
- **Definition**: Rational visual communication anchored in mathematical grids, asymmetric balance, stark typographic hierarchy, and purposeful negative space.
- **Observable Markers**: Crisp hairline rules, flush alignment, zero decorative clutter, single decisive accent color.

## B. Design Intent
- **Goal**: Maximum clarity and timeless authority (`Fundamental Rule`).
- **Mood**: Objective, crisp, trustworthy, composed.
- **Formality**: High · **Boldness**: Controlled · **Ornament**: None · **Density**: Low–Medium · **Contrast**: High.

## C. Appropriate Use
- **Best For**: B2B/SaaS platforms, architecture studios, museums, technical documentation, editorial posters, clean corporate identities.
- **Poor Fits**: Children's entertainment, maximalist streetwear, ceremonial nostalgia.
- **Alternative When**: Product demands sensory warmth → pick `scandinavian-japandi`; demands luxury mystique → pick `quiet-luxury`.

## D. Color System
- **60% Canvas**: `#FAFAFA` · **30% Surface/Structure**: `#FFFFFF`, `#E4E4E7` hairline, `#52525B` muted · **10% Accent**: `#D92B2B` signal red (or brand-matched single ink like `#1B3A6B` cobalt).
- **Contrast**: `#111113` on `#FAFAFA` exceeds WCAG AAA (>17:1); verify `#52525B` on `#FFFFFF` (>7:1).
- **Print Note**: Convert `#D92B2B` to spot/CMYK ink swatch with printer proof.

## E. Typography System
- **Pairing**: Clean neo-grotesque (`IBM Plex Sans` / `Plus Jakarta Sans`) + `Vazirmatn` for Persian RTL + `JetBrains Mono` (`tabular-nums`) for indices/data.
- **Scale Heuristic**: Display `clamp(2.25rem, 4vw, 3.75rem)`, H2 `1.75rem`, Body `15–16px` (`1.6` LTR / `1.75` RTL leading).
- **RTL Guard**: Zero letter-spacing on connected Persian script; preserve ZWNJ.

## F. Layout System
- **Grid**: 12-column desktop (`max-width: 1200–1280px`), 4-column mobile, strict baseline rhythm (`4px`/`8px`).
- **Focal Anchor**: One dominant headline or geometric crop per viewport.
- **Negative Space**: Deliberately asymmetric (`35–45%` open canvas).

## G. Geometry and Shape
- **Corners**: Sharp `0px` or restrained `4–6px` (`Fundamental Rule`).
- **Borders**: Crisp `1px solid #E4E4E7` dividers instead of box shadows.
- **Lines**: Horizontal rules separate major thoughts cleanly.

## H. Photography and Image Direction
- **Subject**: Straight-on architectural, studio object, or documentary black-and-white/neutral color.
- **Lighting**: Even, diffused daylight or clinical directional shadow; zero heavy bloom or theatrical fog.
- **Text Interplay**: Keep photography boxed cleanly inside grid cells with uncrowded captions beneath.

## I. Materials and Effects
- Grain: `Avoid` · Shadows: `Avoid` (flat planes) · Glow/Blur/Glass: `Avoid` · Gradients: `Avoid` · 3D: `Optional` (only orthographic CAD/product renders).

## J. Icons and Decorative Elements
- Crisp geometric monoline icons (`1.5px` stroke); zero decorative emoji or filled candy badges.

## K. Digital Interface Rules
- Flat buttons with clear hover darkness shift; high-density sortable tables with `tabular-nums`; complete loading/empty/error states; crisp `2px` focus-visible rings.

## L. Motion Rules
- **Rhythm**: Mechanical precision (`120–180ms`, `cubic-bezier(0.16, 1, 0.3, 1)`). Transform/opacity only; honor `prefers-reduced-motion`.

## M. Cultural Adaptation
- Works natively for International/Global and European contexts; in Persian/Arabic, switch to true RTL grid mirroring while preserving Swiss alignment discipline without forcing cultural ornament.

## N. Anti-Patterns
- Rounding every element to `rounded-3xl`, adding purple glow cards, filling empty space with decorative badges, centering every text block indiscriminately.

## O. Quality Criteria
- **Weak**: Looks like a bare unstyled wireframe or cramped spreadsheet.
- **Acceptable**: Clean grid, readable type, high contrast.
- **Studio-Grade**: Tension between oversized headline, quiet metadata, exact grid alignment, and surgical red/ink accent.

## P. Reference and Evidence
- Grounded in International Typographic Style principles (Müller-Brockmann grid discipline) and W3C WCAG 2.1 AA contrast standards. Numeric sizes are starting `Heuristics`.
