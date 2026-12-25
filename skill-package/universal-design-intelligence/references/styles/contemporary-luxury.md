---
id: contemporary-luxury
name_en: Contemporary Luxury
name_fa: لوکس معاصر
family: Luxury
cultural_scope: International
direction: bidi
mood: [refined, assured, sculptural, sensual]
best_for: [poster, product-photography, e-commerce, brand-identity, packaging]
palette:
  canvas: "#141416"
  surface: "#1E1E22"
  ink: "#F4F1EC"
  muted: "#B4AFA6"
  border: "#323136"
  accent: "#C5A880"
fonts:
  display_latin: "Cormorant Garamond"
  display_fa: "Vazirmatn"
  body_latin: "IBM Plex Sans"
  body_fa: "Vazirmatn"
  mono: "JetBrains Mono"
---

## A. Identity
- **ID**: `contemporary-luxury` · **Parent**: Luxury Visual Direction · **Siblings**: `quiet-luxury`, `art-deco-heritage`, `cinematic-key-art`.
- **Definition**: Modern prestige design built on sculptural lighting, generous breathing room, tactile materials, and disciplined tonal contrast — NOT flashy gold clutter.
- **Observable Markers**: Deep charcoal/mineral tones (or alabaster alternative), refined serif tension, whisper-thin rules, isolated hero object.

## B. Design Intent
- **Goal**: Elevate perceived value through restraint and sensory material fidelity.
- **Mood**: Poised, enigmatic, tactile, intentional.
- **Formality**: High · **Ornament**: Minimal · **Density**: Very Low · **Contrast**: Dramatic yet controlled.

## C. Appropriate Use
- **Best For**: Niche fragrance, fine jewelry, luxury hospitality, skincare flagship, high-end automotive, boutique real estate.
- **Poor Fits**: Discount marketplaces, utility admin panels, playful consumer tools.
- **Alternative When**: Brand wants daylight minimalism → pick `quiet-luxury`; bold heritage geometry → pick `art-deco-heritage`.

## D. Color System
- **60% Canvas**: `#141416` obsidian charcoal (NOT pure `#000000` — keeps shadow detail) · **30% Surface**: `#1E1E22`, `#323136` hairline, `#B4AFA6` warm taupe ink · **10% Accent**: `#C5A880` muted brushed champagne (alternative non-gold luxury: `#365347` deep mineral pine or `#6E2C36` oxblood).
- **Contrast**: `#F4F1EC` on `#141416` (>15:1); `#B4AFA6` on `#141416` (>7.5:1).
- **Print Note**: Foil stamping or matte black uncoated stock requires printer proofing.

## E. Typography System
- **Pairing**: High-contrast serif (`Cormorant Garamond` / `Playfair Display`) for Latin display + clean `Vazirmatn` (or licensed display Persian serif/sans) for Persian RTL.
- **Scale Heuristic**: Display `clamp(2.5rem, 4.8vw, 4.25rem)`, airy body `15px` (`leading 1.75`).
- **Rule**: Keep headlines concise (2–5 words). Never track-out connected Persian letters.

## F. Layout System
- **Grid**: Symmetrical centered hero OR dramatic 60/40 editorial split with generous `20–30%` uninterrupted margin.
- **Focal Anchor**: Single sculptural product or portrait. Never compete with multiple banners.
- **Ratios**: `4:5` posters, `16:9` campaign film frames, `3:4` editorial print.

## G. Geometry and Shape
- **Corners**: Sharp `0px` or barely softened `2px`.
- **Borders**: Hairline `1px` rules at low contrast (`#323136`); avoid thick glowing outlines.

## H. Photography and Image Direction
- **Subject**: Isolated flacon, jewelry piece, textured garment, or architectural interior.
- **Lighting**: Controlled rim/edge light, sculpted falloff into charcoal shadow, realistic glass caustics/reflections.
- **Background**: Honed slate, smoked glass, dark walnut, raw travertine, or architectural plaster.

## I. Materials and Effects
- Matte Grain: `Optional` (very fine film grain) · Shadows: `Fundamental` (natural soft contact) · Glow/Neon: `Avoid` · Glassmorphism: `Avoid` · Metallic Finish: `Optional` (photographic only, never garish CSS rainbow gold gradients).

## J. Icons and Decorative Elements
- Ultra-restrained `1px–1.25px` monoline icons; omit decorative dividers or sparkle clichés completely.

## K. Digital Interface Rules
- Uncluttered navigation, generous vertical rhythm, full-bleed product frames with subtle hover scale (`transform: scale(1.02)` over `400ms`), clean focus outlines in `#C5A880`.

## L. Motion Rules
- Slow, weighted settle (`350–600ms`, `cubic-bezier(0.22, 1, 0.36, 1)`); zero bouncy springs. Respect `prefers-reduced-motion`.

## M. Cultural Adaptation
- In Iran/MENA, avoid piling gold arabesques over black — let Persian typography breathe cleanly on mineral/charcoal space. For France/Italy, emphasize editorial provenance and quiet confidence.

## N. Anti-Patterns
- Shiny yellow `#FFD700` linear gradients, sparkle/starburst icons, crammed discount stickers, low-contrast grey text vanishing into black, fake crown icons.

## O. Quality Criteria
- **Weak**: Looks like a cheesy perfume flyer with glowing yellow text.
- **Acceptable**: Dark refined palette, clean font, centered product.
- **Studio-Grade**: Tangible material realism, optical margin balance, restrained whisper-thin typography, zero unnecessary elements.

## P. Reference and Evidence
- Derived from contemporary niche fragrance & fashion editorial art direction principles. Avoided cliché defaults explicitly via `design-anti-patterns.md`.
