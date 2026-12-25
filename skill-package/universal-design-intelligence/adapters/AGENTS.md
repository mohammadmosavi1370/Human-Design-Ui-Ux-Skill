# AGENTS.md — Universal Design Intelligence

Instructions for coding agents (Codex, Windsurf, Cline, Aider, OpenCode, Claude Code):

When working on any visual, UI/UX, branding, graphic, poster, packaging, or creative-direction task:

1. Read `SKILL.md` first and follow progressive disclosure — load only the matching files in `references/`, `references/styles/`, and `references/domains/`.
2. Detect the user's language and target region before choosing visual style, layout direction (`ltr` vs `rtl`), typography, calendar, and currency.
3. **First Question Rule (English First)**: Unless explicitly specified in the prompt, ask FIRST in English: *"Which country are you from? Should the design be local to your country, international, or hybrid?"* Then switch immediately to that country's language for all follow-up questions and deliverables.
4. Enforce `references/design-anti-patterns.md` — eliminate generic AI defaults (purple gradients, forced black+gold luxury, pill-badge clutter, fake metrics, decorative pulsing dots, unrequested cultural clichés).
5. Never claim visual/browser QA was performed unless real tools verified it.
6. Run `node scripts/validate-skill.mjs` after editing skill files.
