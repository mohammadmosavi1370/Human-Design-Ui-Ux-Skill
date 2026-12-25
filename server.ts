import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import JSZip from 'jszip';
import { createServer as createViteServer } from 'vite';
import { validateSkillPackage } from './skill-package/universal-design-intelligence/scripts/validate-skill.mjs';
import { runSkillTests } from './skill-package/universal-design-intelligence/tests/run-tests.mjs';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const SKILL_ROOT = path.resolve(process.cwd(), 'skill-package', 'universal-design-intelligence');
const HEX_RE = /^#[0-9A-Fa-f]{6}$/;
const KEBAB_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

app.use(express.json({ limit: '1mb' }));

function getAiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function resolveSafeSkillPath(relPath: string): string | null {
  if (!relPath || typeof relPath !== 'string') return null;
  const cleaned = relPath.replace(/^\/+/, '').replace(/\\/g, '/');
  if (cleaned.includes('..') || cleaned.includes('\0')) return null;
  const resolved = path.resolve(SKILL_ROOT, cleaned);
  if (resolved !== SKILL_ROOT && !resolved.startsWith(SKILL_ROOT + path.sep)) {
    return null;
  }
  return resolved;
}

function parseStyleMarkdown(raw: string, fileName: string) {
  const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const data: Record<string, unknown> = {
    palette: {},
    fonts: {},
    mood: [],
    best_for: [],
  };

  if (fmMatch) {
    let section: string | null = null;
    for (const line of fmMatch[1].split(/\r?\n/)) {
      if (!line.trim() || line.trim().startsWith('#')) continue;
      const indent = line.match(/^\s*/)?.[0].length ?? 0;
      const kv = line.trim().match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
      if (!kv) continue;
      const [, key, rawVal] = kv;
      const val = rawVal.replace(/^["']|["']$/g, '').trim();
      if (indent === 0) {
        if (val === '') {
          section = key;
          if (typeof data[key] !== 'object') data[key] = {};
        } else if (val.startsWith('[') && val.endsWith(']')) {
          section = null;
          data[key] = val
            .slice(1, -1)
            .split(',')
            .map((s) => s.trim().replace(/^["']|["']$/g, ''))
            .filter(Boolean);
        } else {
          section = null;
          data[key] = val;
        }
      } else if (section && (section === 'palette' || section === 'fonts')) {
        (data[section] as Record<string, string>)[key] = val;
      }
    }
  }

  const defMatch = raw.match(/\*\*Definition\*\*:\s*([^\n]+)/);
  const antiMatch = raw.match(/## N\. Anti-Patterns\r?\n([\s\S]*?)(?=\r?\n## O\.|$)/);

  return {
    id: String(data.id || fileName.replace(/\.md$/, '')),
    name_en: String(data.name_en || fileName.replace(/\.md$/, '')),
    name_fa: String(data.name_fa || data.name_en || fileName),
    family: String(data.family || 'General'),
    cultural_scope: String(data.cultural_scope || 'International'),
    direction: String(data.direction || 'bidi'),
    mood: Array.isArray(data.mood) ? data.mood : [],
    best_for: Array.isArray(data.best_for) ? data.best_for : [],
    palette: {
      canvas: (data.palette as Record<string, string>)?.canvas || '#FAFAFA',
      surface: (data.palette as Record<string, string>)?.surface || '#FFFFFF',
      ink: (data.palette as Record<string, string>)?.ink || '#111113',
      muted: (data.palette as Record<string, string>)?.muted || '#52525B',
      border: (data.palette as Record<string, string>)?.border || '#E4E4E7',
      accent: (data.palette as Record<string, string>)?.accent || '#1B3A6B',
    },
    fonts: {
      display_latin: (data.fonts as Record<string, string>)?.display_latin || 'IBM Plex Sans',
      display_fa: (data.fonts as Record<string, string>)?.display_fa || 'Vazirmatn',
      body_latin: (data.fonts as Record<string, string>)?.body_latin || 'IBM Plex Sans',
      body_fa: (data.fonts as Record<string, string>)?.body_fa || 'Vazirmatn',
      mono: (data.fonts as Record<string, string>)?.mono || 'JetBrains Mono',
    },
    filePath: `references/styles/${fileName}`,
    rawMarkdown: raw,
    definition: defMatch ? defMatch[1].trim() : '',
    antiPatterns: antiMatch ? antiMatch[1].trim() : '',
  };
}

function listFilesRecursive(dir: string, base: string): Array<{ path: string; name: string; folder: string; size: number; ext: string }> {
  const results: Array<{ path: string; name: string; folder: string; size: number; ext: string }> = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...listFilesRecursive(full, base));
    } else if (entry.isFile()) {
      const rel = path.relative(base, full).replace(/\\/g, '/');
      const folder = path.dirname(rel) === '.' ? 'ریشه' : path.dirname(rel).replace(/\\/g, '/');
      const stat = fs.statSync(full);
      results.push({
        path: rel,
        name: entry.name,
        folder,
        size: stat.size,
        ext: path.extname(entry.name).replace('.', '') || 'txt',
      });
    }
  }
  return results.sort((a, b) => a.path.localeCompare(b.path));
}

function loadAllStyles() {
  const stylesDir = path.join(SKILL_ROOT, 'references', 'styles');
  if (!fs.existsSync(stylesDir)) return [];
  return fs
    .readdirSync(stylesDir)
    .filter((f) => f.endsWith('.md'))
    .sort()
    .map((file) => {
      const raw = fs.readFileSync(path.join(stylesDir, file), 'utf8');
      return parseStyleMarkdown(raw, file);
    });
}

// 1. Get all executable style profiles
app.get('/api/skill/styles', (_req: Request, res: Response) => {
  try {
    res.json({ styles: loadAllStyles() });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'خطا در خواندن سبک‌ها' });
  }
});

// 2. Add a new executable style profile (validated strictly against A-P schema)
app.post('/api/skill/styles', (req: Request, res: Response) => {
  try {
    const {
      id,
      name_en,
      name_fa,
      family,
      cultural_scope,
      direction,
      mood,
      best_for,
      definition,
      palette,
      antiPattern,
    } = req.body ?? {};

    const cleanId = String(id || '').trim().toLowerCase();
    if (!KEBAB_RE.test(cleanId) || cleanId.length < 3 || cleanId.length > 48) {
      res.status(400).json({ error: 'شناسه باید فقط شامل حروف کوچک انگلیسی، عدد و خط تیره باشد (مثل warm-editorial).' });
      return;
    }
    if (!name_en || !name_fa || !definition) {
      res.status(400).json({ error: 'نام فارسی، نام انگلیسی و تعریف سبک الزامی است.' });
      return;
    }
    const targetPath = resolveSafeSkillPath(`references/styles/${cleanId}.md`);
    if (!targetPath) {
      res.status(400).json({ error: 'مسیر فایل نامعتبر است.' });
      return;
    }
    if (fs.existsSync(targetPath)) {
      res.status(409).json({ error: 'سبکی با این شناسه از قبل وجود دارد.' });
      return;
    }

    const p = {
      canvas: String(palette?.canvas || '#FAFAFA').trim(),
      surface: String(palette?.surface || '#FFFFFF').trim(),
      ink: String(palette?.ink || '#111113').trim(),
      muted: String(palette?.muted || '#52525B').trim(),
      border: String(palette?.border || '#E4E4E7').trim(),
      accent: String(palette?.accent || '#1B3A6B').trim(),
    };
    for (const [k, v] of Object.entries(p)) {
      if (!HEX_RE.test(v)) {
        res.status(400).json({ error: `کد رنگ ${k} (${v}) باید یک HEX معتبر ۶ رقمی باشد.` });
        return;
      }
    }

    const cleanMood = Array.isArray(mood)
      ? mood.map((x: unknown) => String(x).trim()).filter(Boolean)
      : String(mood || 'refined, balanced')
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);
    const cleanBestFor = Array.isArray(best_for)
      ? best_for.map((x: unknown) => String(x).trim()).filter(Boolean)
      : String(best_for || 'web-ui, brand-identity')
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);

    const safeFamily = String(family || 'Minimal').trim();
    const safeScope = String(cultural_scope || 'International').trim();
    const safeDir = ['rtl', 'ltr', 'bidi'].includes(direction) ? direction : 'bidi';
    const safeAnti = String(antiPattern || 'پرهیز از گرادیان‌های پیش‌فرض بنفش/آبی، تزئینات اضافه و کنتراست ضعیف.').trim();

    const markdown = `---
id: ${cleanId}
name_en: ${String(name_en).trim()}
name_fa: ${String(name_fa).trim()}
family: ${safeFamily}
cultural_scope: ${safeScope}
direction: ${safeDir}
mood: [${cleanMood.join(', ')}]
best_for: [${cleanBestFor.join(', ')}]
palette:
  canvas: "${p.canvas}"
  surface: "${p.surface}"
  ink: "${p.ink}"
  muted: "${p.muted}"
  border: "${p.border}"
  accent: "${p.accent}"
fonts:
  display_latin: "IBM Plex Sans"
  display_fa: "Vazirmatn"
  body_latin: "IBM Plex Sans"
  body_fa: "Vazirmatn"
  mono: "JetBrains Mono"
---

## A. Identity
- **ID**: \`${cleanId}\` · **Family**: ${safeFamily} · **Scope**: ${safeScope}.
- **Definition**: ${String(definition).trim()}

## B. Design Intent
- **Goal**: Deliver distinctive, non-cliché clarity tuned to ${safeScope} audiences.
- **Mood**: ${cleanMood.join(', ')}.

## C. Appropriate Use
- **Best For**: ${cleanBestFor.join(', ')}.
- **Alternative When**: Switch profile if legibility, tone, or brand positioning conflicts.

## D. Color System
- **60% Canvas**: \`${p.canvas}\` · **30% Surface**: \`${p.surface}\`, \`${p.border}\` hairline, \`${p.muted}\` muted · **10% Accent**: \`${p.accent}\`.
- **Contrast**: Verify text pairs against WCAG AA (4.5:1 body / 3:1 large text).

## E. Typography System
- **Pairing**: \`Vazirmatn\` for Persian RTL + \`IBM Plex Sans\` for Latin + \`JetBrains Mono\` (\`tabular-nums\`) for data/code.
- **RTL Guard**: Preserve ZWNJ and avoid letter-spacing on connected Persian/Arabic text.

## F. Layout System
- Clear focal anchor, generous breathing room, balanced 12-column desktop / 4-column mobile rhythm.

## G. Geometry and Shape
- Consistent radius scale and \`1px\` hairline boundaries instead of nested box shadows.

## H. Photography and Image Direction
- Honest natural or studio lighting aligned with \`${cleanMood.join(', ')}\`; leave uncluttered negative space for real typography overlay.

## I. Materials and Effects
- Grain: \`Optional\` · Neon/Glow/Glass overload: \`Avoid\`.

## J. Icons and Decorative Elements
- Consistent \`1.5px\` monoline icons reserved strictly for functional affordances.

## K. Digital Interface Rules
- Full interactive states (hover, focus-visible, loading, empty, error) and \`>= 40px\` touch targets.

## L. Motion Rules
- Crisp transitions (\`120–220ms\`, \`cubic-bezier(0.16, 1, 0.3, 1)\`), honoring \`prefers-reduced-motion\`.

## M. Cultural Adaptation
- Target scope: ${safeScope}. Adapt direction (\`${safeDir}\`), calendar, numerals, and tone without cultural stereotypes.

## N. Anti-Patterns
- ${safeAnti}

## O. Quality Criteria
- **Weak**: Generic template look or poor contrast. **Acceptable**: Cohesive palette and clean grid. **Studio-Grade**: Intentional hierarchy, tactile honesty, and zero filler clutter.

## P. Reference and Evidence
- Custom executable style profile added via Universal Design Intelligence Studio. Validate with \`node scripts/validate-skill.mjs\`.
`;

    fs.writeFileSync(targetPath, markdown, 'utf8');
    res.status(201).json({ style: parseStyleMarkdown(markdown, `${cleanId}.md`) });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'خطا در ذخیره سبک جدید' });
  }
});

