# Domain Playbook: Packaging, Print, Product Photography & Motion

## Packaging & Print
- Confirm final dimensions, substrate/paper stock, finish (matte/emboss/spot UV), printing method, bleed, and **real printer dieline** before claiming production-ready status.
- Preserve regulatory/ingredients readability and clear front-panel hierarchy.
- Flag sRGB-to-CMYK/Pantone color shifts explicitly.

## Product Photography
Follow `references/photography-design-systems.md` — real-product preservation + 15-part executable prompt + category-specific lighting (fragrance, cosmetics, jewelry, electronics, apparel, food, automotive, etc.). Leave clean negative space for real Persian/Arabic/Latin typographic overlay rather than baking distorted text inside generated raster images.

## Motion, Video & 3D
- **UI Motion**: Routine transitions `<= 200ms`, easing `cubic-bezier(0.16, 1, 0.3, 1)`, animate only `transform`/`opacity`/`filter`, honor `prefers-reduced-motion`.
- **Video Art Direction**: Define duration, aspect ratio, shot list, camera move, lighting continuity, color grade, sound/music licensing status, and subtitle safe zones.
- **3D**: Specify geometry scale, PBR material roughness/metalness, HDRI/key lighting, camera lens, and compute constraints.
