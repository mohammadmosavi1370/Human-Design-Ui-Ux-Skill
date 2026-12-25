# Mandatory Style Profile Schema (Sections A–P)

Every executable style profile inside `references/styles/<id>.md` MUST start with a YAML frontmatter block and include all 16 sections (`## A.` through `## P.`).

## Required Frontmatter

```yaml
---
id: kebab-case-id
name_en: English Display Name
name_fa: نام فارسی سبک
family: Minimal | Luxury | Experimental | Historical | Natural | Cinematic | Tech | Cultural
cultural_scope: International | Iran / Persian | Arabic / GCC | Japan / Global | ...
direction: ltr | rtl | bidi
mood: [calm, precise]
best_for: [web-ui, brand-identity, poster]
palette:
  canvas: "#FAFAFA"
  surface: "#FFFFFF"
  ink: "#111113"
  muted: "#52525B"
  border: "#E4E4E7"
  accent: "#1B3A6B"
fonts:
  display_latin: ""
  display_fa: ""
  body_latin: ""
  body_fa: ""
  mono: "JetBrains Mono"
---
```

## Required 16 Sections

- `## A. Identity` — ID, EN/FA names, aliases, family, parent/sibling styles, definition, philosophy, observable markers.
- `## B. Design Intent` — Goal, mood, formality, boldness, complexity, ornament level, contrast, visual density.
- `## C. Appropriate Use` — Best fits, poor fits, industries, media, practical limits, when to pick an alternative.
- `## D. Color System` — 60-30-10 roles, valid `#HEX` tokens, contrast notes (WCAG AA), background/text pairing, print vs. digital notes.
- `## E. Typography System` — Families, weights, scale starting points, leading, measure, tracking, numerals, Persian/Arabic RTL rules.
- `## F. Layout System` — Grid, columns, margins, negative space, focal anchor, symmetry/asymmetry, aspect ratios.
- `## G. Geometry and Shape` — Dominant forms, radii, borders, line weights, frames.
- `## H. Photography and Image Direction` — Subject, realism, lighting, angle, DOF, shadows, reflections, background, text-image interplay.
- `## I. Materials and Effects` — Explicit verdict (`Fundamental` / `Optional` / `Risky` / `Avoid`) for grain, shadow, glow, blur, glass, metallic, 3D, gradient.
- `## J. Icons and Decorative Elements` — Icon style, stroke width, ornament discipline.
- `## K. Digital Interface Rules` — Tokens, buttons, forms, tables, loading/empty/error states, focus & keyboard rules.
- `## L. Motion Rules` — Rhythm, duration, easing, reduced-motion handling.
- `## M. Cultural Adaptation` — Language, RTL/LTR, data formats, anti-stereotype guidance.
- `## N. Anti-Patterns` — Common mistakes, clichés, AI-slop tells.
- `## O. Quality Criteria` — Weak vs. acceptable vs. studio-grade indicators, check & fix methods.
- `## P. Reference and Evidence` — Principles basis, rule classification, verification limits.

## Rule Classification Tags
Label key guidelines where helpful:
`Fundamental Rule`, `Common Pattern`, `Optional Technique`, `Contextual Decision`, `Anti-Pattern`, `Verified Constraint`, `Heuristic`.

Any numeric ratio or font size is a starting `Heuristic`, never a rigid universal law unless backed by a standard (e.g., WCAG AA 4.5:1 / 3:1).
