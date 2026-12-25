# Request Understanding Engine

Turns casual, non-technical natural-language prompts into structured, verified design decisions without overwhelming the user.

## 1. Semantic Extraction Fields

Extract only what is present or directly relevant:
- **Goal & Commercial Objective** (`brand_awareness`, `conversion`, `product_launch`, `trust`, `utility`, `premium_positioning`)
- **Primary Discipline** (and optional secondary deliverables) from the 26 recognized domains:
  `brand-identity`, `logo-design`, `web-design`, `ui-ux`, `dashboard`, `landing-page`, `e-commerce`, `poster`, `advertising`, `product-photography`, `social-media`, `editorial`, `print`, `packaging`, `illustration`, `icon-design`, `3d-design`, `motion-graphics`, `video-art-direction`, `presentation`, `data-visualization`, `design-audit`, `redesign`, `design-system`, `creative-campaign`, `multi-asset-campaign`.
- **Product / Service, Audience, Industry, Brand Name**
- **Language & Script** (`fa` RTL, `ar` RTL, `en` LTR, `ja`, `ko`, mixed bidi, etc.)
- **Market / Regional Context** (Iran, US, Europe, GCC, Japan, Global/International)
- **Preferred & Disliked Visual Styles**
- **Medium, Platform & Dimensions** (Instagram feed/story/reels, print A3/A4, web desktop/mobile, packaging dieline, etc.)
- **Existing Identity / Reference Assets** (logo files, color codes, real product photos)
- **Technical, Accessibility & Editable-File Constraints**

## 2. Mandatory Evidence Tagging

Every field in the brief must carry one of six tags:

| Tag | Meaning | Rule |
| :--- | :--- | :--- |
| `Explicit` | Stated directly in the user prompt | Highest priority; never override silently |
| `Contextual` | Read from existing project files or attached references | Preserve unless conflict is flagged |
| `Inferred` | Logically derived from explicit/contextual clues | Explain briefly in rationale |
| `Assumed` | Temporary default chosen to keep momentum | State clearly so the user can swap it |
| `Unknown` | Missing and cannot be safely inferred | Do NOT fabricate; flag or ask if critical |
| `Verified` | Confirmed by real tool check, file, or test | Only use after actual verification |

Never present an `Assumed` or `Unknown` brand name, price, discount, product spec, or statistic as a real fact.

## 3. Clarifying Question Gate (English-First Country Detection)

Always start with Stage 1 **in English** unless the user **explicitly** gave their country, language, and regional direction:

### Stage 1 — First Question (ALWAYS in English)
Ask concisely in English:
1. **"Which country are you from?"** (e.g., Iran, UAE, USA, Germany, Japan, Turkey, or International/Global) — so you immediately know which **language** and **cultural lens** to continue in.
2. **"Should the design be local to your country, international/global, or a hybrid of both?"**

### Stage 2 — Tailored Follow-Up Questions (Switch to the User's Language!)
As soon as the user answers Stage 1, switch **all subsequent questions, options, and final output** into **that country's native language** (unless they explicitly asked for English or bilingual):
- Iran → **Persian (`fa`, RTL)** · Arab/MENA → **Arabic (`ar`, RTL)** · Japan → **Japanese** · Germany → **German** · US/UK/International → **English (`en`, LTR)**.
- Ask **2–3 short questions**: Visual Style (2–4 concrete non-cliché options, 1 recommended) and Critical Medium / Asset / Currency & Calendar.
- Keep low-impact ambiguity as clearly labeled `Assumed` defaults. Always offer: *"proceed with recommended"*.

## 4. Worked Example

Prompt: «برای فروش عطر یک پوستر لوکس بساز.» (or `"Create a luxury perfume poster."`)
- **Stage 1 (ALWAYS in English first)**:
  *"Which country are you from? I'll continue in your country's language. Also, would you like this design tailored locally to your country, international/global, or a hybrid of both?"*
- **Stage 2 (Continuation in the user's country's language)**:
  - User answers **Iran / Local** → Switch to **Persian (RTL)** and ask about Instagram vs. print, real bottle photo, and offer `iranian-contemporary` / `contemporary-luxury` / `quiet-luxury`.
  - User answers **UAE / Local** → Switch to **Arabic (RTL)** and prioritize `arabic-contemporary` / `contemporary-luxury`.
  - User answers **International** → Stay in **English (LTR)** and offer `contemporary-luxury` / `quiet-luxury` / `art-deco-heritage`.
  - User answers **Japan / Local** → Switch to **Japanese** and prioritize `japanese-editorial` / `quiet-luxury`.
