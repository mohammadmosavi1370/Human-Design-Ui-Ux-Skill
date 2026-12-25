# Color, Typography & Layout Intelligence

## 1. Color System (60-30-10 & Semantic Tokens)
- **Distribution**: `60%` dominant neutral canvas, `30%` structural surfaces/hairlines/muted copy, `10%` high-intent accent (CTAs, active tabs, focus rings).
- **Neutral Discipline**: Tint neutrals `< 5%` saturation; commit to strictly warm OR strictly cool neutrals per project.
- **Required Semantic Tokens**:
  `--color-canvas`, `--color-surface`, `--color-surface-muted`, `--color-ink`, `--color-ink-muted`, `--color-border`, `--color-accent`, `--color-accent-hover`, `--color-success`, `--color-warning`, `--color-error`, `--color-disabled`.
- **Contrast Verification (WCAG 2.1 AA)**:
  - Normal text: `>= 4.5:1`
  - Large text (`>= 24px` or `>= 18.66px` bold) & UI components: `>= 3:1`
  - Never signal critical state by hue alone — always pair color with text or an icon.
- **Print Conversion Note**: sRGB HEX codes do NOT map identically to CMYK/Pantone. Flag CMYK conversion & printer proofing before any print delivery.

## 2. Typography System (2+1 Rule)
- Use at most **2 font families** (1 expressive display + 1 legible body) plus at most **1 monospace** for code, HEX, tables, and numerical alignment (`font-variant-numeric: tabular-nums`).
- Never default lazily to `Inter`, `Roboto`, or `Space Grotesk` when the project warrants character.
- **Starting Scale Heuristics** (adapt to real layout):
  - Display: `clamp(2.25rem, 4vw, 3.75rem)` · tight leading `1.1–1.2` (`1.25–1.35` for Persian/Arabic!)
  - Section H2: `1.5rem–2.25rem`
  - Body: `15px–16px` · leading `1.5–1.75` (Persian/Arabic: `1.7–1.85`) · measure `55–72ch`
  - Caption / Meta: `12px–13px`
- **No Orphan Words**: Apply `text-wrap: balance` on headlines.
- **Dark Mode Optical Weight**: Light text on dark canvas needs slightly more line-height/tracking to prevent halation.
- **RTL Rules**: Keep ZWNJ (`‌`), isolate LTR spans, avoid excessive letter-spacing (`tracking-widest`) on connected Persian/Arabic script — it breaks glyph joining!

## 3. Layout & Composition by Medium
- **Negative Space Is Functional**: Use space to anchor focal points, separate ideas without box-in-box nesting, and reserve clean copy/CTA zones.
- **Poster / Ad**: 1 Hero Subject → Headline → Supporting Line → Brand Mark → CTA / Detail.
- **Logo**: Symbol + Wordmark + Clear Space + Dark/Light + Monochrome + Small-size legibility check (`16px–24px`).
- **Web / UI**: Information architecture first → 1 dominant focal anchor per viewport → single-level elevation → outer padding ≥ inner child gap → `whitespace-nowrap` on nav/controls.
- **Product Photography**: Place product off-center or cleanly anchored with protected copy margin and realistic ground shadow.
- **Packaging**: Respect dieline, print-safe zones, regulatory copy hierarchy, and physical viewing sides.
