# Design Brief Schema

Convert every non-trivial request into this lean, executable brief before generating final assets. Omit irrelevant sections for small tweaks.

```yaml
brief:
  project_title: ""
  primary_discipline: ""        # e.g. poster, landing-page, dashboard, brand-identity
  secondary_deliverables: []
  commercial_objective: ""      # e.g. conversion, launch, awareness, authority
  audience:
    description: ""
    tag: Assumed                # Explicit | Contextual | Inferred | Assumed | Unknown | Verified
  market_and_culture:
    language: "fa"              # ISO code
    direction: "rtl"            # rtl | ltr | mixed
    scope: "local"              # local | international | hybrid
    region: "IR"                # IR | US | EU | GCC | JP | KR | GLOBAL
    calendar: "jalali"          # jalali | gregorian | hijri | none
    numerals: "persian"         # persian | latin | tabular-latin
  brand_context:
    name: null                  # NEVER fabricate real claims; null -> conceptual placeholder
    existing_assets: []
  style_direction:
    primary_style: ""           # matches references/styles/<id>.md
    secondary_style: null       # distinct complementary role (photo / type / layout)
    art_direction: ""
    mood: []
    rationale: ""
    avoided_cliches: []
  technical_specs:
    medium: ""                  # web | mobile | print | social | packaging | motion
    dimensions: ""              # e.g. 1080x1350 (4:5), 1440px desktop, A3
    color_mode: "sRGB"          # sRGB | CMYK | Pantone (verify with printer)
    accessibility: "WCAG AA"
    tools_available: []         # strictly real tools present in environment
  visual_system:
    palette:
      canvas_60: "#FAFAFA"
      surface_30: "#FFFFFF"
      ink_primary: "#111113"
      ink_secondary: "#52525B"
      border: "#E4E4E7"
      accent_10: "#1B3A6B"
    typography:
      display: ""
      body: ""
      mono: ""
  evidence_ledger:
    explicit: []
    contextual: []
    inferred: []
    assumed: []
    unknown: []
    verified: []
```
