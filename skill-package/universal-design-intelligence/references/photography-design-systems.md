# Photography, Art Direction & Design Systems

## 1. Real-Product Preservation Protocol
When the user supplies a real product photo:
- Preserve exact geometry, proportions, logos, labels, and true colors.
- Never hallucinate extra ports, caps, ingredients, or fake claims.
- Match lighting direction, contact shadow, and surface reflection to the actual product geometry.
- Separate *environment/mood styling* from *altering the product itself*.

## 2. 15-Part Executable Image Prompt Formula
Replace vague fillers ("ultra realistic, stunning, 8K, masterpiece") with observable craft decisions:
1. Objective (poster hero / e-commerce packshot / editorial spread)
2. Exact Subject (and preservation rules if reference exists)
3. Primary Style
4. Art Direction
5. Composition & Negative Space (where text overlays will sit)
6. Camera Angle & Lens Feel (e.g., 85mm eye-level compression, macro overhead)
7. Lighting Setup (key direction, rim control, shadow softness)
8. Color Palette (concrete material hues, not vague vibes)
9. Materials & Tactile Micro-Texture
10. Background / Set Surface
11. Typography Handling (prefer clean empty space + vector overlay for Persian/Arabic or exact brand marks!)
12. Aspect Ratio (`4:5`, `9:16`, `16:9`, `1:1`, `3:4`)
13. Realism / Detail Level
14. Technical Constraints
15. Negative Exclusions (no distorted labels, no garbled text, no floating shadows, no plastic wax skin)

## 3. Product Category Lighting Guide (13 Sectors)
- **Fragrance**: Controlled edge/rim light through glass, caustics, dark or stone surface, crisp cap reflection.
- **Cosmetics / Skincare**: Diffused wrap light, matte ceramic/stone plinth, clean texture swatch, authentic droplet/cream edge.
- **Jewelry**: Hard pinpoint sparkle balanced with large soft bounce cards, velvet/travertine contrast, zero clipped highlights.
- **Apparel**: Natural draped movement, fabric weave clarity, true-to-life dye color under neutral key light.
- **Footwear**: Low 3/4 hero angle, crisp sole/stitch texture, grounded hard-to-soft contact shadow.
- **Electronics**: Grazing brushed-metal light, clean screen reflection control, geometric precision.
- **Furniture**: Architectural window raking light, honest wood grain/linen weave, scale-giving room context.
- **Home Appliances**: Calm domestic daylight, minimal countertop props, clear control legibility.
- **Food**: Back-side directional daylight, fresh surface sheen, natural imperfect styling (no lacquered plastic look).
- **Beverages**: Translucent backlight, controlled condensation droplets, authentic meniscus/ice geometry.
- **Automotive**: Long continuous overhead softbox strips tracing body lines, grounded tire contact shadows.
- **Real Estate**: Balanced interior/exterior exposure, corrected vertical lines, honest architectural daylight.
- **Industrial**: Crisp studio separation, functional detail focus, authentic machined steel/polymer patina.

## 4. Digital Design System Tokens Checklist
Include when generating web/app UI:
- Semantic color tokens (light/dark paired when dual-theme via Tailwind v4 `@custom-variant dark`)
- Typography scale & font pairing
- Spacing scale (4px/8px rhythm), Radius scale (`r_inner = r_outer - padding`)
- Elevation policy (flat hairline OR subtle soft shadow, never both heavily stacked)
- Complete UI states: Default, Hover, Active, Focus-Visible, Disabled, Loading Skeleton, Empty State, Error State.
- Accessibility: keyboard navigation, labels, `prefers-reduced-motion`.