// 3. List skill package tree
app.get('/api/skill/tree', (_req: Request, res: Response) => {
  try {
    const files = listFilesRecursive(SKILL_ROOT, SKILL_ROOT);
    res.json({ rootName: 'universal-design-intelligence', files });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'خطا در خواندن ساختار فایل‌ها' });
  }
});

// 4. Read a single file safely
app.get('/api/skill/file', (req: Request, res: Response) => {
  const rel = typeof req.query.path === 'string' ? req.query.path : '';
  const target = resolveSafeSkillPath(rel);
  if (!target || !fs.existsSync(target) || !fs.statSync(target).isFile()) {
    res.status(404).json({ error: 'فایل موردنظر در پکیج اسکیل یافت نشد.' });
    return;
  }
  const content = fs.readFileSync(target, 'utf8');
  res.json({ path: rel, content });
});

// 5. Real downloadable ZIP bundle of the entire skill package
app.get('/api/skill/download.zip', async (_req: Request, res: Response) => {
  try {
    const zip = new JSZip();
    const files = listFilesRecursive(SKILL_ROOT, SKILL_ROOT);
    const rootFolder = zip.folder('universal-design-intelligence');
    for (const file of files) {
      const fullPath = resolveSafeSkillPath(file.path);
      if (fullPath && fs.existsSync(fullPath)) {
        rootFolder?.file(file.path, fs.readFileSync(fullPath));
      }
    }
    const buffer = await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' });
    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', 'attachment; filename="universal-design-intelligence.zip"');
    res.send(buffer);
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'خطا در ساخت فایل ZIP' });
  }
});

