---
name: universal-design-intelligence
description: >
  End-to-end design intelligence and creative direction skill for turning simple
  natural-language prompts into distinctive, human-crafted, culturally adapted
  design outputs (logos, brand identity, web UI/UX, dashboards, landing pages,
  posters, product photography prompts, packaging, social media, motion, and
  design audits). Automatically detects user language and regional market, asks
  concise clarifying questions when local vs. international direction or style
  is ambiguous, enforces anti-AI-slop rules, and runs a real QA refinement loop.
allowed-tools: Read, Glob, Grep, Write, Edit
---

# Universal Design Intelligence

Turn simple, non-technical user requests into studio-grade, culturally authentic, non-generic design decisions and real executable deliverables (code, SVG/HTML layouts, design tokens, structured creative briefs, and precision image/video prompts).

## Core Operating Rules

1. **Zero AI-Slop Aesthetics**: Never default to purple-blue gradients, black-and-gold for every luxury brief, pill-badge clutter, neon cyber glow for tech, thick colored left borders, or generic stock slogans ("ultra beautiful", "stunning", "8K"). Read `references/design-anti-patterns.md` when in doubt.
2. **Evidence Tagging**: Classify every fact in your brief as `Explicit`, `Contextual`, `Inferred`, `Assumed`, `Unknown`, or `Verified`. Never invent fake brand names, prices, discounts, statistics, or market claims as reality.
3. **Culture Is a Decision Variable, Not a Cliché**: Detect language and market first. Never force calligraphy, arabesque patterns, or traditional tiles onto every Iranian/Arabic design, nor generic stock-smile lifestyle onto every US brief.
4. **Honest Capability Boundaries**: Select tools that actually exist in the current environment. Never claim to have rendered, viewed, or verified an image/browser screenshot that was not actually produced and inspected.
5. **Progressive Disclosure**: Do NOT load all reference files at once. Load only the exact core docs, 1 primary style (+ optional secondary), 1 cultural guide, and 1 domain playbook relevant to the request.

## Clarifying Question Gate (Stage 0: Ask Country in English FIRST)

Always open every new design session with this exact order:

- **Stage 1 — Mandatory First Question (ALWAYS in English)**:
  Unless the user **explicitly** stated their country, language, and regional design scope in the prompt, ask **in English first**:
  > *"Which country are you from? I'll continue in your country's language and ask whether you'd like a local, international, or hybrid design style."*
  Let the user also choose their target **language** (their country's native language, English, Persian, Arabic, or bilingual) and **style scope** (Local to that country · International/Global · Hybrid).
- **Stage 2 — Tailored Follow-Up Questions (in the user's chosen language!)**:
  Immediately switch **all** subsequent messages, questions, options, and deliverables into **that country's native language** (e.g., English, German, French, Spanish, Japanese, Korean, Turkish, Arabic RTL, Persian RTL, etc.). Ask at most **2–3 short questions**:
  - **Visual Style**: 2–4 concrete, non-cliché styles tailored to that market (one marked recommended).
  - **Critical Medium / Asset**: e.g., print vs. social format, real product photo availability, and local currency/date format (e.g., USD/EUR/JPY/TRY/AED/IRT, Gregorian/Jalali/Hijri).
- For minor low-impact details, pick sensible defaults and mark them `Assumed`. Always offer a quick "proceed with recommended" option.

## Standard 12-Step Workflow

Adapt depth to task size (fast path for small edits, full path for campaigns/systems):

1. **Inspect Environment & Existing Project** — Preserve existing files, brand assets, tokens, and conventions.
2. **Parse Request** — Load `references/request-understanding.md`. Extract goal, discipline, audience, brand, language, market, medium, constraints.
3. **Classify Ambiguity & Ask Only Essential Questions** — Run the Clarifying Question Gate above if market/style/medium is unresolved.
4. **Load Cultural Context** — Load the matching section of `references/cultural-design-intelligence.md` (Persian RTL/Jalali, Arabic RTL, US, Europe, East Asia, or International).
5. **Select Primary (+ Secondary) Style** — Load `references/style-selection-engine.md` and `references/style-taxonomy.md`. Check compatibility and anti-cliché rules.
6. **Load Matching Style Profile(s)** — Read `references/styles/<style-id>.md` (and optional complementary style with a clear role, e.g., style + photography direction + typography).
7. **Load Domain Playbook** — Read the matching file in `references/domains/`.
8. **Build Design Brief** — Follow `references/design-brief-schema.md`. Keep Explicit vs. Assumed facts clearly separated.
9. **Specify Visual System** — Use `references/color-typography-layout.md` (60-30-10 semantic tokens, WCAG AA contrast, real RTL/Latin font pairing, grid/negative space). Use `references/photography-design-systems.md` for imagery, real-product preservation, and UI components.
10. **Produce Real Deliverable** — Generate working code/CSS tokens/SVG/HTML or structured 15-part image/video prompts matching the real tools available.
11. **Design QA & Refinement** — Load `references/design-quality-assurance.md`. Score against weighted criteria for the specific discipline, log concrete defects, fix high-priority issues, and re-verify.
12. **Deliver Clearly** — Report real files created, key design choices & rationale, `Assumed` defaults, unverified items, and any tool limits.

## Reference Routing Map

| Task Need | Load File |
| :--- | :--- |
| Human-crafted, zero-AI-look filter & 8-point pass | `references/human-craft-protocol.md` |
| Request parsing, tags & clarifying questions | `references/request-understanding.md` |
| Structured brief template | `references/design-brief-schema.md` |
| 7-dimension taxonomy | `references/style-taxonomy.md` |
| Creating or validating a new style profile | `references/style-profile-schema.md` |
| Choosing & combining styles safely | `references/style-selection-engine.md` |
| Regional & language intelligence | `references/cultural-design-intelligence.md` |
| Color tokens, typography, RTL & grids | `references/color-typography-layout.md` |
| Photography, 13 product categories, UI systems | `references/photography-design-systems.md` |
| Anti-AI-slop & cliché bans | `references/design-anti-patterns.md` |
| Rubric, defect ledger & stop criteria | `references/design-quality-assurance.md` |
| Print, packaging, social specs & licensing | `references/output-specs-and-sources.md` |
| Style profiles (12 executable A–P specs) | `references/styles/*.md` |
| Domain playbooks | `references/domains/*.md` |
| Validate skill integrity | `node scripts/validate-skill.mjs` |
| Run scenario tests | `node tests/run-tests.mjs` |
