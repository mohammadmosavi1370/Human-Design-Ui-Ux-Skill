# Universal Design Intelligence (`universal-design-intelligence`)

A modular, open-source design-intelligence skill and interactive studio built for **users worldwide** across **Claude Code, Cursor, Codex, Windsurf, Cline, Aider, ChatGPT, Gemini**, and any modern AI assistant.

Turn a single, simple prompt into **genuinely human-crafted, culturally authentic design outputs**—never generic AI templates, hype copy, or regional clichés.

---

## Why This Exists

Most AI design outputs look immediately AI-generated: purple-blue gradients, forced black-and-gold luxury, pill-badge clutter, neon cyber glow, filler copy ("elevate", "seamless", "stunning", "8K"), and cultural stereotypes.

**Universal Design Intelligence** enforces a studio-grade workflow:
1. **Asks Your Country in English First**: Opens with *"Which country are you from?"* so it immediately switches to **your country's native language, direction (`LTR`/`RTL`/`bidi`), currency, calendar, and market conventions**—or designs cleanly **International / Global**.
2. **Tailors Follow-Up Questions**: Asks only 2–3 concise, high-impact questions (visual style direction, medium/format, real assets) in your chosen language—with one smart recommended default.
3. **Human-Craft Protocol (`human-craft-protocol.md`)**: Eliminates AI-slop aesthetics, enforces 60-30-10 color tokens with real WCAG AA contrast checks, preserves real product geometry, bans marketing buzzwords, and runs an 8-point **Human Pass** before delivery.
4. **12 Executable Style Profiles (Full A–P Schema)**: Every style is a structured, validated specification—not a vague mood word.
5. **Honest Evidence Tagging**: Separates `Explicit`, `Contextual`, `Inferred`, `Assumed`, `Unknown`, and `Verified` facts. Never invents brand names, prices, discounts, or stats.

---

## Repository Structure

```text
.
├── skill-package/
│   └── universal-design-intelligence/
│       ├── SKILL.md                          # Official Claude Code skill entry point
│       ├── README.md                         # Skill package guide
│       ├── LICENSE                           # MIT License
│       ├── adapters/
│       │   ├── universal-system-prompt.md    # ChatGPT, Gemini, Claude Projects, any LLM
│       │   ├── cursor-rule.mdc               # Cursor rule adapter
│       │   └── AGENTS.md                     # Codex, Windsurf, Cline, Aider instructions
│       ├── references/
│       │   ├── human-craft-protocol.md       # Zero AI-look rules & 8-point Human Pass
│       │   ├── request-understanding.md      # English-first country gate & parsing
│       │   ├── design-brief-schema.md        # Structured Design Brief template
│       │   ├── style-taxonomy.md             # 7-dimension style taxonomy
│       │   ├── style-profile-schema.md       # Mandatory 16-section (A–P) style schema
│       │   ├── style-selection-engine.md     # Style compatibility & anti-cliché matrix
│       │   ├── cultural-design-intelligence.md # Global, EU, US, East Asia, MENA, Iran
│       │   ├── color-typography-layout.md    # 60-30-10, WCAG AA, RTL/LTR rules
│       │   ├── photography-design-systems.md # 15-part image prompt & 13 categories
│       │   ├── design-anti-patterns.md       # Banned AI defaults & clichés
│       │   ├── design-quality-assurance.md   # Weighted rubric & refinement loop
│       │   ├── output-specs-and-sources.md   # Platform/print specs & licensing
│       │   ├── domains/                      # Brand, Web/UI, Poster, Packaging/Motion
│       │   └── styles/                       # 12 executable A–P style profiles
│       ├── scripts/
│       │   └── validate-skill.mjs            # Structural, HEX & link validator
│       └── tests/
│           ├── scenarios.json                # 14 global/cultural/ambiguous scenarios
│           └── run-tests.mjs                 # Executable scenario verification runner
├── src/                                      # Interactive React Studio UI
├── server.ts                                 # Express backend (Gemini API + ZIP export)
└── README.md                                 # You are here
```

---

## How to Install in Your AI Tool

Replace `<owner>/<repo>` with this repository's GitHub URL.

### 1. Claude Code (Official Skill)

**Global install (all projects):**
```bash
git clone https://github.com/<owner>/<repo>.git /tmp/udi
cp -r /tmp/udi/skill-package/universal-design-intelligence ~/.claude/skills/universal-design-intelligence
```

**Single-project install:**
```bash
mkdir -p .claude/skills
cp -r /tmp/udi/skill-package/universal-design-intelligence .claude/skills/universal-design-intelligence
```

Invoke automatically with any design prompt, or explicitly with `/universal-design-intelligence`.

### 2. Cursor
```bash
git clone https://github.com/<owner>/<repo>.git /tmp/udi
mkdir -p .cursor/rules
cp /tmp/udi/skill-package/universal-design-intelligence/adapters/cursor-rule.mdc .cursor/rules/universal-design-intelligence.mdc
```

