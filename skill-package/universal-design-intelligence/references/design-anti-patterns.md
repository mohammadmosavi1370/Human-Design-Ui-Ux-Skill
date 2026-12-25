# Design Anti-Patterns (Anti-AI-Slop Rules)

Use this checklist to strip out every telltale sign of generic, automated, or low-craft design.

## Visual & Layout Tells
- ❌ **Purple-to-blue glowing SaaS gradients** as the default hero/accent.
- ❌ **Black + Gold** chosen automatically for every luxury request.
- ❌ **Cyan/magenta neon glow** on every tech or AI interface.
- ❌ **Pill-badge spam**: Wrapping static categories, dates, tags, statuses, or counts in rounded bordered capsules. Render static metadata as plain inline text separated by `·` or `/`.
- ❌ **Cards inside cards inside cards**: Nesting bordered rounded containers. Use whitespace and single `1px` hairline dividers instead.
- ❌ **Thick colored left/right accent bars** (`border-l-4`, `border-r-4`) on callouts, quotes, or cards.
- ❌ **Decorative pulsing dots** next to headings, logos, or static labels.
- ❌ **Ghost watermarks**: Giant low-opacity words floating behind headlines.
- ❌ **Glassmorphism / Neumorphism overload** that destroys contrast and legibility.

## Typography & Copy Tells
- ❌ **Code-comment section prefixes**: `// 01 ARCHITECTURE`, `>_ EXPLORE`, `FEAT_01`. Use natural editorial numbering (`01. Strategy`) or plain titles.
- ❌ **All-caps micro-label shouting** everywhere.
- ❌ **Letter-spacing applied to connected Persian/Arabic script** (breaks ligatures!).
- ❌ **Filler prompt adjectives**: "ultra beautiful, hyper realistic, stunning, masterpiece, 8K, super modern" instead of concrete lighting, lens, color, and composition rules.
- ❌ **Fabricated claims**: Fake version numbers (`ENGINE v4.8`), fake innovation scores (`94/100`), fake telemetry bars (`PING: 12ms`), fake prices/discounts, fake testimonials.
- ❌ **Roleplay button labels**: Use clear everyday verbs ("ذخیره", "دانلود", "تحلیل", "Save", "Export").

## Cultural & Conceptual Tells
- ❌ Forcing traditional tiles, eslimi, calligraphy, or saffron/turquoise onto every Iranian design.
- ❌ Forcing lanterns, desert dunes, or gold-on-green onto every Arabic design.
- ❌ Forcing cherry blossoms/torii gates onto every Japanese design.
- ❌ Assuming all US audiences want generic smiling corporate stock photography.
- ❌ Copying another brand's signature composition instead of extracting underlying principles.