// 6. Real validator & scenario test runner
app.get('/api/skill/validate', (_req: Request, res: Response) => {
  try {
    const report = runSkillTests(SKILL_ROOT);
    res.json(report);
  } catch (err) {
    const validation = validateSkillPackage(SKILL_ROOT);
    res.status(500).json({
      error: err instanceof Error ? err.message : 'خطا در اجرای آزمون‌ها',
      validation,
    });
  }
});

// 7. Live Design Intelligence Engine powered by server-side Gemini (gemini-helium)
app.post('/api/design/analyze', async (req: Request, res: Response) => {
  const ai = getAiClient();
  if (!ai) {
    res.status(503).json({
      error: 'کلید GEMINI_API_KEY در تنظیمات سرور (Settings > Secrets) تنظیم نشده است.',
    });
    return;
  }

  const { prompt, mode, answers, direction } = req.body ?? {};
  const cleanPrompt = String(prompt || '').trim();
  if (!cleanPrompt || cleanPrompt.length < 3) {
    res.status(400).json({ error: 'لطفاً یک درخواست طراحی کوتاه وارد کنید.' });
    return;
  }
  if (cleanPrompt.length > 2500) {
    res.status(400).json({ error: 'طول درخواست بیش از حد مجاز است.' });
    return;
  }

  const allowedLangs = new Set(['auto-country', 'fa', 'en', 'ar', 'bilingual']);
  const allowedScopes = new Set([
    'iran-local',
    'arabic-local',
    'country-specific',
    'international',
    'hybrid',
  ]);
  const selectedLang = allowedLangs.has(direction?.language) ? String(direction.language) : 'auto-country';
  const selectedScope = allowedScopes.has(direction?.culturalScope)
    ? String(direction.culturalScope)
    : 'international';
  const targetCountry = String(direction?.targetCountry || '').trim().slice(0, 80);

  const langLabelMap: Record<string, string> = {
    'auto-country': targetCountry
      ? `Primary native language of ${targetCountry}`
      : 'English (default international)',
    fa: 'Persian (فارسی, RTL)',
    en: 'English (LTR)',
    ar: 'Arabic (العربية, RTL)',
    bilingual: `Bilingual (${targetCountry ? `${targetCountry} native language` : 'Persian/Arabic'} + English, bidi)`,
  };
  const scopeLabelMap: Record<string, string> = {
    'iran-local': 'Iranian Local Market & Culture (non-cliché)',
    'arabic-local': 'Arabic / MENA Local Market & Culture (non-cliché)',
    'country-specific': `Local to ${targetCountry || 'selected country'} (Country-Specific Cultural Adaptation)`,
    international: 'International / Global Neutral',
    hybrid: `Hybrid — Local to ${targetCountry || 'user region'} + International standards`,
  };

  const langInstruction =
    selectedLang === 'en'
      ? 'Write ALL questions, options, descriptions, reasoningSummary, and narrative fields strictly in clear natural English.'
      : selectedLang === 'ar'
        ? 'Write ALL questions, options, descriptions, reasoningSummary, and narrative fields strictly in clear modern Arabic (العربية).'
        : selectedLang === 'fa'
          ? 'Write ALL questions, options, descriptions, reasoningSummary, and narrative fields strictly in natural Persian (فارسی) with ZWNJ (نیم‌فاصله) preserved.'
          : selectedLang === 'bilingual'
            ? `Write ALL narrative fields clearly in ${targetCountry ? `the native language of ${targetCountry}` : 'Persian (with ZWNJ preserved)'} paired naturally with concise English equivalents.`
            : targetCountry
              ? `Determine the primary native language of "${targetCountry}" (for example: Persian for Iran, Arabic for UAE/Saudi/Egypt, German for Germany, Japanese for Japan, Turkish for Turkey, French for France, English for US/UK/International) and write ALL questions, options, descriptions, reasoningSummary, and narrative fields strictly in that language (preserving ZWNJ if Persian).`
              : 'Write ALL questions, options, descriptions, reasoningSummary, and narrative fields strictly in clear natural English.';

  const styles = loadAllStyles();
  const styleCatalogText = styles
    .map(
      (s) =>
        `- ${s.id}: ${s.name_fa} (${s.name_en}) | Family: ${s.family} | Scope: ${s.cultural_scope} | Canvas: ${s.palette.canvas}, Accent: ${s.palette.accent}`
    )
    .join('\n');

  const isFinalize = mode === 'finalize';
  const answerLines =
    answers && typeof answers === 'object'
      ? Object.entries(answers)
          .map(([k, v]) => `- ${k}: ${String(v)}`)
          .join('\n')
      : 'کاربر ترجیح داد با پیشنهاد هوشمند سیستم ادامه دهد.';

  try {
    if (!isFinalize) {
      const systemInstruction = `You are Stage 2 (Tailored Follow-Up Question Engine) of "Universal Design Intelligence".
The user has ALREADY answered Stage 1:
- Selected Output Language: ${langLabelMap[selectedLang]}
- Selected Cultural / Market Direction: ${scopeLabelMap[selectedScope]}

LANGUAGE RULE (NON-NEGOTIABLE):
${langInstruction}

Available executable styles:
${styleCatalogText}

RULES:
1. Respect the user's Stage 1 Language and Cultural/Market Direction as Explicit facts — DO NOT re-ask them whether to design locally vs. internationally or which language to use!
2. Set detectedLanguage, detectedDirection, and detectedRegion strictly consistent with Stage 1.
3. Generate 2 to 3 crisp, high-value FOLLOW-UP questions tailored specifically to this language + country/market + deliverable:
   - Question 1: Visual Style Direction — offer 3 concrete, non-cliché options mapped from our style catalog suited to ${scopeLabelMap[selectedScope]} (exactly 1 marked recommended: true).
   - Question 2: Medium / Dimensions / Platform (e.g., Instagram vs. Print, desktop dashboard vs. mobile web, packaging dieline).
   - Question 3 (only if relevant): Real product photo/logo availability, currency (e.g., تومان vs. ریال for Iran, USD for US, local currency for target country), or calendar (Jalali for Iran).
4. Separate Explicit facts (including Stage 1 selection!), Inferred clues, and Unknown gaps. Never fabricate brand names, prices, or stats.
5. Always set status: "needs_clarification".`;

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        system_instruction: systemInstruction,
        input: `درخواست کاربر:\n${cleanPrompt}\n\nانتخاب گام ۱:\n- زبان خروجی: ${langLabelMap[selectedLang]}\n- رویکرد فرهنگی/کشوری: ${scopeLabelMap[selectedScope]}`,
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              status: { type: 'string', enum: ['needs_clarification', 'brief_ready'] },
              detectedLanguage: { type: 'string' },
              detectedDirection: { type: 'string', enum: ['rtl', 'ltr', 'mixed'] },
              detectedRegion: { type: 'string' },
              primaryDiscipline: { type: 'string' },
              reasoningSummary: { type: 'string' },
              evidence: {
                type: 'object',
                properties: {
                  explicit: { type: 'array', items: { type: 'string' } },
                  inferred: { type: 'array', items: { type: 'string' } },
                  unknown: { type: 'array', items: { type: 'string' } },
                },
                required: ['explicit', 'inferred', 'unknown'],
              },
              questions: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    id: { type: 'string' },
                    topic: { type: 'string' },
                    question: { type: 'string' },
                    options: {
                      type: 'array',
                      items: {
                        type: 'object',
                        properties: {
                          id: { type: 'string' },
                          label: { type: 'string' },
                          description: { type: 'string' },
                          recommended: { type: 'boolean' },
                        },
                        required: ['id', 'label'],
                      },
                    },
                  },
                  required: ['id', 'topic', 'question', 'options'],
                },
              },
            },
            required: [
              'status',
              'detectedLanguage',
              'detectedDirection',
              'detectedRegion',
              'primaryDiscipline',
              'reasoningSummary',
              'evidence',
              'questions',
            ],
          },
        },
      });

      const parsed = JSON.parse(interaction.output_text?.trim() || '{}');
      res.json(parsed);
      return;
    }

    // Finalize mode: build complete Design Brief + Visual System + Executable Prompts + QA pass
    const skillCore = fs.readFileSync(path.join(SKILL_ROOT, 'references', 'design-anti-patterns.md'), 'utf8');
    const humanCraftCore = fs.readFileSync(path.join(SKILL_ROOT, 'references', 'human-craft-protocol.md'), 'utf8');
    const culturalCore = fs.readFileSync(path.join(SKILL_ROOT, 'references', 'cultural-design-intelligence.md'), 'utf8');

    const systemInstruction = `You are the Creative Production & Design Brief Engine of "Universal Design Intelligence".
Generate a complete, studio-grade, culturally authentic, HUMAN-CRAFTED, NON-CLICHÉ design specification and executable prompts.

STAGE 1 LOCKED DIRECTION (Explicit — MUST FOLLOW):
- Output Language: ${langLabelMap[selectedLang]}
- Cultural / Market Approach: ${scopeLabelMap[selectedScope]}

LANGUAGE RULE (NON-NEGOTIABLE):
${langInstruction}
Write the technical imagePrompt15Part and claudeCodePrompt cleanly so they can be copy-pasted directly into Claude Code, Cursor, Midjourney, Nano Banana, ChatGPT, or Gemini.

Available executable styles (pick exact primaryStyle.id from this list!):
${styleCatalogText}

Human-Craft Protocol (Zero AI-Look Guarantee):
${humanCraftCore}

Anti-Patterns Reference:
${skillCore}

Cultural Intelligence Reference:
${culturalCore}

CRITICAL RULES:
- Never use lazy defaults: no purple-blue gradients, no black+gold unless justified, no neon glow, no filler buzzwords ("ultra beautiful", "stunning", "8K", "masterpiece").
- Never fabricate brand names, prices, discounts, phone numbers, or statistics — put any missing items under evidenceLedger.unknown or mark conceptual placeholders explicitly under evidenceLedger.assumed.
- Return valid 6-digit #HEX codes for palette ensuring strong WCAG AA contrast.
- Ensure cultural authenticity specifically tuned to ${scopeLabelMap[selectedScope]} WITHOUT tourist clichés (no forced eslimi/tiles for Iran or lanterns for Arabic unless requested).`;

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction: systemInstruction,
      input: `درخواست اصلی کاربر:\n${cleanPrompt}\n\nجهت زبان و فرهنگ (گام ۱):\n- زبان خروجی: ${langLabelMap[selectedLang]}\n- رویکرد فرهنگی/کشوری: ${scopeLabelMap[selectedScope]}\n\nپاسخ‌های کاربر به سؤالات گام ۲:\n${answerLines}`,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            projectTitle: { type: 'string' },
            primaryDiscipline: { type: 'string' },
            secondaryDeliverables: { type: 'array', items: { type: 'string' } },
            commercialObjective: { type: 'string' },
            marketScope: { type: 'string' },
            languageAndDirection: { type: 'string' },
            localizationNotes: { type: 'array', items: { type: 'string' } },
            primaryStyle: {
              type: 'object',
              properties: {
                id: { type: 'string' },
                nameFa: { type: 'string' },
                nameEn: { type: 'string' },
                rationale: { type: 'string' },
              },
              required: ['id', 'nameFa', 'nameEn', 'rationale'],
            },
            secondaryStyle: {
              type: 'object',
              properties: {
                role: { type: 'string' },
                name: { type: 'string' },
              },
              required: ['role', 'name'],
            },
            avoidedCliches: { type: 'array', items: { type: 'string' } },
            palette: {
              type: 'object',
              properties: {
                canvas: { type: 'string' },
                surface: { type: 'string' },
                ink: { type: 'string' },
                muted: { type: 'string' },
                border: { type: 'string' },
                accent: { type: 'string' },
                notes: { type: 'string' },
              },
              required: ['canvas', 'surface', 'ink', 'muted', 'border', 'accent', 'notes'],
            },
            typography: {
              type: 'object',
              properties: {
                displayFont: { type: 'string' },
                bodyFont: { type: 'string' },
                monoFont: { type: 'string' },
                scaleAndRtlRules: { type: 'string' },
              },
              required: ['displayFont', 'bodyFont', 'monoFont', 'scaleAndRtlRules'],
            },
            layoutRules: { type: 'array', items: { type: 'string' } },
            evidenceLedger: {
              type: 'object',
              properties: {
                explicit: { type: 'array', items: { type: 'string' } },
                inferred: { type: 'array', items: { type: 'string' } },
                assumed: { type: 'array', items: { type: 'string' } },
                unknown: { type: 'array', items: { type: 'string' } },
              },
              required: ['explicit', 'inferred', 'assumed', 'unknown'],
            },
            prompts: {
              type: 'object',
              properties: {
                universalPrompt: { type: 'string' },
                claudeCodePrompt: { type: 'string' },
                imagePrompt15Part: { type: 'string' },
              },
              required: ['universalPrompt', 'claudeCodePrompt', 'imagePrompt15Part'],
            },
            qaChecklist: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  check: { type: 'string' },
                  priority: { type: 'string', enum: ['بالا', 'متوسط', 'مهم'] },
                  action: { type: 'string' },
                },
                required: ['check', 'priority', 'action'],
              },
            },
            limitations: { type: 'array', items: { type: 'string' } },
          },
          required: [
            'projectTitle',
            'primaryDiscipline',
            'secondaryDeliverables',
            'commercialObjective',
            'marketScope',
            'languageAndDirection',
            'localizationNotes',
            'primaryStyle',
            'secondaryStyle',
            'avoidedCliches',
            'palette',
            'typography',
            'layoutRules',
            'evidenceLedger',
            'prompts',
            'qaChecklist',
            'limitations',
          ],
        },
      },
    });

    const brief = JSON.parse(interaction.output_text?.trim() || '{}');
    res.json({
      status: 'brief_ready',
      brief,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'خطای ارتباط با سرویس تحلیل هوشمند';
    res.status(502).json({ error: message });
  }
});

async function startServer() {
  if (process.env.NODE_ENV === 'production') {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Universal Design Intelligence Studio running on http://localhost:${PORT}`);
  });
}

startServer();