### 3. Codex / Windsurf / Cline / Aider
```bash
git clone https://github.com/<owner>/<repo>.git /tmp/udi
cp /tmp/udi/skill-package/universal-design-intelligence/adapters/AGENTS.md ./AGENTS.md
```

### 4. ChatGPT (Custom GPT) / Gemini (Gems) / Claude Projects
1. Copy the contents of `skill-package/universal-design-intelligence/adapters/universal-system-prompt.md` into **System Instructions**.
2. Upload the reference files from `skill-package/universal-design-intelligence/references/` (starting with `human-craft-protocol.md`, `cultural-design-intelligence.md`, and `design-anti-patterns.md`) as **Knowledge**.

---

## How a Session Works

```text
User:  "Create a luxury perfume poster."

AI (Stage 1 — Always English first):
       "Which country are you from? I'll continue in your country's language.
        Should the design be local to your country, international/global, or hybrid?"

User:  "Japan — Hybrid"  (or "Iran — Local", "Germany — Local", "Global")

AI (Stage 2 — Switches to that country's language immediately):
       Asks 2–3 short questions: visual style (3 tailored options, 1 recommended),
       medium/dimensions (Instagram 4:5 vs. print), real product photo availability.

AI (Stage 3 — Delivers studio-grade output):
       Design Brief + 60-30-10 Palette (WCAG AA checked) + Typography Pairing
       + Real Layout/Code or 15-Part Image Prompt + 8-Point Human Pass QA
```

---

## Included Executable Style Profiles

- `swiss-minimalism` — Swiss Design & Neo-Minimalism
- `contemporary-luxury` — Contemporary Luxury
- `quiet-luxury` — Quiet Luxury
- `art-deco-heritage` — Art Deco & Heritage Luxury
- `cinematic-key-art` — Cinematic Key Art & Studio Ads
- `scandinavian-japandi` — Scandinavian & Japandi
- `japanese-editorial` — Japanese Editorial (*Ma*)
- `neo-brutalism` — Neo-Brutalism
- `tech-precision` — Technical Precision UI (non-neon)
- `arabic-contemporary` — Arabic Contemporary (non-cliché RTL)
- `iranian-contemporary` — Iranian Contemporary (non-cliché RTL)
- `persian-editorial` — Persian Editorial (RTL)

---

## Running the Interactive Studio Locally

```bash
npm install
# Set GEMINI_API_KEY in your environment (see .env.example)
npm run dev
```

The Studio lets you test prompts live, browse every skill file, add new custom A–P style profiles, run the validator, and download the complete skill package as a `.zip`.

## Validate & Test the Skill Package

```bash
node skill-package/universal-design-intelligence/scripts/validate-skill.mjs
node skill-package/universal-design-intelligence/tests/run-tests.mjs
```

## Contributing a New Style Profile

1. Copy the mandatory A–P template from `skill-package/universal-design-intelligence/references/style-profile-schema.md`.
2. Create `skill-package/universal-design-intelligence/references/styles/<kebab-case-id>.md`.
3. Register the ID in `references/style-taxonomy.md`.
4. Run `node skill-package/universal-design-intelligence/scripts/validate-skill.mjs` and open a pull request.

## License

MIT License — see `skill-package/universal-design-intelligence/LICENSE`.

---

## راهنمای فارسی (خلاصه نصب و استفاده)

**Universal Design Intelligence** یک اسکیل متن‌باز و بین‌المللی برای **تمامی کاربران دنیا** است تا با یک درخواست ساده در Claude Code، Cursor، Codex، ChatGPT و Gemini خروجی طراحی **واقعی، حرفه‌ای و انسانی** (بدون ظاهر کلیشه‌ای هوش مصنوعی) بگیرند.

- **شروع هوشمند**: در گام اول همیشه به انگلیسی کشور کاربر را می‌پرسد تا ادامهٔ گفتگو، سؤالات تکمیلی و خروجی را به **زبان و فرهنگ همان کشور** یا با رویکرد **بین‌المللی** پیش ببرد.
- **نصب در Claude Code**: پوشه `skill-package/universal-design-intelligence` را در مسیر `~/.claude/skills/universal-design-intelligence` (یا داخل `.claude/skills/` پروژه) کپی کنید.
- **نصب در Cursor / Codex / Windsurf**: فایل `adapters/cursor-rule.mdc` یا `adapters/AGENTS.md` را به پروژه اضافه کنید.
- **نصب در ChatGPT / Gemini**: متن `adapters/universal-system-prompt.md` را در System Instructions بگذارید و فایل‌های `references/` را آپلود کنید.
- **اعتبارسنجی**: پس از هر تغییر یا افزودن سبک جدید، دستورهای `node skill-package/universal-design-intelligence/scripts/validate-skill.mjs` و `tests/run-tests.mjs` را اجرا کنید.
