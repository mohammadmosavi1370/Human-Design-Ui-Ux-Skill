---
id: tech-precision
name_en: Technical Precision UI
name_fa: دقیق مهندسی و داده‌محور
family: Tech
cultural_scope: International
direction: bidi
mood: [analytical, calm, reliable, sharp]
best_for: [dashboard, web-ui, data-visualization, design-system, presentation]
palette:
  canvas: "#F8FAFC"
  surface: "#FFFFFF"
  ink: "#0F172A"
  muted: "#475569"
  border: "#E2E8F0"
  accent: "#1D4ED8"
fonts:
  display_latin: "IBM Plex Sans"
  display_fa: "Vazirmatn"
  body_latin: "IBM Plex Sans"
  body_fa: "Vazirmatn"
  mono: "JetBrains Mono"
---

## A. Identity
- **ID**: `tech-precision` · **Parent**: Technology & Data · **Siblings**: `swiss-minimalism`.
- **Definition**: Calm, high-clarity technical interface design for SaaS, WordPress plugin dashboards, developer consoles, and analytical tools — zero sci-fi neon gimmicks.

## B. Design Intent
- **Goal**: Maximize scannability, operational trust, and speed of action.
- **Mood**: Focused, crisp, dependable, quiet.
- **Formality**: Medium-High · **Ornament**: Zero · **Density**: Medium-High.

## C. Appropriate Use
- **Best For**: WordPress plugin dashboards, analytics panels, admin consoles, developer tools, B2B SaaS, API portals.
- **Poor Fits**: Luxury perfume posters, literary poetry books.

## D. Color System
- **60% Canvas**: `#F8FAFC` cool slate mist · **30% Surface**: `#FFFFFF`, `#E2E8F0` crisp border · **10% Accent**: `#1D4ED8` clear royal blue (semantic states strictly for real data: `#16A34A` nominal, `#D97706` warning, `#DC2626` error — always paired with text!).
- **Contrast**: `#0F172A` on `#F8FAFC` (>16:1); `#475569` on `#FFFFFF` (>7.5:1).

## E. Typography System
- `IBM Plex Sans` / `Plus Jakarta Sans` + `Vazirmatn` for Persian RTL + `JetBrains Mono` with mandatory `tabular-nums` for metrics, timestamps, tables, and IDs. Compact scannable `13px–14px` table cells.

## F. Layout System
- Sidebar (`240px–264px`) or clean single-row workspace tabs + sticky breadcrumb header + flat `1px`-bordered main data canvas. Never nest bordered rounded cards inside cards.

## G. Geometry and Shape
- Crisp utilitarian radii (`6px–8px` panels, `6px` buttons/inputs); consistent `1px` hairline borders.

## H. Photography and Image Direction
- Clean product UI captures, architectural hardware details, or crisp isometric technical diagrams — zero glowing brains/robots stock clichés.

## I. Materials and Effects
- Flat elevation: `Fundamental` · Subtle popover shadow: `Optional` · Glow/Neon/Blur/Heavy Glass: `Avoid`.

## J. Icons and Decorative Elements
- Consistent `1.5px` Lucide/geometric icons strictly for interactive affordances; zero decorative status dots on static labels.

## K. Digital Interface Rules
- Dense clean tables (`36px–44px` rows), live search & segmented filters, explicit empty/loading/error states, full keyboard navigation, visible focus rings.

## L. Motion Rules
- Instant responsive feedback (`100–160ms`, `cubic-bezier(0.16, 1, 0.3, 1)`). Transform/opacity only.

## M. Cultural Adaptation
- In Persian WordPress/SaaS dashboards, mirror sidebar/alignment cleanly to RTL, show Jalali dates where appropriate, clarify تومان/ریال, and keep technical slugs/URLs/code LTR-isolated.

## N. Anti-Patterns
- Neon cyan/magenta cyberpunk glow, fake telemetry tickers (`PING: 12ms`), invented innovation scoreboards, nested shadow card sandwiches, decorative pulsing green dots.

## O. Quality Criteria
- **Weak**: Cluttered card soup with purple gradients and fake numbers. **Acceptable**: Clean aligned tables, clear colors, working filters. **Studio-Grade**: Calm, rapid tool that feels engineered like Linear or Stripe without copying them.

## P. Reference and Evidence
- Grounded in W3C WCAG 2.1 AA, tabular numeral usability, and contemporary SaaS information architecture principles.
