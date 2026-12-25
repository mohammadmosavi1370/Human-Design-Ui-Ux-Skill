# Universal Design Intelligence (`universal-design-intelligence`)

A modular, open-source design-intelligence skill built for **all international users worldwide** across **Claude Code, Cursor, Codex, Windsurf, Cline, ChatGPT, Gemini**, and any AI assistant.

With a single simple prompt, it delivers **genuinely human-crafted, culturally authentic design outputs**—never generic AI templates, hype copy, or regional clichés.

## What Makes It Different

- **Zero AI-Look Guarantee**: Enforces `references/human-craft-protocol.md` (editorial restraint, varied pacing, concrete copy without hype buzzwords, honest materials, and an 8-point Human Pass before delivery).
- **Global First, Local When Asked**: Always opens in English asking *"Which country are you from?"* so it adapts immediately to **any country's native language, direction (`LTR`/`RTL`/`bidi`), currency, calendar, and cultural norms**—or designs cleanly **International / Global**.
- **12 Executable Style Profiles (Full A–P Schema)**: Color tokens (60-30-10 + WCAG AA contrast), typography pairings, grids, photography lighting rules, effects verdicts, anti-patterns, and QA criteria.
- **Self-Validating Package**: Includes `scripts/validate-skill.mjs` and `tests/run-tests.mjs` covering global, regional, RTL, simple, and ambiguous prompts.

## Quick Install from GitHub

Replace `<owner>/<repo>` with your published GitHub repository URL.

### 1. Claude Code (Official Skill)
```bash
git clone https://github.com/<owner>/<repo>.git /tmp/udi
cp -r /tmp/udi/skill-package/universal-design-intelligence ~/.claude/skills/universal-design-intelligence
```
Or per-project inside `.claude/skills/universal-design-intelligence/`. Invoke naturally with any design prompt or `/universal-design-intelligence`.

### 2. Cursor
```bash
mkdir -p .cursor/rules
cp /tmp/udi/skill-package/universal-design-intelligence/adapters/cursor-rule.mdc .cursor/rules/universal-design-intelligence.mdc
```

### 3. Codex / Windsurf / Cline / Aider
```bash
cp /tmp/udi/skill-package/universal-design-intelligence/adapters/AGENTS.md ./AGENTS.md
```

### 4. ChatGPT (Custom GPT) / Gemini (Gems) / Claude Projects
1. Paste `adapters/universal-system-prompt.md` into **System Instructions**.
2. Upload relevant files from `references/` (especially `human-craft-protocol.md`, `cultural-design-intelligence.md`, and `design-anti-patterns.md`) as **Knowledge**.

## Verify Package Integrity

```bash
cd skill-package/universal-design-intelligence
node scripts/validate-skill.mjs
node tests/run-tests.mjs
```

## Contributing a New Style Profile

1. Copy the mandatory A–P template from `references/style-profile-schema.md`.
2. Add `references/styles/<kebab-case-id>.md`.
3. Register the ID in `references/style-taxonomy.md`.
4. Run `node scripts/validate-skill.mjs` and open a pull request.

## License

MIT — see `LICENSE`.
